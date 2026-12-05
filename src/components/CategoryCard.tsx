import { Link } from 'react-router-dom';
import type { Category } from '../types';

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link to={`/explore/${category.id}`} className="category-card">
      <img src={category.cover} alt="" loading="lazy" />
      <h3>{category.name}</h3>
      <span className="cat-foot">{category.lessonCount} lessons</span>
    </Link>
  );
}
