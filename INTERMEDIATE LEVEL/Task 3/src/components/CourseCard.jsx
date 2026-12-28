import CourseArt from "./CourseArt.jsx";

const LEVEL_TINT = {
  Beginner: "success",
  Intermediate: "primary",
  Advanced: "warning",
};

const initials = (name) =>
  name
    .split(" ")
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("");

export default function CourseCard({ course, variant = "explore", onView, onContinue }) {
  const inProgress = variant === "progress";

  return (
    <article className="card sb-course h-100">
      <div className="sb-course__media">
        <CourseArt course={course} />
        <span className="badge sb-badge sb-badge--level position-absolute top-0 start-0 m-3">
          <i className={`bi bi-signal me-1`} aria-hidden="true" />
          {course.level}
        </span>
        {inProgress ? (
          <span className="badge sb-badge sb-badge--progress position-absolute top-0 end-0 m-3">
            {course.progress}% complete
          </span>
        ) : null}
      </div>

      <div className="card-body d-flex flex-column">
        <h3 className="sb-course__title">{course.title}</h3>

        <p className="sb-course__instructor">
          <span className="sb-course__avatar" aria-hidden="true">
            {initials(course.instructor)}
          </span>
          {course.instructor}
        </p>

        <p className="sb-course__summary">{course.summary}</p>

        <ul className="sb-course__meta">
          <li>
            <i className="bi bi-clock" aria-hidden="true" />
            {course.durationHours} hours
          </li>
          <li>
            <i className="bi bi-collection-play" aria-hidden="true" />
            {course.lessons} lessons
          </li>
          <li>
            <i className="bi bi-star-fill" aria-hidden="true" />
            {course.rating.toFixed(1)}
          </li>
        </ul>

        {inProgress ? (
          <div className="sb-course__progress">
            <div className="d-flex justify-content-between sb-course__progressRow">
              <span>Your progress</span>
              <strong>{course.progress}%</strong>
            </div>
            <div
              className="progress sb-progress"
              role="progressbar"
              aria-label={`${course.title} progress`}
              aria-valuenow={course.progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="progress-bar" style={{ width: `${course.progress}%` }} />
            </div>
            <p className="sb-course__resumeNote">
              Resume at lesson {Math.max(1, Math.round((course.lessons * course.progress) / 100))}{" "}
              of {course.lessons}
            </p>
          </div>
        ) : null}

        <div className="sb-course__actions mt-auto">
          {inProgress ? (
            <>
              <button
                type="button"
                className="btn btn-primary sb-btn flex-grow-1"
                onClick={() => onContinue(course)}
              >
                <i className="bi bi-play-fill me-1" aria-hidden="true" />
                Continue learning
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary sb-btn sb-btn--icon"
                onClick={() => onView(course)}
                aria-label={`View details for ${course.title}`}
              >
                <i className="bi bi-info-circle" aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-outline-primary sb-btn flex-grow-1"
                onClick={() => onView(course)}
              >
                View course
                <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
              </button>
              {course.level === "Beginner" ? (
                <span className="badge sb-badge sb-badge--tint text-nowrap">
                  Free preview
                </span>
              ) : null}
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export { LEVEL_TINT };
