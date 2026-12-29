import cx from "../lib/cx.js";

/** Section heading used by every demo section. */
export function SectionHeading({ id, eyebrow, title, description, children }) {
  return (
    <div className="demo-heading">
      <div>
        <p className="demo-heading__eyebrow">{eyebrow}</p>
        <h2 className="demo-heading__title" id={`${id}-heading`}>
          {title}
        </h2>
        {description ? <p className="demo-heading__desc">{description}</p> : null}
      </div>
      {children ? <div className="demo-heading__aside">{children}</div> : null}
    </div>
  );
}

/** Bordered panel that groups related specimens inside a section. */
export function Panel({ title, note, children, className }) {
  return (
    <div className={cx("demo-panel", className)}>
      <div className="demo-panel__head">
        <h3 className="demo-panel__title">{title}</h3>
        {note ? <p className="demo-panel__note">{note}</p> : null}
      </div>
      {children}
    </div>
  );
}
