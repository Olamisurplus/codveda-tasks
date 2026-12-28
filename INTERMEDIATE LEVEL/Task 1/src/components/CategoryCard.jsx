import { CATEGORY_ICONS } from "./Icons.jsx";

export default function CategoryCard({ category, index }) {
  const Glyph = CATEGORY_ICONS[category.icon] || CATEGORY_ICONS.compass;

  return (
    <article className="track">
      <div className="track__top">
        <span className="track__index">{String(index + 1).padStart(2, "0")}</span>
        <span className="track__icon">
          <Glyph size={19} />
        </span>
      </div>
      <h3 className="track__name">{category.name}</h3>
      <p className="track__blurb">{category.blurb}</p>
      <p className="track__count">{category.courses} courses</p>
    </article>
  );
}
