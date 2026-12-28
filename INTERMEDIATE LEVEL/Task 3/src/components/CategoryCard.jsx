export default function CategoryCard({ category, count, onSelect }) {
  return (
    <article className={`card sb-cat sb-cat--${category.tint} h-100`}>
      <div className="card-body">
        <span className={`sb-cat__icon sb-tint-${category.tint}`} aria-hidden="true">
          <i className={`bi ${category.icon}`} />
        </span>

        <h3 className="sb-cat__title">{category.name}</h3>
        <p className="sb-cat__text">{category.blurb}</p>

        <div className="sb-cat__foot">
          <span className="sb-cat__count">
            {count} {count === 1 ? "course" : "courses"}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-link sb-cat__link"
            onClick={() => onSelect(category.id)}
          >
            Browse
            <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
            <span className="visually-hidden"> {category.name} courses</span>
          </button>
        </div>
      </div>
    </article>
  );
}
