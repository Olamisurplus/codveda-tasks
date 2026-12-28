import { BookmarkIcon, ClockIcon, PlayIcon, StarIcon, UsersIcon } from "./Icons.jsx";
import { useUser } from "../context/UserContext.jsx";

/**
 * Course card used in the "Popular courses" grid.
 *
 * The bookmark button reads and writes shared state in Context, so the count
 * in the navbar updates from anywhere on the site.
 */
export default function CourseCard({ course }) {
  const { isSaved, toggleSaved } = useUser();
  const saved = isSaved(course.id);

  return (
    <li className="course">
      {/* Colour block instead of an image keeps the page fast and consistent */}
      <div className={`course__thumb course__thumb--${course.tone}`}>
        <span className="course__category">{course.category}</span>
        <span className="course__play" aria-hidden="true">
          <PlayIcon size={18} />
        </span>
      </div>

      <div className="course__body">
        <div className="course__meta-top">
          <span className="pill pill--level">{course.level}</span>
          <span className="course__rating">
            <StarIcon size={14} />
            {course.rating}
          </span>
        </div>

        <h3 className="course__title">{course.title}</h3>
        <p className="course__blurb">{course.blurb}</p>

        <ul className="course__facts">
          <li>
            <ClockIcon size={15} />
            {course.weeks} weeks
          </li>
          <li>
            <PlayIcon size={15} />
            {course.lessons} lessons
          </li>
          <li>
            <UsersIcon size={15} />
            {course.learners}
          </li>
        </ul>

        <div className="course__footer">
          <span className={`course__price${course.price === "Free" ? " course__price--free" : ""}`}>
            {course.price}
          </span>

          <button
            type="button"
            className={`save-btn${saved ? " is-saved" : ""}`}
            onClick={() => toggleSaved(course.id)}
            aria-pressed={saved}
            aria-label={
              saved
                ? `Remove ${course.title} from saved courses`
                : `Save ${course.title} for later`
            }
          >
            <BookmarkIcon size={17} filled={saved} />
            <span>{saved ? "Saved" : "Save"}</span>
          </button>
        </div>
      </div>
    </li>
  );
}
