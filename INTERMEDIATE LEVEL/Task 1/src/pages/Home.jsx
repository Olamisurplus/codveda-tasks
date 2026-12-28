import { Link } from "react-router-dom";

import SectionHeading from "../components/SectionHeading.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import CourseCard from "../components/CourseCard.jsx";
import { CheckIcon, StarIcon } from "../components/Icons.jsx";
import { categories, courses, stats } from "../data/courses.js";
import { useUser } from "../context/UserContext.jsx";

const REASONS = [
  {
    title: "Learn by building",
    text: "Every module ends with a real project, so your portfolio grows while you study.",
  },
  {
    title: "Mentors who reply",
    text: "Ask questions in the lesson thread and get an answer from a working professional.",
  },
  {
    title: "Learn at your pace",
    text: "Lifetime access, downloadable notes and offline-friendly lessons that fit around work.",
  },
];

export default function Home() {
  const { firstName } = useUser();

  return (
    <>
      {/* ============================== HERO ============================== */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">Online learning, built for real life</p>

            <h1 className="hero__title">
              Build Skills. <span className="hero__title-accent">Unlock Your Potential.</span>
            </h1>

            <p className="hero__text">
              {firstName}, SkillBridge helps you discover the skills that matter,
              learn from working professionals and grow your career — without
              quitting your job or your studies.
            </p>

            <div className="hero__actions">
              <Link to="/contact" className="btn btn--primary btn--lg">
                Get Started
              </Link>
              <a href="#courses" className="btn btn--ghost btn--lg">
                Explore Courses
              </a>
            </div>

            <div className="hero__proof">
              <ul className="hero__avatars" aria-hidden="true">
                <li>AK</li>
                <li>NJ</li>
                <li>TO</li>
                <li>+</li>
              </ul>
              <p>
                <strong>48,000+</strong> learners already building with SkillBridge
                <span className="hero__stars" aria-hidden="true">
                  <StarIcon size={14} />
                  <StarIcon size={14} />
                  <StarIcon size={14} />
                  <StarIcon size={14} />
                  <StarIcon size={14} />
                </span>
              </p>
            </div>
          </div>

          {/* Decorative learning-path preview */}
          <div className="hero__visual" aria-hidden="true">
            <div className="learn-card">
              <div className="learn-card__top">
                <span className="learn-card__badge">In progress</span>
                <span className="learn-card__time">Week 4 of 8</span>
              </div>

              <h2 className="learn-card__title">UI/UX Design Foundations</h2>

              <div className="learn-card__mentor">
                <span className="learn-card__avatar">AO</span>
                <div>
                  <p className="learn-card__mentor-name">Ada Obi</p>
                  <p className="learn-card__mentor-role">Senior Product Designer</p>
                </div>
              </div>

              <div className="learn-card__progress">
                <div className="learn-card__bar">
                  <span style={{ width: "64%" }} />
                </div>
                <p className="learn-card__caption">64% complete · 12 lessons left</p>
              </div>

              <ul className="learn-card__next">
                <li>
                  <span className="learn-card__dot learn-card__dot--done">
                    <CheckIcon size={12} />
                  </span>
                  Design research basics
                </li>
                <li>
                  <span className="learn-card__dot" />
                  Wireframes &amp; user flows
                </li>
              </ul>
            </div>

            <div className="float-chip float-chip--top">
              <StarIcon size={15} />
              Certificate included
            </div>

            <div className="float-chip float-chip--bottom">
              <span className="float-chip__value">+38%</span>
              salary growth reported
            </div>
          </div>
        </div>
      </section>

      {/* =========================== CATEGORIES =========================== */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Featured categories"
            title="Find the skill you actually need"
            text="Six focused learning tracks, each with a clear path from first lesson to job-ready project."
          />

          <ul className="categories">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </ul>
        </div>
      </section>

      {/* ============================ COURSES ============================= */}
      <section className="section section--tint" id="courses">
        <div className="container">
          <SectionHeading
            eyebrow="Popular courses"
            title="Courses learners keep finishing"
            text="Practical, project-based and taught by people who do the work every day."
          />

          <ul className="courses">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </ul>
        </div>
      </section>

      {/* =========================== WHY CHOOSE =========================== */}
      <section className="section">
        <div className="container why">
          <div className="why__copy">
            <SectionHeading
              eyebrow="Why SkillBridge"
              title="A bridge between where you are and where you're going"
              text="No subscriptions to nowhere, no 40-hour videos you never finish. Just structured paths, honest feedback and proof of what you can do."
              align="left"
            />

            <ul className="why__list">
              {REASONS.map((reason) => (
                <li key={reason.title}>
                  <span className="why__icon" aria-hidden="true">
                    <CheckIcon size={16} />
                  </span>
                  <div>
                    <h3 className="why__title">{reason.title}</h3>
                    <p className="why__text">{reason.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="why__stats" aria-label="SkillBridge by the numbers">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <p className="stat-card__value">{stat.value}</p>
                <p className="stat-card__label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== CTA =============================== */}
      <section className="section">
        <div className="container">
          <div className="cta">
            <div>
              <h2 className="cta__title">Your next skill is one decision away.</h2>
              <p className="cta__text">
                Create a free account, save the courses you like and start your
                first lesson today.
              </p>
            </div>

            <div className="cta__actions">
              <Link to="/contact" className="btn btn--light btn--lg">
                Get Started
              </Link>
              <Link to="/about" className="btn btn--outline-light btn--lg">
                Learn about us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
