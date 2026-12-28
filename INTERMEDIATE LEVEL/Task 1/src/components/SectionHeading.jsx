/**
 * Shared section heading (eyebrow + title + optional description).
 * `align` accepts "center" (default) or "left".
 */
export default function SectionHeading({ eyebrow, title, text, align = "center" }) {
  return (
    <header className={`section-head section-head--${align}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="section-title">{title}</h2>
      {text ? <p className="section-text">{text}</p> : null}
    </header>
  );
}
