import { useMemo, useState } from 'react';
import type { Diagram } from '../types';
import { InfoIcon } from './Icons';

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Placement {
  x: number;
  y: number;
}

const CHAR_WIDTH_RATIO = 0.62;
const LABEL_PADDING = 0.6;
/** Captions are drawn only this close (in diagram units) to what they name; further ones are dropped. */
const MAX_ARROW_GAP = 3.4;
const MAX_MARKER_GAP = 4.8;
/** Directions sampled around an anchor, nearest-first in preference order. */
const DIRECTIONS = [-90, 90, 0, 180, -45, -135, 45, 135, -68, 68, -22, 22, -112, 112, -158, 158];
const SEARCH_STEP = 0.5;

function labelRect(text: string, cx: number, baseline: number, fontSize: number): Rect {
  // Deliberately generous: rendered glyph widths differ from this estimate, so
  // over-reserve slightly and labels stay clear of each other on screen.
  const w = text.length * fontSize * CHAR_WIDTH_RATIO + LABEL_PADDING * 2;
  const h = fontSize * 1.12 + LABEL_PADDING;
  return { x: cx - w / 2, y: baseline - fontSize * 0.82 - LABEL_PADDING / 2, w, h };
}

function intersects(a: Rect, b: Rect) {
  return !(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y);
}

/** Distance from a point to the edge of a rectangle (0 when the point is inside it). */
function gapTo(rect: Rect, point: { x: number; y: number }) {
  const dx = rect.x > point.x ? rect.x - point.x : point.x > rect.x + rect.w ? point.x - (rect.x + rect.w) : 0;
  const dy = rect.y > point.y ? rect.y - point.y : point.y > rect.y + rect.h ? point.y - (rect.y + rect.h) : 0;
  return Math.hypot(dx, dy);
}

/**
 * Places every diagram label as close to its own marker, zone or arrow as it can
 * while staying clear of the markers and of the labels already placed. Positions
 * are tried nearest-first — above, below, then beside — in fine rows, so a
 * crowded cluster uses the nearest free slot rather than being pushed away. A
 * label that cannot stay close to what it names is dropped rather than drawn far
 * from it or over something else.
 */
export function layoutLabels(diagram: Diagram) {
  const occupied: Rect[] = diagram.markers.map((m) => {
    const r = m.kind === 'ball' ? 1.6 : m.kind === 'cone' ? 1.5 : 2.9;
    return { x: m.x - r, y: m.y - r, w: r * 2, h: r * 2 };
  });

  const place = (
    text: string | undefined,
    anchor: { x: number; y: number },
    fontSize: number,
    maxGap: number,
    minRadius = 0,
  ): Placement | null => {
    if (!text) return null;
    const w = text.length * fontSize * CHAR_WIDTH_RATIO + LABEL_PADDING * 2;
    const h = fontSize * 1.12 + LABEL_PADDING;
    const minX = 4.5 + w / 2;
    const maxX = 95.5 - w / 2;
    const minY = 5 + h / 2;
    const maxY = 59 - h / 2;

    // Walk outwards in half-unit rings, trying the preferred directions on each
    // ring, so a caption always takes the nearest free slot to its own shape.
    for (let r = minRadius; r <= maxGap + 1e-6; r += SEARCH_STEP) {
      for (const deg of DIRECTIONS) {
        const rad = (deg * Math.PI) / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const support = Math.abs(cos) * (w / 2) + Math.abs(sin) * (h / 2);
        const cx = Math.min(maxX, Math.max(minX, anchor.x + cos * (r + support)));
        const cy = Math.min(maxY, Math.max(minY, anchor.y + sin * (r + support)));
        const baseline = cy + fontSize * 0.26;
        const rect = labelRect(text, cx, baseline, fontSize);
        // A slot that only fits by being clamped far away is worse than no caption.
        if (gapTo(rect, anchor) > maxGap) continue;
        if (occupied.some((o) => intersects(o, rect))) continue;
        occupied.push(rect);
        return { x: cx, y: baseline };
      }
    }
    return null;
  };

  const zones = (diagram.circles ?? []).map((c) =>
    place(c.label, { x: c.x, y: c.y }, 2.6, c.r + 4.4, c.r + 0.6),
  );

  const markers = diagram.markers.map((m) =>
    m.kind === 'ball' || m.kind === 'cone' ? null : place(m.label, { x: m.x, y: m.y }, 2.4, MAX_MARKER_GAP),
  );

  const arrows = diagram.arrows.map((a) => {
    if (!a.label) return null;
    const [x1, y1] = a.from;
    const [x2, y2] = a.to;
    const bend = a.curve ?? 0;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const nx = -(y2 - y1);
    const ny = x2 - x1;
    const len = Math.hypot(nx, ny) || 1;
    const ctrlX = mx + (nx / len) * bend;
    const ctrlY = my + (ny / len) * bend;
    // Anchor the caption to the curve itself (t = 0.5), not the control point it never touches.
    const ax = (x1 + 2 * ctrlX + x2) / 4;
    const ay = (y1 + 2 * ctrlY + y2) / 4;
    return place(a.label, { x: ax, y: ay }, 2.5, MAX_ARROW_GAP);
  });

  return { zones, markers, arrows };
}

