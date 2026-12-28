import { useEffect, useRef } from "react";

import CourseArt from "./CourseArt.jsx";
import { CATEGORIES } from "../data/courses.js";

const categoryName = (id) => CATEGORIES.find((item) => item.id === id)?.name ?? "Course";

export default function CourseModal({ course, onClose, onAction }) {
  const closeRef = useRef(null);
  const restoreRef = useRef(null);

  useEffect(() => {
    if (!course) return undefined;

    restoreRef.current = document.activeElement;
    document.body.classList.add("modal-open");

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    const focusTimer = setTimeout(() => closeRef.current?.focus(), 0);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("modal-open");
      clearTimeout(focusTimer);
      if (restoreRef.current && typeof restoreRef.current.focus === "function") {
        restoreRef.current.focus();
      }
    };
  }, [course, onClose]);

  if (!course) return null;

  const enrolled = course.enrolled && course.progress > 0;

  return (
    <>
      <div
        className="modal fade show d-block sb-modal"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-modal-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
          <div className="modal-content sb-modal__content">
            <div className="modal-header sb-modal__header">
              <div>
                <p className="sb-modal__eyebrow">
                  {categoryName(course.category)} · {course.level}
                </p>
                <h2 className="modal-title sb-modal__title" id="course-modal-title">
                  {course.title}
                </h2>
              </div>
              <button
                type="button"
                className="btn-close"
                aria-label="Close course details"
                ref={closeRef}
                onClick={onClose}
              />
            </div>

            <div className="modal-body sb-modal__body">
              <CourseArt course={course} compact />

              <ul className="sb-modal__meta">
                <li>
                  <i className="bi bi-person-video3" aria-hidden="true" />
                  {course.instructor}
                </li>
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
                  {course.rating.toFixed(1)} ({course.learners.toLocaleString()} learners)
                </li>
              </ul>

              <p className="sb-modal__summary">{course.summary}</p>

              <h3 className="sb-modal__subtitle">What you will be able to do</h3>
              <ul className="list-group list-group-flush sb-modal__outcomes">
                {course.outcomes.map((outcome) => (
                  <li className="list-group-item" key={outcome}>
                    <i className="bi bi-check-circle-fill me-2" aria-hidden="true" />
                    {outcome}
                  </li>
                ))}
              </ul>

              {enrolled ? (
                <div className="sb-modal__progress">
                  <div className="d-flex justify-content-between mb-2">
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
                </div>
              ) : null}
            </div>

            <div className="modal-footer sb-modal__footer">
              <button type="button" className="btn btn-outline-secondary sb-btn" onClick={onClose}>
                Close
              </button>
              <button
                type="button"
                className="btn btn-primary sb-btn"
                onClick={() => onAction(course)}
              >
                {enrolled ? "Resume course" : "Enrol for this cohort"}
                <i
                  className={`bi ${enrolled ? "bi-play-fill" : "bi-plus-lg"} ms-2`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>
  );
}
