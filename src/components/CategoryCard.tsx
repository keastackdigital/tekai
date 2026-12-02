import { Link } from 'react-router-dom';
import type { Category } from '../types';
import { ArrowUpRight } from './Icons';

export function CategoryCard({ category, index }: { category: Category; index: number }) {
  return (
    <Link to={`/explore/${category.id}`} className="category-card">
      <img src={category.cover} alt="" loading="lazy" />
      <span className="cat-index">{String(index + 1).padStart(2, '0')}</span>
      <h3>{category.name}</h3>
      <p>{category.blurb}</p>
      <span className="cat-foot">
        {category.lessonCount} lessons <ArrowUpRight size={13} />
      </span>
    </Link>
  );
}
