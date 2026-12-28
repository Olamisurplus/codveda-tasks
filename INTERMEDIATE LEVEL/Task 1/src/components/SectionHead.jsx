/** Numbered editorial section header used by every page. */
export default function SectionHead({ number, eyebrow, title, text, align = "start" }) {
  return (
    <header className={`head head--${align}`}>
      {eyebrow ? (
        <p className="head__eyebrow">
          {number ? <span className="head__number">{number}</span> : null}
          {eyebrow}
        </p>
      ) : null}
      <h2 className="head__title">{title}</h2>
      {text ? <p className="head__text">{text}</p> : null}
    </header>
  );
}
