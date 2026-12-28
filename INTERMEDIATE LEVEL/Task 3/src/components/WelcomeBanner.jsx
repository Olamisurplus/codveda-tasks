import { LEARNER, STATS, enrolledCourses, inProgress } from "../data/courses.js";

const streak = STATS.find((stat) => stat.id === "streak");

export default function WelcomeBanner({ onExplore, onContinue }) {
  return (
    <section className="sb-hero" aria-labelledby="welcome-title">
      <div className="container">
        <div className="sb-hero__card">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <p className="sb-hero__eyebrow">
                <i className="bi bi-stars me-2" aria-hidden="true" />
                Learning dashboard
              </p>

              <h1 className="sb-hero__title" id="welcome-title">
                Welcome back, {LEARNER.firstName || "Learner"}!{" "}
                <span className="sb-hero__emoji" role="img" aria-label="smiling face">
                  😊
                </span>
              </h1>

              <p className="sb-hero__text">
                You are two lessons away from finishing{" "}
                <strong>Design Systems that Scale</strong>. Keep the streak alive —
                twenty minutes today is enough.
              </p>

              <div className="sb-hero__actions">
                <button
                  type="button"
                  className="btn btn-light btn-lg sb-btn sb-btn--light"
                  onClick={onExplore}
                >
                  <i className="bi bi-compass me-2" aria-hidden="true" />
                  Explore courses
                </button>
                <button
                  type="button"
                  className="btn btn-outline-light btn-lg sb-btn"
                  onClick={onContinue}
                >
                  <i className="bi bi-play-circle me-2" aria-hidden="true" />
                  Continue learning
                </button>
              </div>

              <ul className="sb-hero__meta">
                <li>
                  <i className="bi bi-fire" aria-hidden="true" />
                  {streak.value}
                  {streak.suffix} streak
                </li>
                <li>
                  <i className="bi bi-collection-play" aria-hidden="true" />
                  {enrolledCourses.length} enrolled courses
                </li>
                <li>
                  <i className="bi bi-patch-check" aria-hidden="true" />
                  12 completed
                </li>
              </ul>
            </div>

            <div className="col-lg-5">
              <div className="sb-hero__panel">
                <div className="sb-hero__panelHead">
                  <span className="sb-hero__panelTitle">This week</span>
                  <span className="badge sb-badge sb-badge--soft">Demo data</span>
                </div>

                <div className="sb-hero__progressRow">
                  <span>Weekly goal</span>
                  <strong>4.2 / 6 hours</strong>
                </div>
                <div
                  className="progress sb-progress sb-progress--light"
                  role="progressbar"
                  aria-label="Weekly learning goal"
                  aria-valuenow={70}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div className="progress-bar" style={{ width: "70%" }} />
                </div>

                <div className="sb-hero__stats">
                  <div>
                    <span className="sb-hero__statValue">{inProgress.length}</span>
                    <span className="sb-hero__statLabel">courses in progress</span>
                  </div>
                  <div>
                    <span className="sb-hero__statValue">9</span>
                    <span className="sb-hero__statLabel">day streak</span>
                  </div>
                  <div>
                    <span className="sb-hero__statValue">2</span>
                    <span className="sb-hero__statLabel">certificates earned</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
