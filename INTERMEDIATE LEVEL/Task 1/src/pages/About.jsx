import { Link } from "react-router-dom";

import Heading from "../components/Heading.jsx";
import { Arrow, Star, Tick } from "../components/Icons.jsx";
import { benefits, courses, metrics, whyWeExist } from "../data/catalog.js";
import { useSession } from "../context/SessionContext.jsx";

export default function About() {
  const { firstName, saved, savedCount, toggleSaved } = useSession();
  const savedCourses = courses.filter((course) => saved.includes(course.id));

  return (
    <>
      {/* ==================================================== intro */}
      <section className="pageIntro">
        <div className="shell pageIntro__inner">
          <p className="tag">About SkillBridge</p>
          <h1 className="pageIntro__title">
            We build bridges between{" "}
            <span className="pageIntro__accent">curiosity and careers.</span>
          </h1>
          <p className="pageIntro__text">
            SkillBridge is an online learning platform for adults who want a
            different job, not another hobby. Small cohorts, working mentors, and a
            syllabus that ends in something you can show someone.
          </p>
        </div>
      </section>

      {/* ============================================ mission / vision */}
      <section className="band">
        <div className="shell duo">
          <article className="duo__card duo__card--navy">
            <p className="duo__label">Our mission</p>
            <h2 className="duo__title">
              Make career-changing skills learnable inside a working week.
            </h2>
            <p className="duo__text">
              We design every course around the hours people actually have: four to
              six a week, in focused sessions, with a deadline attached — so
              finishing is the default, not the exception.
            </p>
          </article>

          <article className="duo__card duo__card--lavender">
            <p className="duo__label">Our vision</p>
            <h2 className="duo__title">
              A hiring market that reads what you can do, not where you studied.
            </h2>
            <p className="duo__text">
              SkillBridge exists so proof travels: projects, critiques and
              references that work across borders, industries and career breaks.
            </p>
          </article>
        </div>
      </section>

      {/* =============================================== why we exist */}
      <section className="band band--paper">
        <div className="shell split">
          <div className="split__aside">
            <Heading
              eyebrow="Why we exist"
              title="Talent is everywhere. Access is not."
              text="SkillBridge began in 2021 as six colleagues teaching each other after work in Lagos. The site is bigger now; the format is the same."
            />
            <p className="split__note">
              <Star size={14} />
              9,400 reviews · 4.9 average
            </p>
          </div>

          <ol className="rows">
            {whyWeExist.map((item, index) => (
              <li className="rows__item" key={item.title}>
                <span className="rows__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="rows__title">{item.title}</h3>
                  <p className="rows__text">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================================================== benefits */}
      <section className="band band--lavender">
        <div className="shell">
          <Heading
            eyebrow="Benefits"
            title="Included with every course"
            text="Not an upsell layer. These come with the enrolment."
          />

          <ul className="ticks">
            {benefits.map((benefit) => (
              <li className="ticks__item" key={benefit}>
                <span className="ticks__icon" aria-hidden="true">
                  <Tick size={14} />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================== Context API shared state demo */}
      <section className="band">
        <div className="shell shelf">
          <div className="shelf__aside">
            <Heading
              eyebrow="Shared state"
              title={
                savedCount === 0
                  ? `Your saved list is empty, ${firstName}`
                  : `${firstName}, ${savedCount} course${savedCount === 1 ? "" : "s"} saved`
              }
              text="Bookmarks live in React Context, so this list and the counter in the navigation are the same data. Save on the home page and it appears here instantly — no reload, and it survives a refresh."
            />
            <Link className="link" to="/">
              Browse and save a course
              <Arrow size={16} />
            </Link>
          </div>

          <div className="shelf__box">
            {savedCount === 0 ? (
              <p className="shelf__empty">
                Nothing saved yet — use <strong>Save</strong> on any course card.
              </p>
            ) : (
              <ul>
                {savedCourses.map((course) => (
                  <li className="shelf__row" key={course.id}>
                    <div>
                      <p className="shelf__track">{course.track}</p>
                      <p className="shelf__name">{course.title}</p>
                    </div>
                    <div className="shelf__side">
                      <span className="shelf__price">${course.price}</span>
                      <button
                        type="button"
                        className="bookmark bookmark--plain"
                        onClick={() => toggleSaved(course.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================== metrics */}
      <section className="band band--tight">
        <div className="shell">
          <dl className="metrics__grid metrics__grid--flat">
            {metrics.map((metric) => (
              <div className="metrics__item" key={metric.label}>
                <dd className="metrics__value">{metric.value}</dd>
                <dt className="metrics__label">{metric.label}</dt>
              </div>
            ))}
          </dl>

          <div className="closer">
            <div>
              <h2 className="closer__title">Come and finish one thing with us.</h2>
              <p className="closer__text">
                The free skills check takes two minutes and ends with a
                recommendation you can act on this week.
              </p>
            </div>
            <div className="closer__actions">
              <Link className="btn btn--primary" to="/contact">
                Start a conversation
                <Arrow size={17} />
              </Link>
              <Link className="btn btn--outline" to="/">
                See the courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
