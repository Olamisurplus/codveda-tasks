import { useMemo } from "react";

import CourseCard from "./CourseCard.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { CATEGORIES, LEVELS } from "../data/courses.js";

export default function ExploreCourses({
  courses,
  query,
  onQuery,
  category,
  onCategory,
  level,
  onLevel,
  onView,
  onClear,
  total,
}) {
  const categoryCounts = useMemo(() => {
    const counts = { all: total };
    CATEGORIES.forEach((item) => {
      counts[item.id] = courses.filter((course) => course.category === item.id).length;
    });
    return counts;
  }, [courses, total]);

  const filtered = Boolean(query.trim() || category !== "all" || level !== "all");

  return (
    <section className="sb-section" id="explore" aria-labelledby="explore-title">
      <div className="container">
        <SectionHeading
          id="explore-title"
          eyebrow="Course catalogue"
          title="Explore courses"
          text="Search the catalogue, filter by category and level, then open a course to see what you will build."
          action={
            <span className="sb-heading__count" aria-live="polite">
              {courses.length} of {total} courses
            </span>
          }
        />

        <div className="card sb-filters">
          <div className="card-body">
            <div className="row g-3 align-items-end">
              <div className="col-lg-6">
                <label className="form-label sb-label" htmlFor="course-search">
                  Search courses
                </label>
                <div className="input-group sb-inputGroup">
                  <span className="input-group-text" aria-hidden="true">
                    <i className="bi bi-search" />
                  </span>
                  <input
                    id="course-search"
                    type="search"
                    className="form-control sb-input"
                    placeholder="Try “react”, “design” or “python”"
                    value={query}
                    onChange={(event) => onQuery(event.target.value)}
                    autoComplete="off"
                    aria-describedby="course-search-help"
                  />
                  {query ? (
                    <button
                      className="btn btn-outline-secondary sb-btn"
                      type="button"
                      onClick={() => onQuery("")}
                      aria-label="Clear search"
                    >
                      <i className="bi bi-x-lg" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
                <p className="sb-help" id="course-search-help">
                  Searches course titles, instructors and summaries.
                </p>
              </div>

              <div className="col-sm-6 col-lg-3">
                <label className="form-label sb-label" htmlFor="level-filter">
                  Level
                </label>
                <select
                  id="level-filter"
                  className="form-select sb-input"
                  value={level}
                  onChange={(event) => onLevel(event.target.value)}
                >
                  <option value="all">All levels</option>
                  {LEVELS.map((item) => (
                    <option value={item} key={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-sm-6 col-lg-3">
                <button
                  type="button"
                  className="btn btn-outline-secondary sb-btn w-100"
                  onClick={onClear}
                  disabled={!filtered}
                >
                  <i className="bi bi-arrow-counterclockwise me-2" aria-hidden="true" />
                  Reset filters
                </button>
              </div>
            </div>

            <div className="sb-chipRow" role="group" aria-label="Filter by category">
              <button
                type="button"
                className={`btn btn-sm sb-chip${category === "all" ? " active" : ""}`}
                onClick={() => onCategory("all")}
                aria-pressed={category === "all"}
              >
                All categories
                <span className="sb-chip__count">{categoryCounts.all}</span>
              </button>

              {CATEGORIES.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`btn btn-sm sb-chip${category === item.id ? " active" : ""}`}
                  onClick={() => onCategory(item.id)}
                  aria-pressed={category === item.id}
                >
                  <i className={`bi ${item.icon} me-1`} aria-hidden="true" />
                  {item.name}
                  <span className="sb-chip__count">{categoryCounts[item.id]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {courses.length > 0 ? (
          <div className="row g-4">
            {courses.map((course) => (
              <div className="col-md-6 col-xl-4" key={course.id}>
                <CourseCard course={course} onView={onView} />
              </div>
            ))}
          </div>
        ) : (
          <div className="alert sb-alert" role="status">
            <i className="bi bi-search me-2" aria-hidden="true" />
            <div>
              <p className="fw-semibold mb-1">No courses match those filters yet.</p>
              <p className="mb-2">
                Try a shorter search term, or browse a different category.
              </p>
              <button type="button" className="btn btn-sm btn-primary sb-btn" onClick={onClear}>
                Clear search and filters
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
