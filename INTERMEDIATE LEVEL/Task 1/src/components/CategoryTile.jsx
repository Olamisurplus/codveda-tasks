import { ICONS, ArrowUpRightIcon } from "./Icons.jsx";

export default function CategoryTile({ category }) {
  const Glyph = ICONS[category.icon] || ICONS.sparkle;

  return (
    <article className={`tile${category.span === "wide" ? " tile--wide" : ""}`}>
      <span className="tile__icon">
        <Glyph size={22} />
      </span>
      <div className="tile__body">
        <h3 className="tile__name">{category.name}</h3>
        <p className="tile__blurb">{category.blurb}</p>
        <p className="tile__count">{category.courses} courses</p>
      </div>
      <span className="tile__arrow" aria-hidden="true">
        <ArrowUpRightIcon size={18} />
      </span>
    </article>
  );
}
