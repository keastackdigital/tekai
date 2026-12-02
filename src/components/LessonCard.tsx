import { Link } from 'react-router-dom';
import type { Lesson, SavedEntry } from '../types';
import { categoryById } from '../data/categories';
import { formatDate } from '../lib/utils';
import { useApp } from '../lib/state';
import { BookmarkIcon, ChevronRight, ClockIcon, HeartIcon, PlayIcon, TrashIcon } from './Icons';

interface Props {
  lesson: Lesson;
  entry?: SavedEntry;
  onRemove?: (id: string) => void;
  compact?: boolean;
}

export function LessonCard({ lesson, entry, onRemove }: Props) {
  const { isSaved, isFavourite, saveLesson, toggleFavourite } = useApp();
  const category = categoryById(lesson.category);
  const saved = Boolean(entry) || isSaved(lesson.id);
  const favourite = isFavourite(lesson.id);

  return (
    <article className="lesson-card">
      <div className="lesson-thumb">
        <img src={lesson.cover ?? category?.cover ?? '/img/tactical.jpg'} alt="" loading="lazy" />
        <div className="thumb-top">
          <span className="badge badge-accent">{category?.short ?? lesson.category}</span>
          {lesson.isDemo && <span className="badge badge-demo">Demo</span>}
        </div>
        <div className="card-actions">
          <button
            className={`icon-btn${favourite ? ' is-on' : ''}`}
            aria-label={favourite ? 'Remove from favourites' : 'Add to favourites'}
            onClick={() => (saved ? toggleFavourite(lesson.id) : saveLesson(lesson.id))}
            title={favourite ? 'Favourite' : 'Add to favourites'}
          >
            <HeartIcon size={16} />
          </button>
          {onRemove && (
            <button className="icon-btn" aria-label="Remove lesson" onClick={() => onRemove(lesson.id)} title="Remove">
              <TrashIcon size={16} />
            </button>
          )}
        </div>
        <div className="thumb-bottom">
          <span>{category?.name}</span>
          <span className="thumb-play">
            <PlayIcon size={13} />
          </span>
        </div>
      </div>

      <div className="lesson-body">
        <h3 className="lesson-title">
          <Link to={`/lesson/${lesson.id}`}>{lesson.title}</Link>
        </h3>
        <p className="lesson-summary">{lesson.summary}</p>
        <div className="lesson-foot">
          <span className={`badge badge-${lesson.difficulty.toLowerCase()}`}>{lesson.difficulty}</span>
          <span className="row" style={{ gap: 5 }}>
            <ClockIcon size={12} /> {lesson.practiceTime}
          </span>
          <span style={{ marginLeft: 'auto' }}>{formatDate(lesson.createdAt)}</span>
          {entry && !saved && <BookmarkIcon size={12} />}
        </div>
      </div>
    </article>
  );
}

export function LessonMiniRow({ lesson, entry }: Props) {
  const category = categoryById(lesson.category);
  return (
    <Link to={`/lesson/${lesson.id}`} className="mini-row">
      <img src={lesson.cover ?? category?.cover} alt="" loading="lazy" />
      <div style={{ minWidth: 0 }}>
        <div className="mini-title">{lesson.title}</div>
        <div className="mini-meta">
          {category?.short} · {lesson.practiceTime} · {entry ? formatDate(entry.savedAt) : formatDate(lesson.createdAt)}
        </div>
      </div>
      <ChevronRight size={15} style={{ marginLeft: 'auto' }} />
    </Link>
  );
}

export function LessonListRow({ lesson, entry, onRemove }: Props) {
  const category = categoryById(lesson.category);
  return (
    <div className="list-row">
      <Link to={`/lesson/${lesson.id}`}>
        <img src={lesson.cover ?? category?.cover} alt="" loading="lazy" />
      </Link>
      <div style={{ minWidth: 0 }}>
        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-accent">{category?.short}</span>
          <span className={`badge badge-${lesson.difficulty.toLowerCase()}`}>{lesson.difficulty}</span>
          {lesson.isDemo && <span className="badge badge-demo">Demo</span>}
        </div>
        <h3 className="lesson-title" style={{ marginTop: 6, fontSize: 15 }}>
          <Link to={`/lesson/${lesson.id}`}>{lesson.title}</Link>
        </h3>
        <p className="lesson-summary" style={{ marginTop: 4 }}>
          {lesson.summary}
        </p>
      </div>
      <div className="list-actions row" style={{ gap: 8 }}>
        <span className="tiny muted" style={{ whiteSpace: 'nowrap' }}>
          {entry ? formatDate(entry.savedAt) : formatDate(lesson.createdAt)}
        </span>
        {onRemove && (
          <button className="icon-btn" onClick={() => onRemove(lesson.id)} aria-label="Remove lesson">
            <TrashIcon size={16} />
          </button>
        )}
        <Link to={`/lesson/${lesson.id}`} className="btn btn-subtle btn-sm">
          Open
        </Link>
      </div>
    </div>
  );
}
