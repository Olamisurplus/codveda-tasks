import CourseCard from "./CourseCard.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { enrolledCourses, inProgress } from "../data/courses.js";

export default function MyLearning({ onView, onContinue }) {
  return (
    <section className="sb-section sb-section--soft" id="learning" aria-labelledby="learning-title">
      <div className="container">
        <SectionHeading
          id="learning-title"
          eyebrow="My learning"
          title="Continue where you stopped"
          text={`${inProgress.length} courses are open right now. Pick up the next lesson — your progress is saved at the end of each one.`}
          action={
            <span className="sb-heading__count">{inProgress.length} in progress</span>
          }
        />

        <div className="row g-4">
          {inProgress.map((course) => (
            <div className="col-md-6 col-xl-4" key={course.id}>
              <CourseCard course={course} variant="progress" onView={onView} onContinue={onContinue} />
            </div>
          ))}
        </div>

        <div className="card sb-enrolled mt-4">
          <div className="card-header sb-enrolled__head">
            <h3 className="sb-enrolled__title">
              <i className="bi bi-journal-bookmark me-2" aria-hidden="true" />
              All enrolled courses
            </h3>
            <span className="badge sb-badge sb-badge--soft">{enrolledCourses.length} active</span>
          </div>

          <ul className="list-group list-group-flush sb-enrolled__list">
            {enrolledCourses.map((course) => (
              <li
                className="list-group-item sb-enrolled__row"
                key={course.id}
              >
                <div className="sb-enrolled__main">
                  <span className={`sb-enrolled__dot sb-tint-${course.art}`} aria-hidden="true" />
                  <div>
                    <p className="sb-enrolled__name">{course.title}</p>
                    <p className="sb-enrolled__meta">
                      {course.instructor} · {course.lessons} lessons · {course.durationHours} hours
                    </p>
                  </div>
                </div>

                <div className="sb-enrolled__progress">
                  <div
                    className="progress sb-progress sb-progress--sm"
                    role="progressbar"
                    aria-label={`${course.title} progress`}
                    aria-valuenow={course.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div className="progress-bar" style={{ width: `${course.progress}%` }} />
                  </div>
                  <span className="sb-enrolled__percent">{course.progress}%</span>
                </div>

                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary sb-btn sb-enrolled__action"
                  onClick={() => onContinue(course)}
                >
                  Resume
                  <span className="visually-hidden"> {course.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
