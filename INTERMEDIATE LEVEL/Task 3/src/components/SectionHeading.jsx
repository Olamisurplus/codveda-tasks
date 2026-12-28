export default function SectionHeading({ eyebrow, title, text, action, id }) {
  return (
    <div className="sb-heading">
      <div className="sb-heading__copy">
        {eyebrow ? <p className="sb-heading__eyebrow">{eyebrow}</p> : null}
        <h2 className="sb-heading__title" id={id}>
          {title}
        </h2>
        {text ? <p className="sb-heading__text">{text}</p> : null}
      </div>
      {action ? <div className="sb-heading__action">{action}</div> : null}
    </div>
  );
}
