import { Link } from 'react-router-dom';
import { useApp } from '../lib/state';
import { categories, categoryById } from '../data/categories';
import { VideoImport } from '../components/VideoImport';
import { LessonCard, LessonMiniRow } from '../components/LessonCard';
import { EmptyState } from '../components/EmptyState';
import { ArrowRight, BookmarkIcon, BallIcon, SparkIcon, TargetIcon, ZapIcon } from '../components/Icons';

function startOfWeek() {
  const d = new Date();
  const day = (d.getDay() + 6) % 7;
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - day);
  return d;
}

export function Dashboard() {
  const { state, savedEntries, savedLessons, recentAnalyses } = useApp();
  const firstName = state.profile.name.split(' ')[0];

  const weekStart = startOfWeek();
  const thisWeek = [...state.lessons.map((l) => l.createdAt), ...savedEntries.map((s) => s.savedAt)].filter(
    (iso) => new Date(iso) >= weekStart,
  ).length;

  const days = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(weekStart);
    day.setDate(weekStart.getDate() + i);
    const next = new Date(day);
    next.setDate(day.getDate() + 1);
    const count = [...state.lessons.map((l) => l.createdAt), ...savedEntries.map((s) => s.savedAt)].filter(
      (iso) => new Date(iso) >= day && new Date(iso) < next,
    ).length;
    return { label: ['M', 'T', 'W', 'T', 'F', 'S', 'S'][i], count };
  });
  const maxDay = Math.max(1, ...days.map((d) => d.count));
  const targetProgress = Math.min(100, Math.round((thisWeek / state.preferences.weeklyTarget) * 100));

  const suggested = categories.filter((c) => c.id !== 'speed').slice(0, 4);

  return (
    <main className="page">
      <div className="row-between" style={{ marginBottom: 20, flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow">
            {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
          </span>
          <h1 className="h2" style={{ marginTop: 6 }}>
            Welcome back, {firstName}.
          </h1>
          <p className="lede" style={{ marginTop: 6 }}>
            You are {state.preferences.weeklyTarget - thisWeek > 0 ? `${state.preferences.weeklyTarget - thisWeek} lesson${state.preferences.weeklyTarget - thisWeek === 1 ? '' : 's'}` : 'on track'} from this week’s target.
          </p>
        </div>
        <Link to="/library" className="btn btn-ghost btn-sm">
          Open library <ArrowRight size={14} />
        </Link>
      </div>

      <VideoImport />

      <div className="grid grid-4" style={{ marginTop: 18 }}>
        <div className="stat">
          <span className="stat-label">Saved lessons</span>
          <span className="stat-value">{savedEntries.length}</span>
          <span className="stat-note">In your personal library</span>
        </div>
        <div className="stat">
          <span className="stat-label">Analysed by you</span>
          <span className="stat-value">{recentAnalyses.length}</span>
          <span className="stat-note">Videos turned into lessons</span>
        </div>
        <div className="stat">
          <span className="stat-label">This week</span>
          <span className="stat-value">{thisWeek}</span>
          <span className="stat-note">Target {state.preferences.weeklyTarget} per week</span>
        </div>
        <div className="stat">
          <span className="stat-label">Focus</span>
          <span className="stat-value" style={{ fontSize: 17, lineHeight: 1.3, marginTop: 4 }}>
            {categoryById(state.lessons[0]?.category ?? 'dribbling')?.short ?? 'Dribbling'}
          </span>
          <span className="stat-note">Most studied category</span>
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Recently analysed</h2>
          <Link to="/analyze" className="link">
            Analyse another <ArrowRight size={13} />
          </Link>
        </div>
        {recentAnalyses.length > 0 ? (
          <div className="grid grid-3">
            {recentAnalyses.slice(0, 3).map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<SparkIcon size={20} />}
            title="No analyses yet"
            description="Paste a link or upload a clip and TekAI will build your first lesson."
            action={
              <Link to="/analyze" className="btn btn-primary btn-sm">
                Analyse a video
              </Link>
            }
          />
        )}
      </section>

      <div className="lesson-detail-grid" style={{ marginTop: 34 }}>
        <section>
          <div className="section-head">
            <h2>Recently saved skills</h2>
            <Link to="/library" className="link">
              View all <ArrowRight size={13} />
            </Link>
          </div>
          {savedLessons.length ? (
            <div className="stack" style={{ gap: 10 }}>
              {savedLessons.slice(0, 3).map(({ lesson, entry }) => (
                <LessonMiniRow key={lesson.id} lesson={lesson} entry={entry} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<BookmarkIcon size={20} />}
              title="Your library is empty"
              description="Save a lesson after reading it and it will live here, ready to revisit."
            />
          )}
        </section>

        <aside className="stack">
          <div className="card">
            <div className="row-between" style={{ marginBottom: 12 }}>
              <h3 className="h3" style={{ fontSize: 15 }}>
                Learning activity
              </h3>
              <span className="mono muted">{thisWeek}/{state.preferences.weeklyTarget}</span>
            </div>
            <div className="activity">
              {days.map((d, i) => (
                <div
                  key={i}
                  className={`activity-bar${d.count ? ' has' : ''}`}
                  style={{ height: d.count ? `${Math.max(18, (d.count / maxDay) * 100)}%` : 6 }}
                  title={`${d.count} lesson${d.count === 1 ? '' : 's'}`}
                >
                  <span>{d.label}</span>
                </div>
              ))}
            </div>
            <div className="activity-legend">
              <span>
                <span className="dot" /> Activity this week
              </span>
              <span style={{ marginLeft: 'auto' }}>{targetProgress}% of target</span>
            </div>
            <div className="stage-progress" style={{ marginTop: 12 }}>
              <i style={{ width: `${targetProgress}%` }} />
            </div>
          </div>

          <div className="card" style={{ background: 'linear-gradient(160deg, var(--accent-soft), var(--surface) 60%)' }}>
            <span className="mono accent-text">Player profile</span>
            <h3 className="h3" style={{ fontSize: 16, marginTop: 8 }}>
              {state.profile.goal || 'Set your development goal'}
            </h3>
            <p className="tiny muted" style={{ marginTop: 6 }}>
              {state.profile.position} · {state.profile.club}
            </p>
            <Link to="/profile" className="btn btn-subtle btn-sm" style={{ marginTop: 14 }}>
              Edit profile <ArrowRight size={13} />
            </Link>
          </div>
        </aside>
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Suggested for you</h2>
          <Link to="/explore" className="link">
            Explore categories <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-4">
          {suggested.map((category, i) => (
            <Link key={category.id} to={`/explore/${category.id}`} className="category-card" style={{ minHeight: 168 }}>
              <img src={category.cover} alt="" loading="lazy" />
              <span className="cat-index">0{i + 1}</span>
              <h3 style={{ fontSize: 15 }}>{category.name}</h3>
              <span className="cat-foot">
                {category.lessonCount} lessons <ArrowRight size={12} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="row" style={{ gap: 18, marginTop: 34, flexWrap: 'wrap', color: 'var(--muted)' }}>
        <span className="trust tiny">
          <BallIcon size={14} /> Coaching content reviewed for clarity
        </span>
        <span className="trust tiny">
          <TargetIcon size={14} /> Built for individual players
        </span>
        <span className="trust tiny">
          <ZapIcon size={14} /> Demo engine active
        </span>
      </div>
    </main>
  );
}
