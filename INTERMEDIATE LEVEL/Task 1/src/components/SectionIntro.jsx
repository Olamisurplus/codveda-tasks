/** Small reusable section header: label, title and optional supporting line. */
export default function SectionIntro({ label, title, text, align = "left" }) {
  return (
    <header className={`intro intro--${align}`}>
      {label ? <p className="intro__label">{label}</p> : null}
      <h2 className="intro__title">{title}</h2>
      {text ? <p className="intro__text">{text}</p> : null}
    </header>
  );
}
