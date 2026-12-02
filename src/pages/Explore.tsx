import { Link } from 'react-router-dom';
import { useApp } from '../lib/state';
import { categories } from '../data/categories';
import { CategoryCard } from '../components/CategoryCard';
import { LessonCard } from '../components/LessonCard';
import { ArrowRight, BallIcon, SparkIcon } from '../components/Icons';

export function Explore() {
  const { allLessons } = useApp();
  const samples = allLessons.filter((l) => l.id.startsWith('sample-')).slice(0, 6);

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <span className="eyebrow">Learning catalogue</span>
          <h1 className="h1" style={{ marginTop: 8 }}>
            Explore football
          </h1>
          <p className="lede" style={{ marginTop: 8 }}>
            Every part of the game, broken into lessons you can train on your own. Pick an area and start with a
            sample breakdown.
          </p>
        </div>
        <Link to="/analyze" className="btn btn-ghost btn-sm">
          <SparkIcon size={14} /> Analyse your own
        </Link>
      </div>

      <div className="grid grid-4">
        {categories.map((category, i) => (
          <CategoryCard key={category.id} category={category} index={i} />
        ))}
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Sample lessons</h2>
          <span className="mono muted">Demonstration content</span>
        </div>
        <p className="tiny muted" style={{ marginTop: -8, marginBottom: 16, maxWidth: '64ch' }}>
          These hand-written lessons show how a TekAI breakdown is structured. They are not generated from video —
          the demonstration engine uses them as templates until a real analysis backend is connected.
        </p>
        <div className="grid grid-3">
          {samples.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </section>

      <section className="card" style={{ marginTop: 34, display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap' }}>
        <span className="empty-icon" style={{ margin: 0, color: 'var(--accent)' }}>
          <BallIcon size={22} />
        </span>
        <div style={{ flex: 1, minWidth: 220 }}>
          <h3 className="h3">Found a tutorial you want to keep?</h3>
          <p className="tiny muted" style={{ marginTop: 4 }}>
            Send TekAI the link and it becomes a lesson in your library — with your own notes attached.
          </p>
        </div>
        <Link to="/analyze" className="btn btn-primary">
          Analyse a video <ArrowRight size={15} />
        </Link>
      </section>
    </main>
  );
}
