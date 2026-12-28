export default function StatCard({ stat }) {
  return (
    <article className={`card sb-stat sb-stat--${stat.tint} h-100`}>
      <div className="card-body">
        <span className={`sb-stat__icon sb-tint-${stat.tint}`} aria-hidden="true">
          <i className={`bi ${stat.icon}`} />
        </span>

        <p className="sb-stat__value">
          {stat.value}
          {stat.suffix ? <span className="sb-stat__suffix">{stat.suffix}</span> : null}
        </p>

        <h3 className="sb-stat__label">{stat.label}</h3>
        <p className="sb-stat__note">{stat.note}</p>
      </div>
    </article>
  );
}
