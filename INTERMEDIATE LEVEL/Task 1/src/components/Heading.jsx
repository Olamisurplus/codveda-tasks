/** Reusable section heading: eyebrow, title, supporting line. */
export default function Heading({ eyebrow, title, text, center = false }) {
  return (
    <div className={`heading${center ? " heading--center" : ""}`}>
      {eyebrow ? <p className="heading__eyebrow">{eyebrow}</p> : null}
      <h2 className="heading__title">{title}</h2>
      {text ? <p className="heading__text">{text}</p> : null}
    </div>
  );
}
