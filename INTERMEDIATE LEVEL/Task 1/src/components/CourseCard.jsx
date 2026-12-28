import { Bookmark, Clock, ICON_MAP, People, Play, Star } from "./Icons.jsx";
import { useSession } from "../context/SessionContext.jsx";

export default function CourseCard({ course }) {
  const { isSaved, toggleSaved } = useSession();
  const saved = isSaved(course.id);
  const Glyph = ICON_MAP[course.icon] || ICON_MAP.spark;

  return (
    <article className="card">
      <div className={`card__art card__art--${course.art}`}>
        <span className="card__icon" aria-hidden="true">
          <Glyph size={28} />
        </span>
        <span className="card__level">{course.level}</span>
        <span className="card__preview" aria-hidden="true">
          <Play size={12} />
          Preview
        </span>
      </div>

      <div className="card__body">
        <div className="card__top">
          <p className="card__track">{course.track}</p>
          <p className="card__rating">
            <Star />
            <strong>{course.rating.toFixed(1)}</strong>
            <span>({course.reviews.toLocaleString()})</span>
          </p>
        </div>

        <h3 className="card__title">{course.title}</h3>
        <p className="card__summary">{course.summary}</p>

        <ul className="card__facts">
          <li>
            <Clock size={14} />
            {course.hours}h · {course.lessons} lessons
          </li>
          <li>
            <People size={14} />
            {course.learners}
          </li>
        </ul>

        <div className="card__bottom">
          <p className="card__price">
            <span>${course.price}</span>
            <s>${course.was}</s>
          </p>
          <button
            type="button"
            className={`bookmark${saved ? " bookmark--active" : ""}`}
            aria-pressed={saved}
            onClick={() => toggleSaved(course.id)}
          >
            <Bookmark size={15} filled={saved} />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </article>
  );
}
