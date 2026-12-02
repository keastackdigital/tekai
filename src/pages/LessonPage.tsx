import { Link, useParams } from 'react-router-dom';
import { useApp } from '../lib/state';
import { categoryById } from '../data/categories';
import { formatDate } from '../lib/utils';
import { DiagramView } from '../components/DiagramView';
import { LessonCard } from '../components/LessonCard';
import { EmptyState } from '../components/EmptyState';
import {
  ArrowRight,
  BookmarkIcon,
  CheckCircleIcon,
  ChevronLeft,
  ClockIcon,
  HeartIcon,
  InfoIcon,
  LinkIcon,
  TargetIcon,
  WarningIcon,
  XIcon,
  ZapIcon,
} from '../components/Icons';

export function LessonPage() {
  const { id = '' } = useParams();
  const { getLesson, isSaved, isFavourite, saveLesson, toggleFavourite, allLessons, notify } = useApp();
  const lesson = getLesson(id);

  if (!lesson) {
    return (
      <main className="page">
        <Link to="/library" className="btn btn-ghost btn-sm">
          <ChevronLeft size={14} /> Back to library
        </Link>
        <div style={{ marginTop: 22 }}>
          <EmptyState
            icon={<WarningIcon size={20} />}
            title="Lesson not found"
            description="This lesson may have been removed from your workspace. Explore the categories to find something similar."
            action={
              <Link to="/explore" className="btn btn-primary btn-sm">
                Explore categories
              </Link>
            }
          />
        </div>
      </main>
    );
  }

  const category = categoryById(lesson.category);
  const saved = isSaved(lesson.id);
  const favourite = isFavourite(lesson.id);
  const related = allLessons.filter((l) => l.category === lesson.category && l.id !== lesson.id).slice(0, 2);

  return (
    <main className="page">
      <Link to="/library" className="btn btn-ghost btn-sm" style={{ marginBottom: 16 }}>
        <ChevronLeft size={14} /> Back
      </Link>

      <section className="lesson-hero">
        <img className="hero-img" src={lesson.cover ?? category?.cover} alt="" />
        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-accent">{category?.name}</span>
          <span className={`badge badge-${lesson.difficulty.toLowerCase()}`}>{lesson.difficulty}</span>
          {lesson.isDemo && <span className="badge badge-demo">Demo lesson</span>}
        </div>
        <h1 className="h1" style={{ marginTop: 14, maxWidth: '20ch' }}>
          {lesson.title}
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          {lesson.summary}
        </p>

        <div className="lesson-meta">
          <span className="badge badge-outline">
            <ClockIcon size={12} /> {lesson.practiceTime}
          </span>
          <span className="badge badge-outline">
            <LinkIcon size={12} /> {lesson.sourceLabel}
          </span>
          <span className="badge badge-outline">Added {formatDate(lesson.createdAt)}</span>
        </div>

        <div className="row" style={{ marginTop: 20, flexWrap: 'wrap' }}>
          {saved ? (
            <button className={`btn ${favourite ? 'btn-ghost' : 'btn-subtle'}`} onClick={() => toggleFavourite(lesson.id)}>
              <HeartIcon size={15} /> {favourite ? 'Favourited' : 'Add to favourites'}
            </button>
          ) : (
            <button className="btn btn-primary" onClick={() => saveLesson(lesson.id)}>
              <BookmarkIcon size={15} /> Save to library
            </button>
          )}
          <button className="btn btn-ghost" onClick={() => notify('Sharing links arrive with accounts in a later version.', 'info')}>
            Share lesson
          </button>
        </div>
      </section>

      {lesson.isDemo && (
        <div className="demo-note" style={{ marginTop: 16 }}>
          <InfoIcon size={15} />
          <span>
            <strong>Demonstration content.</strong> This lesson was produced by the demo engine from a coaching
            template. No real footage was downloaded or analysed, and the diagrams are generated illustrations rather
            than frames from the source clip.
          </span>
        </div>
      )}

      <div className="lesson-detail-grid">
        <div className="stack" style={{ gap: 22 }}>
          <section className="card">
            <div className="row-between" style={{ marginBottom: 4 }}>
              <h2 className="h3">Written breakdown</h2>
              <span className="mono muted">{lesson.steps.length} steps</span>
            </div>
            <div className="step-list">
              {lesson.steps.map((step, i) => (
                <div className="step" key={step.title}>
                  <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.body}</p>
                    {step.cue && (
                      <span className="cue">
                        <TargetIcon size={11} /> {step.cue}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="section-head">
              <h2 className="h3">Visual breakdown</h2>
              <span className="mono muted">Generated</span>
            </div>
            <DiagramView diagrams={lesson.diagrams} title={lesson.title} />
          </section>

          {lesson.technique && (lesson.technique.feet || lesson.technique.body || lesson.technique.timing) && (
            <section className="card">
              <h2 className="h3" style={{ marginBottom: 12 }}>
                Technique detail
              </h2>
              <div className="technique-grid">
                {lesson.technique.feet && (
                  <div className="technique-item">
                    <span className="mono">Foot placement</span>
                    <p>{lesson.technique.feet}</p>
                  </div>
                )}
                {lesson.technique.body && (
                  <div className="technique-item">
                    <span className="mono">Body position</span>
                    <p>{lesson.technique.body}</p>
                  </div>
                )}
                {lesson.technique.timing && (
                  <div className="technique-item">
                    <span className="mono">Timing</span>
                    <p>{lesson.technique.timing}</p>
                  </div>
                )}
              </div>
            </section>
          )}

          <section className="card">
            <div className="row" style={{ gap: 8, marginBottom: 10 }}>
              <span className="badge badge-accent">In the match</span>
            </div>
            <h2 className="h3" style={{ marginBottom: 8 }}>
              How to apply it
            </h2>
            <p style={{ color: 'var(--text-soft)', fontSize: 14, lineHeight: 1.75 }}>{lesson.matchApplication}</p>
          </section>

          {lesson.keyPoints.length > 0 && (
            <section className="card" style={{ background: 'linear-gradient(150deg, var(--accent-soft), var(--surface) 55%)' }}>
              <div className="row" style={{ gap: 8, marginBottom: 12 }}>
                <ZapIcon size={15} style={{ color: 'var(--accent)' }} />
                <h2 className="h3" style={{ fontSize: 15 }}>
                  Remember these
                </h2>
              </div>
              <ul className="stack" style={{ gap: 8 }}>
                {lesson.keyPoints.map((point) => (
                  <li key={point} className="row" style={{ alignItems: 'flex-start', gap: 8, fontSize: 13.5, color: 'var(--text-soft)' }}>
                    <CheckCircleIcon size={14} style={{ color: 'var(--accent)', flex: 'none', marginTop: 3 }} />
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="side-panel">
          <div className="card">
            <div className="row-between">
              <span className="mono muted">Lesson info</span>
              {saved ? (
                <button
                  className={`icon-btn${favourite ? ' is-on' : ''}`}
                  onClick={() => toggleFavourite(lesson.id)}
                  aria-label={favourite ? 'Remove favourite' : 'Add favourite'}
                >
                  {favourite ? <HeartIcon size={16} /> : <HeartIcon size={16} style={{ opacity: 0.5 }} />}
                </button>
              ) : (
                <button className="icon-btn" onClick={() => saveLesson(lesson.id)} aria-label="Save lesson">
                  <BookmarkIcon size={16} />
                </button>
              )}
            </div>
            <div style={{ marginTop: 8 }}>
              <div className="kv">
                <span>Category</span>
                <span>{category?.name}</span>
              </div>
              <div className="kv">
                <span>Difficulty</span>
                <span>{lesson.difficulty}</span>
              </div>
              <div className="kv">
                <span>Practice time</span>
                <span>{lesson.practiceTime}</span>
              </div>
              <div className="kv">
                <span>Source</span>
                <span style={{ maxWidth: '55%', wordBreak: 'break-word' }}>{lesson.sourceLabel}</span>
              </div>
              <div className="kv">
                <span>Status</span>
                <span className="row" style={{ gap: 5, justifyContent: 'flex-end' }}>
                  {saved ? (
                    <>
                      <CheckCircleIcon size={13} style={{ color: 'var(--accent)' }} /> Saved
                    </>
                  ) : (
                    'Not saved'
                  )}
                </span>
              </div>
            </div>
            {!saved && (
              <button className="btn btn-primary btn-block" style={{ marginTop: 14 }} onClick={() => saveLesson(lesson.id)}>
                Save to library
              </button>
            )}
          </div>

          <div className="card">
            <div className="row" style={{ gap: 8, marginBottom: 12 }}>
              <WarningIcon size={15} style={{ color: 'var(--danger)' }} />
              <h3 className="h3" style={{ fontSize: 14.5 }}>
                Common mistakes
              </h3>
            </div>
            <div className="coach-list">
              {lesson.coaching.mistakes.map((m) => (
                <div key={m} className="coach-item bad">
                  <XIcon size={13} />
                  <span>{m}</span>
                </div>
              ))}
            </div>
            <div className="divider" style={{ margin: '18px 0' }} />
            <div className="row" style={{ gap: 8, marginBottom: 12 }}>
              <CheckCircleIcon size={15} style={{ color: 'var(--accent)' }} />
              <h3 className="h3" style={{ fontSize: 14.5 }}>
                Improve faster
              </h3>
            </div>
            <div className="coach-list">
              {lesson.coaching.tips.map((t) => (
                <div key={t} className="coach-item good">
                  <ArrowRight size={13} />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <span className="mono accent-text">Beginner advice</span>
            <p className="tiny" style={{ marginTop: 8, color: 'var(--text-soft)', lineHeight: 1.7 }}>
              {lesson.coaching.beginner}
            </p>
            <div className="divider" style={{ margin: '16px 0' }} />
            <span className="mono accent-text">Advanced advice</span>
            <p className="tiny" style={{ marginTop: 8, color: 'var(--text-soft)', lineHeight: 1.7 }}>
              {lesson.coaching.advanced}
            </p>
          </div>

          <div className="card">
            <span className="mono muted">Practice plan</span>
            <ul className="stack" style={{ marginTop: 12, gap: 10 }}>
              {lesson.coaching.drills.map((d, i) => (
                <li key={d} className="row" style={{ alignItems: 'flex-start', gap: 10, fontSize: 13, color: 'var(--text-soft)' }}>
                  <span className="step-num" style={{ width: 22, height: 22, fontSize: 9.5, borderRadius: 7 }}>
                    {i + 1}
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>More in {category?.name}</h2>
            <Link to={`/explore/${lesson.category}`} className="link">
              View category <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-2">
            {related.map((l) => (
              <LessonCard key={l.id} lesson={l} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
