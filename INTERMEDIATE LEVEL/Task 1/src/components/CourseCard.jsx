import { BookmarkIcon, ClockIcon, ICONS, PlayIcon, StarIcon, UsersIcon } from "./Icons.jsx";
import { usePlatform } from "../context/PlatformContext.jsx";

export default function CourseCard({ course }) {
  const { isSaved, toggleSaved } = usePlatform();
  const saved = isSaved(course.id);
  const Glyph = ICONS[course.icon] || ICONS.sparkle;

  return (
    <article className="course">
      <div className={`course__media course__media--${course.tone}`}>
        <span className="course__badge">{course.level}</span>
        <span className="course__glyph" aria-hidden="true">
          <Glyph size={30} />
        </span>
        <span className="course__play" aria-hidden="true">
          <PlayIcon size={14} />
          Preview
        </span>
      </div>

      <div className="course__content">
        <div className="course__row">
          <p className="course__category">{course.category}</p>
          <p className="course__rating">
            <StarIcon />
            <span>{course.rating.toFixed(1)}</span>
            <span className="course__reviews">({course.reviews.toLocaleString()})</span>
          </p>
        </div>

        <h3 className="course__title">{course.title}</h3>
        <p className="course__blurb">{course.blurb}</p>

        <ul className="course__facts">
          <li>
            <ClockIcon size={15} />
            {course.hours} hours · {course.lessons} lessons
          </li>
          <li>
            <UsersIcon size={15} />
            {course.learners} learners
          </li>
        </ul>

        <div className="course__footer">
          <p className="course__price">
            <span className="course__amount">${course.price}</span>
            <s className="course__was">${course.was}</s>
          </p>

          <button
            type="button"
            className={`save${saved ? " save--on" : ""}`}
            aria-pressed={saved}
            onClick={() => toggleSaved(course.id)}
          >
            <BookmarkIcon size={15} filled={saved} />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </article>
  );
}
