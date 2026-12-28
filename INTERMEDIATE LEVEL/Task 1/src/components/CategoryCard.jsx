import { Arrow, ICON_MAP } from "./Icons.jsx";

export default function CategoryCard({ category }) {
  const Glyph = ICON_MAP[category.icon] || ICON_MAP.spark;

  return (
    <article className="cat">
      <span className="cat__icon" aria-hidden="true">
        <Glyph size={22} />
      </span>
      <h3 className="cat__label">{category.label}</h3>
      <p className="cat__note">{category.note}</p>
      <p className="cat__count">
        {category.count} courses
        <Arrow size={15} />
      </p>
    </article>
  );
}
