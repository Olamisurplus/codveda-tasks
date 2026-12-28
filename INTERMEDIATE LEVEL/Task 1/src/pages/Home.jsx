import { Link } from "react-router-dom";

import CourseCard from "../components/CourseCard.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { ArrowRightIcon, CheckIcon, QuoteIcon, StarIcon } from "../components/Icons.jsx";
import { categories, courses, pathSteps, reasons, stats, testimonials } from "../data/catalog.js";
import { useLearner } from "../context/LearnerContext.jsx";

export default function Home() {
  const { firstName, savedCount } = useLearner();

  return (
    <>
      {/* ---------------------------------------------------------- hero */}
      <section className="hero">
        <div className="shell hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">
              <span className="eyebrow__rule" aria-hidden="true" />
              Career-first learning
            </p>

            <h1 className="hero__title">
              Build Skills.{" "}
              <em className="hero__title-em">Unlock Your Potential.</em>
            </h1>

            <p className="hero__lede">
              {firstName}, SkillBridge turns ambition into a plan: short,
              mentor-led courses in design, code, data and product — built around
              the job you actually want, not a syllabus for its own sake.
            </p>

            <div className="hero__actions">
              <Link className="btn btn--primary" to="/contact">
                Get Started
                <ArrowRightIcon size={17} />
              </Link>
              <a className="btn btn--ghost" href="#courses">
                Explore Courses
              </a>
            </div>

            <dl className="hero__proof">
              <div className="hero__proof-item">
                <dt>Learner rating</dt>
                <dd>
                  <span className="hero__stars" aria-hidden="true">
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                  </span>
                  4.9 from 9,400 reviews
                </dd>
              </div>
              <div className="hero__proof-item">
                <dt>Your bookmarks</dt>
                <dd>
                  {savedCount === 0
                    ? "None yet — save a course below"
                    : `${savedCount} course${savedCount === 1 ? "" : "s"} saved`}
                </dd>
              </div>
            </dl>
          </div>

          {/* Decorative learning path */}
          <aside className="path-card" aria-label="How SkillBridge works">
            <div className="path-card__head">
              <p className="path-card__label">The SkillBridge route</p>
              <span className="path-card__chip">4 stages</span>
            </div>

            <ol className="path">
              {pathSteps.map((item, index) => (
                <li className="path__item" key={item.step}>
                  <div className="path__rail" aria-hidden="true">
                    <span className={`path__dot${index === 1 ? " path__dot--now" : ""}`} />
                  </div>
                  <div className="path__content">
                    <p className="path__step">
                      {item.step}
                      {index === 1 ? <span className="path__now">you are here</span> : null}
                    </p>
                    <h2 className="path__title">{item.title}</h2>
                    <p className="path__text">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="path-card__foot">
              Average time to first portfolio project: <strong>19 days</strong>
            </p>
          </aside>
        </div>
      </section>

      {/* --------------------------------------------------------- stats */}
      <section className="band" aria-label="SkillBridge by the numbers">
        <dl className="shell band__grid">
          {stats.map((stat) => (
            <div className="band__item" key={stat.label}>
              <dt className="band__label">{stat.label}</dt>
              <dd className="band__value">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------------------------------------------------- categories */}
      <section className="section" id="categories">
        <div className="shell">
          <SectionHead
            number="01"
            eyebrow="Featured categories"
            title="Six tracks. One direction: forward."
            text="Pick the discipline that fits the role you want. Each track starts with a two-week foundation sprint, so you find out fast whether it is for you."
          />

          <div className="tracks">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- courses */}
      <section className="section section--tint" id="courses">
        <div className="shell">
          <div className="section__head-row">
            <SectionHead
              number="02"
              eyebrow="Popular courses"
              title="Courses learners actually finish"
              text="Practitioner-led, project-based, and short enough to fit around a full week."
            />
            <Link className="link-arrow" to="/about">
              How we build courses
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="courses">
            {courses.map((course, index) => (
              <CourseCard key={course.id} course={course} wide={index === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- why */}
      <section className="section" id="why">
        <div className="shell why">
          <div className="why__aside">
            <SectionHead
              number="03"
              eyebrow="Why SkillBridge"
              title="Built for people with a job and a deadline."
              text="Most platforms sell access. We sell momentum: a small cohort, a working mentor and a project due in fourteen days."
            />
            <Link className="btn btn--primary" to="/contact">
              Talk to an advisor
              <ArrowRightIcon size={17} />
            </Link>
          </div>

          <ol className="why__list">
            {reasons.map((reason, index) => (
              <li className="reason" key={reason.title}>
                <span className="reason__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="reason__title">{reason.title}</h3>
                  <p className="reason__text">{reason.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* --------------------------------------------------- testimonial */}
      <section className="section section--tight">
        <div className="shell">
          <div className="quotes">
            {testimonials.map((item) => (
              <figure className="quote" key={item.name}>
                <QuoteIcon size={26} />
                <blockquote className="quote__text">{item.quote}</blockquote>
                <figcaption className="quote__by">
                  <span className="quote__name">{item.name}</span>
                  <span className="quote__role">{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- CTA */}
      <section className="section section--tight">
        <div className="shell">
          <div className="cta">
            <div className="cta__copy">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__rule" aria-hidden="true" />
                Next cohort: 12 January
              </p>
              <h2 className="cta__title">
                Your next role starts with a skill you do not have yet.
              </h2>
              <p className="cta__text">
                Tell us where you want to be in a year. We will map the shortest
                credible route, course by course.
              </p>

              <ul className="cta__list">
                <li>
                  <CheckIcon size={16} />
                  Free skills check
                </li>
                <li>
                  <CheckIcon size={16} />
                  No card required
                </li>
                <li>
                  <CheckIcon size={16} />
                  Reply in two working days
                </li>
              </ul>
            </div>

            <div className="cta__actions">
              <Link className="btn btn--light" to="/contact">
                Get Started
                <ArrowRightIcon size={17} />
              </Link>
              <Link className="btn btn--outline-light" to="/about">
                Why SkillBridge
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
