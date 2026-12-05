import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../lib/state';
import { categories } from '../data/categories';
import type { CategoryId } from '../types';
import { CategoryCard } from '../components/CategoryCard';
import { LessonCard } from '../components/LessonCard';
import { ArrowRight, SparkIcon } from '../components/Icons';

export function Explore() {
  const { allLessons } = useApp();
  const [filter, setFilter] = useState<'all' | CategoryId>('all');

  const catalogue = useMemo(() => allLessons.filter((l) => l.id.startsWith('sample-')), [allLessons]);
  const groups = useMemo(
    () =>
      categories.map((category) => ({
        category,
        lessons: catalogue.filter((l) => l.category === category.id),
      })),
    [catalogue],
  );
  const shown = filter === 'all' ? groups : groups.filter((g) => g.category.id === filter);

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <h1 className="h1">Explore</h1>
          <p className="lede" style={{ marginTop: 8 }}>
            {catalogue.length} lessons across {categories.length} parts of the game. Pick an area and work through it
            in order.
          </p>
        </div>
        <Link to="/analyze" className="btn btn-ghost btn-sm">
          <SparkIcon size={14} /> Analyse your own
        </Link>
      </div>

      <div className="grid grid-4">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>

      <div className="catalogue-bar" role="group" aria-label="Filter lessons by category">
        <button className={`chip${filter === 'all' ? ' active' : ''}`} onClick={() => setFilter('all')}>
          All lessons <span className="chip-count">{catalogue.length}</span>
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            className={`chip${filter === category.id ? ' active' : ''}`}
            onClick={() => setFilter(category.id)}
          >
            {category.short} <span className="chip-count">{category.lessonCount}</span>
          </button>
        ))}
      </div>

      {shown.map(({ category, lessons }) => (
        <section className="section catalogue-group" key={category.id}>
          <div className="section-head">
            <h2>{category.name}</h2>
            <Link to={`/explore/${category.id}`} className="link">
              Open category <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-3">
            {lessons.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
