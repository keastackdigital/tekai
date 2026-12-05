import { Link, useParams } from 'react-router-dom';
import { categoryById } from '../data/categories';
import { useApp } from '../lib/state';
import { LessonCard } from '../components/LessonCard';
import { EmptyState } from '../components/EmptyState';
import { usePageTitle } from '../lib/usePageTitle';
import { ArrowRight, ChevronLeft, CompassIcon, SparkIcon } from '../components/Icons';

export function CategoryPage() {
  const { categoryId = '' } = useParams();
  const category = categoryById(categoryId);
  const { allLessons } = useApp();
  usePageTitle(category?.name ?? 'Category not found');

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
      <Link to="/explore" className="btn btn-ghost btn-sm" style={{ marginBottom: 20 }}>
        <ChevronLeft size={14} /> All categories
      </Link>

      <div className="page-head">
        <div>
          <h1 className="h1">{category.name}</h1>
          <p className="lede" style={{ marginTop: 8 }}>
            {category.blurb}
          </p>
          <div className="chip-row" style={{ marginTop: 14 }}>
            {category.skills.map((s) => (
              <span key={s} className="badge badge-outline">
                {s}
              </span>
            ))}
          </div>
        </div>
        <span className="tiny muted">
          {lessons.length} lesson{lessons.length === 1 ? '' : 's'}
        </span>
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
          description="Analyse a video in this category and it will appear here alongside the catalogue."
          action={
            <Link to="/analyze" className="btn btn-primary btn-sm">
              Analyse a video <ArrowRight size={14} />
            </Link>
          }
        />
      )}
    </main>
  );
}
