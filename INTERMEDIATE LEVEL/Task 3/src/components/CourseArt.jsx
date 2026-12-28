/** Gradient course thumbnail with a glyph — no remote images, nothing to break. */
export default function CourseArt({ course, compact = false }) {
  return (
    <div
      className={`sb-art sb-art--${course.art}${compact ? " sb-art--compact" : ""}`}
      role="img"
      aria-label={`${course.title} course artwork`}
    >
      <i className={`bi ${course.icon}`} aria-hidden="true" />
      <span className="sb-art__glow" aria-hidden="true" />
    </div>
  );
}
