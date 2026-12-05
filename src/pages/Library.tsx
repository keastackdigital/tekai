import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../lib/state';
import { categories } from '../data/categories';
import type { Difficulty } from '../types';
import { LessonCard, LessonListRow } from '../components/LessonCard';
import { EmptyState } from '../components/EmptyState';
import { GridIcon, HeartIcon, LibraryIcon, ListIcon, SearchIcon, SparkIcon, XIcon } from '../components/Icons';
import { usePageTitle } from '../lib/usePageTitle';

const difficultyOptions: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];

export function Library() {
  const { savedLessons, removeLesson, savedEntries } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [difficulty, setDifficulty] = useState<string>('all');
  const [favouritesOnly, setFavouritesOnly] = useState(false);
  const [sort, setSort] = useState<'recent' | 'name'>('recent');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  usePageTitle('My library');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = savedLessons.filter(({ lesson, entry }) => {
      if (q && !`${lesson.title} ${lesson.summary} ${lesson.difficulty}`.toLowerCase().includes(q)) return false;
      if (category !== 'all' && lesson.category !== category) return false;
      if (difficulty !== 'all' && lesson.difficulty !== difficulty) return false;
      if (favouritesOnly && !entry.favourite) return false;
      return true;
    });
    return sort === 'name'
      ? [...list].sort((a, b) => a.lesson.title.localeCompare(b.lesson.title))
      : list;
  }, [savedLessons, query, category, difficulty, favouritesOnly, sort]);

  const activeFilters = Number(category !== 'all') + Number(difficulty !== 'all') + Number(favouritesOnly);

  function clearFilters() {
    setQuery('');
    setCategory('all');
    setDifficulty('all');
    setFavouritesOnly(false);
  }

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <h1 className="h1">My library</h1>
          <p className="lede" style={{ marginTop: 8 }}>
            {savedEntries.length} saved lesson{savedEntries.length === 1 ? '' : 's'} ·{' '}
            {savedEntries.filter((s) => s.favourite).length} favourite
            {savedEntries.filter((s) => s.favourite).length === 1 ? '' : 's'}
          </p>
        </div>
        <Link to="/analyze" className="btn btn-primary btn-sm">
          <SparkIcon size={14} /> Analyse a video
        </Link>
      </div>

      <div className="toolbar">
        <div className="input-wrap">
          <span className="input-icon">
            <SearchIcon size={16} />
          </span>
          <input
            className="input"
            placeholder="Search lessons, techniques, difficulty"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search library"
          />
          {query && (
            <button
              className="icon-btn"
              style={{ position: 'absolute', right: 6 }}
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <XIcon size={14} />
            </button>
          )}
        </div>

        <div className="filter-group">
          <select className="select" value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: 'auto', minWidth: 150 }} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select className="select" value={difficulty} onChange={(e) => setDifficulty(e.target.value)} style={{ width: 'auto', minWidth: 140 }} aria-label="Filter by difficulty">
            <option value="all">All levels</option>
            {difficultyOptions.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <button
            className={`chip${favouritesOnly ? ' active' : ''}`}
            aria-pressed={favouritesOnly}
            onClick={() => setFavouritesOnly((v) => !v)}
          >
            <HeartIcon size={12} /> Favourites
          </button>
          <div className="filter-divider" />
          <select className="select" value={sort} onChange={(e) => setSort(e.target.value as 'recent' | 'name')} style={{ width: 'auto' }} aria-label="Sort">
            <option value="recent">Recently added</option>
            <option value="name">A–Z</option>
          </select>
          <div className="view-toggle">
            <button
              className={view === 'grid' ? 'active' : ''}
              aria-pressed={view === 'grid'}
              onClick={() => setView('grid')}
              aria-label="Grid view"
            >
              <GridIcon size={15} />
            </button>
            <button
              className={view === 'list' ? 'active' : ''}
              aria-pressed={view === 'list'}
              onClick={() => setView('list')}
              aria-label="List view"
            >
              <ListIcon size={15} />
            </button>
          </div>
        </div>
      </div>

      <div className="row-between" style={{ marginBottom: 14 }}>
        <span className="tiny muted">
          {filtered.length} result{filtered.length === 1 ? '' : 's'}
          {activeFilters > 0 && ` · ${activeFilters} filter${activeFilters === 1 ? '' : 's'} active`}
        </span>
        {(activeFilters > 0 || query) && (
          <button className="link" style={{ fontSize: 12.5, color: 'var(--muted)' }} onClick={clearFilters}>
            Clear all
          </button>
        )}
      </div>

      {savedLessons.length === 0 ? (
        <EmptyState
          icon={<LibraryIcon size={20} />}
          title="Your library is empty"
          description="Save a lesson from Explore or after an analysis, and it will appear here — searchable and organised by category."
          action={
            <Link to="/explore" className="btn btn-primary btn-sm">
              Browse categories
            </Link>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<SearchIcon size={20} />}
          title="No lessons match those filters"
          description="Try a different category, level or search term. Your saved lessons are still in the library."
          action={
            <button className="btn btn-subtle btn-sm" onClick={clearFilters}>
              Reset filters
            </button>
          }
        />
      ) : view === 'grid' ? (
        <div className="grid grid-3">
          {filtered.map(({ lesson, entry }) => (
            <LessonCard key={lesson.id} lesson={lesson} entry={entry} onRemove={removeLesson} />
          ))}
        </div>
      ) : (
        <div className="stack" style={{ gap: 10 }}>
          {filtered.map(({ lesson, entry }) => (
            <LessonListRow key={lesson.id} lesson={lesson} entry={entry} onRemove={removeLesson} />
          ))}
        </div>
      )}

      {savedLessons.length > 0 && (
        <p className="tiny muted" style={{ marginTop: 26, display: 'flex', gap: 6, alignItems: 'center' }}>
          <HeartIcon size={12} /> Saved lessons persist in this browser using local storage.
        </p>
      )}
    </main>
  );
}
