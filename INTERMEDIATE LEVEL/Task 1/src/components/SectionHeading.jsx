/**
 * Shared section heading: small eyebrow, title and optional description.
 * Keeps typography consistent across the Home and About pages.
 */
export default function SectionHeading({ eyebrow, title, text, align = "center" }) {
  return (
    <header className={`section__head section__head--${align}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="section__title">{title}</h2>
      {text ? <p className="section__text">{text}</p> : null}
    </header>
  );
}
