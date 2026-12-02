import { useCallback, useEffect, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { AnalysisInput, AnalysisStageId, CategoryId } from '../types';
import { categories } from '../data/categories';
import { suggestedPrompts } from '../data/prompts';
import { activeProvider, analysisStages, isDemoMode } from '../lib/analysis/provider';
import { checkVideoUrl, formatBytes, MAX_UPLOAD_BYTES } from '../lib/utils';
import { useApp } from '../lib/state';
import {
  BallIcon,
  CheckIcon,
  ClockIcon,
  LinkIcon,
  SparkIcon,
  UploadIcon,
  WarningIcon,
  XIcon,
} from '../components/Icons';

type Phase = 'form' | 'processing' | 'error';

export function Analyze() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { addLesson, notify } = useApp();

  const [mode, setMode] = useState<'url' | 'upload'>(params.get('mode') === 'upload' ? 'upload' : 'url');
  const [url, setUrl] = useState(params.get('url') ?? '');
  const [file, setFile] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<CategoryId | ''>('');
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>('form');
  const [stageIndex, setStageIndex] = useState(0);
  const [completed, setCompleted] = useState<AnalysisStageId[]>([]);
  const [dragging, setDragging] = useState(false);
  const [fatalError, setFatalError] = useState<string>('');

  const abortRef = useRef<AbortController | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      abortRef.current?.abort();
    };
  }, []);

  const pickFile = useCallback(
    (next: File | null) => {
      if (!next) return;
      if (!next.type.startsWith('video/') && !/\.(mp4|mov|webm|m4v|avi)$/i.test(next.name)) {
        setError('That file is not a video. Use MP4, MOV or WebM.');
        return;
      }
      if (next.size > MAX_UPLOAD_BYTES) {
        setError(`That file is ${formatBytes(next.size)}. The demo limit is ${formatBytes(MAX_UPLOAD_BYTES)}.`);
        return;
      }
      setFile(next);
      setError(null);
    },
    [],
  );

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    pickFile(e.dataTransfer.files?.[0] ?? null);
  }

  function validate(): AnalysisInput | null {
    if (mode === 'url') {
      const check = checkVideoUrl(url);
      if (!check.ok) {
        setError(check.message ?? 'Enter a valid video link.');
        return null;
      }
      if (check.message) notify(check.message, 'info');
      return {
        mode,
        url: url.trim(),
        description: description.trim() || undefined,
        category: category || undefined,
      };
    }
    if (!file) {
      setError('Choose a video file to upload.');
      return null;
    }
    return {
      mode,
      fileName: file.name,
      description: description.trim() || undefined,
      category: category || undefined,
    };
  }

  async function start(input: AnalysisInput) {
    setError(null);
    setPhase('processing');
    setStageIndex(0);
    setCompleted([]);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const lesson = await activeProvider.analyze(input, {
        signal: controller.signal,
        onStage: (stage, progress) => {
          const idx = analysisStages.findIndex((s) => s.id === stage);
          if (idx >= 0) setStageIndex(idx);
          if (progress === 1) setCompleted((prev) => (prev.includes(stage) ? prev : [...prev, stage]));
        },
      });
      if (!mounted.current) return;
      if (controller.signal.aborted) return;
      setCompleted(analysisStages.map((s) => s.id));
      addLesson(lesson);
      window.setTimeout(() => {
        if (mounted.current) navigate(`/lesson/${lesson.id}`);
      }, 450);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setPhase('form');
        return;
      }
      setFatalError(err instanceof Error ? err.message : 'The analysis could not be completed.');
      setPhase('error');
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const input = validate();
    if (input) void start(input);
  }

  function cancel() {
    abortRef.current?.abort();
    setPhase('form');
    setStageIndex(0);
    setCompleted([]);
  }

  if (phase === 'processing') {
    return (
      <main className="page">
        <div className="processing">
          <span className="eyebrow accent-text">Analysis in progress</span>
          <h1 className="h2" style={{ marginTop: 8 }}>
            Breaking your video into a lesson.
          </h1>
          <p className="lede" style={{ marginTop: 8 }}>
            {mode === 'upload' ? file?.name : url}
          </p>

          <div className="scan-visual">
            <img src="/img/hero.jpg" alt="" />
            <span className="scan-line" />
            <span className="scan-tag" style={{ top: 14, left: 16 }}>
              FRAME EXTRACTION
            </span>
            <span className="scan-tag" style={{ bottom: 16, right: 16 }}>
              {description ? 'READING YOUR GOAL' : 'READING POSE + BALL PATH'}
            </span>
          </div>

          <div className="pipeline">
            {analysisStages.map((stage, i) => {
              const isDone = completed.includes(stage.id);
              const isActive = !isDone && i === stageIndex;
              return (
                <div key={stage.id} className={`stage${isActive ? ' active' : ''}${isDone ? ' done' : ''}`}>
                  <div className="stage-marker">
                    {isDone ? <CheckIcon size={13} /> : isActive ? <span className="spinner" /> : String(i + 1)}
                  </div>
                  <div className="stage-body">
                    <div className="stage-title">{stage.label}</div>
                    <div className="stage-detail">{stage.detail}</div>
                    {isActive && (
                      <div className="stage-progress">
                        <i style={{ width: `${((i + 0.4) / analysisStages.length) * 100}%` }} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="row-between" style={{ marginTop: 24 }}>
            <span className="tiny muted row" style={{ gap: 6 }}>
              <ClockIcon size={13} /> Usually under 10 seconds in demo mode
            </span>
            <button className="btn btn-ghost btn-sm" onClick={cancel}>
              <XIcon size={14} /> Cancel
            </button>
          </div>

          <div className="demo-note" style={{ marginTop: 18 }}>
            <WarningIcon size={15} />
            <span>
              <strong>Demonstration mode.</strong> No video content is downloaded, uploaded or analysed. TekAI will
              select a coaching template and personalise it so you can see the full lesson experience.
            </span>
          </div>
        </div>
      </main>
    );
  }

  if (phase === 'error') {
    return (
      <main className="page">
        <div className="processing">
          <div className="empty">
            <span className="empty-icon" style={{ color: 'var(--danger)' }}>
              <WarningIcon size={20} />
            </span>
            <h3>Analysis failed</h3>
            <p>{fatalError}</p>
            <div className="row" style={{ marginTop: 6 }}>
              <button className="btn btn-primary btn-sm" onClick={() => setPhase('form')}>
                Try again
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/')}>
                Back to dashboard
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <span className="eyebrow">Video analysis</span>
          <h1 className="h1" style={{ marginTop: 8 }}>
            Analyse a football video
          </h1>
          <p className="lede" style={{ marginTop: 8 }}>
            Share a tutorial, a match clip or your own footage. TekAI turns it into a step-by-step lesson you can
            practise.
          </p>
        </div>
        <span className="badge badge-demo">{isDemoMode ? 'Demo engine' : 'Live engine'}</span>
      </div>

      <div className="analyze-grid">
        <form className="card stack" onSubmit={onSubmit} noValidate>
          <div className="tab-switch" role="tablist" aria-label="Video source">
            <button type="button" role="tab" aria-selected={mode === 'url'} className={mode === 'url' ? 'active' : ''} onClick={() => setMode('url')}>
              <LinkIcon size={15} /> Paste a link
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'upload'}
              className={mode === 'upload' ? 'active' : ''}
              onClick={() => setMode('upload')}
            >
              <UploadIcon size={15} /> Upload a file
            </button>
          </div>

          {mode === 'url' ? (
            <div className="field">
              <label className="field-label" htmlFor="video-url">
                Video link
              </label>
              <div className="input-wrap">
                <span className="input-icon">
                  <LinkIcon size={16} />
                </span>
                <input
                  id="video-url"
                  className={`input${error ? ' invalid' : ''}`}
                  placeholder="https://www.youtube.com/watch?v=…"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    setError(null);
                  }}
                  inputMode="url"
                  autoComplete="off"
                />
              </div>
              <span className="field-hint">
                YouTube, TikTok and Instagram links are recognised. Some platforms block downloads — uploading the
                clip is the reliable option.
              </span>
            </div>
          ) : (
            <div className="field">
              <span className="field-label">Video file</span>
              <div
                className={`dropzone${dragging ? ' dragging' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
                }}
              >
                <span className="dropzone-icon">
                  <UploadIcon size={20} />
                </span>
                <span style={{ fontWeight: 600, fontSize: 14 }}>Drop a clip here, or click to browse</span>
                <span className="tiny muted">MP4, MOV or WebM · up to {formatBytes(MAX_UPLOAD_BYTES)}</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  className="sr-only"
                  onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
                />
              </div>
              {file && (
                <div className="file-pill">
                  <BallIcon size={16} style={{ color: 'var(--accent)', flex: 'none' }} />
                  <span className="file-name">{file.name}</span>
                  <span className="tiny muted">{formatBytes(file.size)}</span>
                  <button type="button" className="icon-btn" style={{ width: 26, height: 26 }} onClick={() => setFile(null)} aria-label="Remove file">
                    <XIcon size={13} />
                  </button>
                </div>
              )}
              <span className="field-hint">
                Files stay on your device in demo mode. A production build would upload to private object storage.
              </span>
            </div>
          )}

          <div className="field">
            <label className="field-label" htmlFor="goal">
              What do you want to learn? <span className="muted" style={{ fontWeight: 400 }}>(optional)</span>
            </label>
            <textarea
              id="goal"
              className="textarea"
              placeholder="e.g. I want to beat a defender when I am isolated on the wing."
              value={description}
              maxLength={400}
              onChange={(e) => setDescription(e.target.value)}
            />
            <div className="row-between">
              <span className="field-hint">Personalises the lesson emphasis.</span>
              <span className="field-hint">{description.length}/400</span>
            </div>
          </div>

          <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
            {suggestedPrompts.map((p) => (
              <button
                key={p.label}
                type="button"
                className="chip"
                onClick={() => {
                  setDescription(p.description);
                  setCategory(p.category);
                }}
              >
                <SparkIcon size={12} /> {p.label}
              </button>
            ))}
          </div>

          <div className="field">
            <label className="field-label" htmlFor="category">
              Football category <span className="muted" style={{ fontWeight: 400 }}>(optional)</span>
            </label>
            <select
              id="category"
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryId | '')}
            >
              <option value="">Let TekAI identify it</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p className="field-error" role="alert">
              <WarningIcon size={13} /> {error}
            </p>
          )}

          <div className="demo-note">
            <WarningIcon size={15} />
            <span>
              <strong>Demonstration mode.</strong> No AI video model is connected yet. Submitting returns a realistic
              sample lesson built from hand-written coaching templates — clearly labelled as demo content.
            </span>
          </div>

          <button type="submit" className="btn btn-primary btn-lg btn-block">
            <SparkIcon size={17} /> Analyse video
          </button>
        </form>

        <aside className="stack">
          <div className="card">
            <span className="mono muted">How it works</span>
            <div className="stack" style={{ marginTop: 14, gap: 16 }}>
              {[
                ['01', 'Share a clip', 'A link from TikTok, Instagram or YouTube, or a file from your device.'],
                ['02', 'TekAI breaks it down', 'Technique, foot placement, body shape, timing and match use.'],
                ['03', 'Practise and save', 'Revisit the lesson in your library whenever you train.'],
              ].map(([n, title, body]) => (
                <div key={n} className="row" style={{ alignItems: 'flex-start', gap: 12 }}>
                  <span className="mono" style={{ color: 'var(--accent)', paddingTop: 2 }}>
                    {n}
                  </span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{title}</div>
                    <p className="tiny muted" style={{ marginTop: 2, lineHeight: 1.55 }}>
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <span className="mono muted">Good source material</span>
            <ul className="stack" style={{ marginTop: 12, gap: 8 }}>
              {[
                'One technique per clip — not a compilation',
                'A clear angle that shows the feet',
                'Slow-motion or side-on footage works best',
                'You own the clip, or it is publicly shareable',
              ].map((item) => (
                <li key={item} className="tiny row" style={{ alignItems: 'flex-start', gap: 8, color: 'var(--text-soft)' }}>
                  <CheckIcon size={13} style={{ color: 'var(--accent)', flex: 'none', marginTop: 3 }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card" style={{ background: 'var(--surface-2)' }}>
            <span className="mono accent-text">Architecture</span>
            <p className="tiny muted" style={{ marginTop: 8, lineHeight: 1.6 }}>
              Analysis runs through a provider interface. Swapping the demonstration engine for a real video model
              only requires implementing one function — the UI, storage and lesson page stay unchanged.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