/**
 * Renders a generated tactical illustration from structured diagram data.
 * These are drawn by TekAI — they are not frames taken from the source video.
 */
export function DiagramView({ diagrams, title }: { diagrams: Diagram[]; title: string }) {
  const [index, setIndex] = useState(0);
  const diagram: Diagram | undefined = diagrams[Math.min(index, diagrams.length - 1)];
  const labels = useMemo(() => (diagram ? layoutLabels(diagram) : null), [diagram]);

  if (!diagram) return null;

  return (
    <div className="diagram-panel">
      <div className="diagram-canvas">
        <svg viewBox="0 0 100 64" role="img" aria-label={`${title} stage ${diagram.stage}: ${diagram.caption}`}>
          <defs>
            <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="4.6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#c8ff3c" />
            </marker>
            <marker id="arrowhead-muted" markerWidth="6" markerHeight="6" refX="4.6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="rgba(255,255,255,0.45)" />
            </marker>
            <linearGradient id="pitch-glow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#132410" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#070d06" stopOpacity="1" />
            </linearGradient>
          </defs>

          <rect width="100" height="64" fill="url(#pitch-glow)" />
          {/* pitch markings */}
          <g stroke="rgba(200,255,60,0.16)" strokeWidth="0.35" fill="none">
            <rect x="4" y="4" width="92" height="56" rx="1" />
            <line x1="50" y1="4" x2="50" y2="60" />
            <circle cx="50" cy="32" r="9" />
            <circle cx="50" cy="32" r="0.8" fill="rgba(200,255,60,0.3)" />
            <rect x="4" y="18" width="13" height="28" />
            <rect x="4" y="25" width="5" height="14" />
            <rect x="83" y="18" width="13" height="28" />
            <rect x="91" y="25" width="5" height="14" />
          </g>

          {/* grid lines for a tactical feel */}
          <g stroke="rgba(255,255,255,0.03)" strokeWidth="0.2">
            {[16, 32, 48].map((y) => (
              <line key={y} x1="4" y1={y} x2="96" y2={y} />
            ))}
            {[25, 50, 75].map((x) => (
              <line key={x} x1={x} y1="4" x2={x} y2="60" />
            ))}
          </g>

          {/* ball path */}
          {diagram.ballPath && diagram.ballPath.length > 1 && (
            <polyline
              points={diagram.ballPath.map(([x, y]) => `${x},${y}`).join(' ')}
              fill="none"
              stroke="rgba(200,255,60,0.55)"
              strokeWidth="0.9"
              strokeDasharray="2 1.6"
              strokeLinecap="round"
            />
          )}

          {/* circles / zones */}
          {diagram.circles?.map((c, i) => {
            const label = labels?.zones[i];
            return (
              <g key={`c-${i}`}>
                <circle cx={c.x} cy={c.y} r={c.r} fill="rgba(200,255,60,0.06)" stroke="rgba(200,255,60,0.45)" strokeWidth="0.4" strokeDasharray="1.6 1.4" />
                {c.label && label && (
                  <text x={label.x} y={label.y} textAnchor="middle" fill="rgba(200,255,60,0.9)" fontSize="2.6" fontFamily="JetBrains Mono, monospace">
                    {c.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* arrows */}
          {diagram.arrows.map((a, i) => {
            const [x1, y1] = a.from;
            const [x2, y2] = a.to;
            const bend = a.curve ?? 0;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;
            const nx = -(y2 - y1);
            const ny = x2 - x1;
            const len = Math.hypot(nx, ny) || 1;
            const cx = mx + (nx / len) * bend;
            const cy = my + (ny / len) * bend;
            const label = labels?.arrows[i];
            return (
              <g key={`a-${i}`}>
                <path
                  d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`}
                  fill="none"
                  stroke={a.dashed ? 'rgba(255,255,255,0.42)' : '#c8ff3c'}
                  strokeWidth="0.8"
                  strokeLinecap="round"
                  strokeDasharray={a.dashed ? '2 1.6' : undefined}
                  markerEnd={a.dashed ? 'url(#arrowhead-muted)' : 'url(#arrowhead)'}
                />
                {a.label && label && (
                  <text
                    x={label.x}
                    y={label.y}
                    textAnchor="middle"
                    fill={a.dashed ? 'rgba(255,255,255,0.5)' : 'rgba(200,255,60,0.95)'}
                    fontSize="2.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {a.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* markers */}
          {diagram.markers.map((m, i) => {
            if (m.kind === 'ball') {
              return (
                <g key={`m-${i}`}>
                  <circle cx={m.x} cy={m.y} r="1.5" fill="#f6fbe8" stroke="#0a0c05" strokeWidth="0.4" />
                  <circle cx={m.x} cy={m.y} r="0.55" fill="#0a0c05" />
                </g>
              );
            }
            if (m.kind === 'cone') {
              return (
                <g key={`m-${i}`}>
                  <path d={`M${m.x - 1.4},${m.y + 1.2} L${m.x},${m.y - 1.4} L${m.x + 1.4},${m.y + 1.2} Z`} fill="#ffc95c" opacity="0.9" />
                </g>
              );
            }
            const isOpponent = m.kind === 'opponent';
            const isRun = m.kind === 'run';
            const fill = isRun ? 'rgba(255,255,255,0.12)' : isOpponent ? '#2a3138' : '#c8ff3c';
            const stroke = isRun ? 'rgba(255,255,255,0.55)' : isOpponent ? 'rgba(255,255,255,0.35)' : '#0a0c05';
            const label = labels?.markers[i];
            return (
              <g key={`m-${i}`}>
                <circle cx={m.x} cy={m.y} r="2.9" fill={fill} stroke={stroke} strokeWidth="0.45" strokeDasharray={isRun ? '1 1.2' : undefined} />
                <text
                  x={m.x}
                  y={m.y + 0.9}
                  textAnchor="middle"
                  fill={isOpponent ? 'rgba(255,255,255,0.7)' : isRun ? 'rgba(255,255,255,0.8)' : '#0a0c05'}
                  fontSize="2.4"
                  fontFamily="Inter, sans-serif"
                  fontWeight="700"
                >
                  {isOpponent ? 'D' : isRun ? 'R' : 'A'}
                </text>
                {m.label && label && (
                  <text x={label.x} y={label.y} textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="2.4" fontFamily="Inter, sans-serif">
                    {m.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="diagram-caption">
        <span className="stage-tag">STAGE {diagram.stage}</span>
        <span>{diagram.caption}</span>
      </div>

      <div className="stage-rail" role="tablist" aria-label="Lesson stages">
        {diagrams.map((d, i) => (
          <button
            key={d.stage}
            role="tab"
            aria-selected={i === index}
            className={i === index ? 'active' : ''}
            onClick={() => setIndex(i)}
          >
            {d.stage}
          </button>
        ))}
      </div>

      <div className="disclaimer">
        <InfoIcon size={13} style={{ flex: 'none', marginTop: 2 }} />
        <span>
          Generated illustration based on this lesson’s coaching points. It is not a frame captured from the source
          video, and this demo does not analyse real footage.
        </span>
      </div>
    </div>
  );
}
