/**
 * Initials avatar. No remote images are used anywhere in this project, so
 * there is nothing to break and the label is always meaningful.
 */
export default function Avatar({ initials, name, size = "md", tint = "blue" }) {
  return (
    <span
      className={`avatar avatar--${size} avatar--${tint}`}
      role="img"
      aria-label={`${name} avatar`}
    >
      {initials}
    </span>
  );
}
