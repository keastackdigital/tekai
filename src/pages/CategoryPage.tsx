import { Link, useParams } from 'react-router-dom';
import { categoryById } from '../data/categories';
import { useApp } from '../lib/state';
import { LessonCard } from '../components/LessonCard';
import { EmptyState } from '../components/EmptyState';
import { ArrowRight, ChevronLeft, CompassIcon, SparkIcon } from '../components/Icons';

export function CategoryPage() {
  const { categoryId = '' } = useParams();
  const category = categoryById(categoryId);
  const { allLessons } = useApp();

  if (!category) {
    return (
      <main className="page">
        <EmptyState
          icon={<CompassIcon size={20} />}
          title="Category not found"
          description="That football category does not exist. Browse all categories to find what you are looking for."
          action={
            <Link to="/explore" className="btn btn-primary btn-sm">
              All categories
            </Link>
          }
        />
      </main>
    );
  }

  // A seeded analysis is a copy of a catalogue lesson, so collapse repeats by title.
  const seenTitles = new Set<string>();
  const lessons = allLessons.filter((l) => l.category === category.id).filter((l) => {
    const key = l.title.trim().toLowerCase();
    if (seenTitles.has(key)) return false;
    seenTitles.add(key);
    return true;
  });

  return (
    <main className="page">
      <Link to="/explore" className="btn btn-ghost btn-sm" style={{ marginBottom: 16 }}>
        <ChevronLeft size={14} /> Explore
      </Link>

      <section className="lesson-hero" style={{ minHeight: 240 }}>
        <img className="hero-img" src={category.cover} alt="" />
        <span className="badge badge-accent">Category</span>
        <h1 className="h1" style={{ marginTop: 14 }}>
          {category.name}
        </h1>
        <p className="lede" style={{ marginTop: 10 }}>
          {category.blurb}
        </p>
        <div className="chip-row" style={{ marginTop: 16 }}>
          {category.skills.map((s) => (
            <span key={s} className="badge badge-outline">
              {s}
            </span>
          ))}
        </div>
      </section>

      <div className="row-between" style={{ margin: '30px 0 16px' }}>
        <h2 className="h3">
          {lessons.length} lesson{lessons.length === 1 ? '' : 's'} to start with
        </h2>
        <Link to="/analyze" className="link" style={{ color: 'var(--muted)' }}>
          <SparkIcon size={13} /> Analyse your own
        </Link>
      </div>

      {lessons.length ? (
        <div className="grid grid-3">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<SparkIcon size={20} />}
          title="No lessons here yet"
          description="Be the first: analyse a video in this category and it will appear here alongside your saved lessons."
          action={
            <Link to="/analyze" className="btn btn-primary btn-sm">
              Analyse a video <ArrowRight size={14} />
            </Link>
          }
        />
      )}

      <div className="card" style={{ marginTop: 28 }}>
        <span className="mono muted">Roadmap</span>
        <p className="tiny muted" style={{ marginTop: 8, maxWidth: '70ch', lineHeight: 1.7 }}>
          The catalogue shows a starter set of lessons. In production this category would fill with community-analysed
          clips, and your own analyses would be tagged automatically by technique.
        </p>
      </div>
    </main>
  );
}
