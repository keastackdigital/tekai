import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../lib/state';
import { categories } from '../data/categories';
import { usePageTitle } from '../lib/usePageTitle';
import type { CategoryId } from '../types';
import { CategoryCard } from '../components/CategoryCard';
import { LessonCard } from '../components/LessonCard';
import { ArrowRight, SearchIcon, SparkIcon, XIcon } from '../components/Icons';

export function Explore() {
  const { allLessons } = useApp();
  const [filter, setFilter] = useState<'all' | CategoryId>('all');
  const [query, setQuery] = useState('');
  usePageTitle('Explore');

  const catalogue = useMemo(() => allLessons.filter((l) => l.id.startsWith('sample-')), [allLessons]);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories.map((category) => ({
      category,
      lessons: catalogue.filter(
        (l) =>
          l.category === category.id &&
          (!q || `${l.title} ${l.summary} ${l.difficulty}`.toLowerCase().includes(q)),
      ),
    }));
  }, [catalogue, query]);

  const shown = (filter === 'all' ? groups : groups.filter((g) => g.category.id === filter)).filter(
    (g) => g.lessons.length > 0,
  );
  const resultCount = shown.reduce((total, g) => total + g.lessons.length, 0);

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

      <div className="catalogue-toolbar">
        <div className="input-wrap catalogue-search">
          <span className="input-icon">
            <SearchIcon size={16} />
          </span>
          <input
            className="input"
            placeholder="Search lessons"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search lessons"
          />
          {query && (
            <button className="icon-btn catalogue-clear" onClick={() => setQuery('')} aria-label="Clear search">
              <XIcon size={14} />
            </button>
          )}
        </div>
        <div className="catalogue-bar" role="group" aria-label="Filter lessons by category">
          <button
            className={`chip${filter === 'all' ? ' active' : ''}`}
            aria-pressed={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            All lessons <span className="chip-count">{catalogue.length}</span>
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              className={`chip${filter === category.id ? ' active' : ''}`}
              aria-pressed={filter === category.id}
              onClick={() => setFilter(category.id)}
            >
              {category.short} <span className="chip-count">{category.lessonCount}</span>
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="tiny muted" style={{ marginTop: 28 }}>
          No lessons match “{query.trim()}”. Try a different word or clear the search.
        </p>
      ) : (
        <>
          {query && (
            <p className="tiny muted" style={{ marginTop: 24 }}>
              {resultCount} lesson{resultCount === 1 ? '' : 's'} matching “{query.trim()}”
            </p>
          )}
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
        </>
      )}
    </main>
  );
}
