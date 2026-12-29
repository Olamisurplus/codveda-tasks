import cx from "../lib/cx.js";
import useScrollReveal from "../motion/useScrollReveal.js";

/**
 * Section heading used by every demo section.
 *
 * The eyebrow, title, description and aside reveal as a small staggered group
 * when the section first scrolls into view. `useScrollReveal` returns the ref
 * and owns the ScrollTrigger, so every section gets the same entrance without
 * repeating the animation code.
 */
export function SectionHeading({ id, eyebrow, title, description, children }) {
  const ref = useScrollReveal({ y: 20, stagger: 0.06 });

  return (
    <div className="demo-heading" ref={ref}>
      <div>
        <p className="demo-heading__eyebrow" data-reveal-item>
          {eyebrow}
        </p>
        <h2 className="demo-heading__title" id={`${id}-heading`} data-reveal-item>
          {title}
        </h2>
        {description ? (
          <p className="demo-heading__desc" data-reveal-item>
            {description}
          </p>
        ) : null}
      </div>
      {children ? (
        <div className="demo-heading__aside" data-reveal-item>
          {children}
        </div>
      ) : null}
    </div>
  );
}

/** Bordered panel that groups related specimens inside a section. */
export function Panel({ title, note, children, className }) {
  const ref = useScrollReveal({ self: true, y: 22 });

  return (
    <div className={cx("demo-panel", className)} ref={ref}>
      <div className="demo-panel__head">
        <h3 className="demo-panel__title">{title}</h3>
        {note ? <p className="demo-panel__note">{note}</p> : null}
      </div>
      {children}
    </div>
  );
}
