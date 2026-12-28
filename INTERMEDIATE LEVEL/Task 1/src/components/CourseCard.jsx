import {
  BookmarkIcon,
  CATEGORY_ICONS,
  ClockIcon,
  StarIcon,
  UsersIcon,
} from "./Icons.jsx";
import { useLearner } from "../context/LearnerContext.jsx";

export default function CourseCard({ course, wide = false }) {
  const { isSaved, toggleSaved } = useLearner();
  const saved = isSaved(course.id);
  const Glyph = CATEGORY_ICONS[course.icon] || CATEGORY_ICONS.compass;

  return (
    <article className={`course${wide ? " course--wide" : ""}`}>
      <div className={`course__art course__art--${course.tone}`} aria-hidden="true">
        <span className="course__glyph">
          <Glyph size={wide ? 44 : 32} />
        </span>
        <span className="course__level">{course.level}</span>
      </div>

      <div className="course__body">
        <p className="course__kicker">{course.category}</p>
        <h3 className="course__title">{course.title}</h3>
        <p className="course__blurb">{course.blurb}</p>

        <div className="course__meta">
          <span className="course__rating">
            <StarIcon />
            <strong>{course.rating.toFixed(1)}</strong>
            <span className="course__reviews">({course.reviews.toLocaleString()})</span>
          </span>
          <span className="course__fact">
            <ClockIcon size={15} />
            {course.hours}h · {course.lessons} lessons
          </span>
          <span className="course__fact">
            <UsersIcon size={15} />
            {course.learners}
          </span>
        </div>

        <div className="course__foot">
          <p className="course__price">
            <span className="course__amount">${course.price}</span>
            <s className="course__was">${course.was}</s>
          </p>

          <button
            type="button"
            className={`save${saved ? " is-saved" : ""}`}
            aria-pressed={saved}
            onClick={() => toggleSaved(course.id)}
          >
            <BookmarkIcon size={16} filled={saved} />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </article>
  );
}
