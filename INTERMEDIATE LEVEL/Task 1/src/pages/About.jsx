import { Link } from "react-router-dom";

import SectionHead from "../components/SectionHead.jsx";
import { ArrowRightIcon, CheckIcon, StarIcon } from "../components/Icons.jsx";
import { audiences, benefits, courses, stats } from "../data/catalog.js";
import { useLearner } from "../context/LearnerContext.jsx";

const PILLARS = [
  {
    label: "Our mission",
    title: "Make career-changing skills learnable in the gaps of a working week.",
    text: "We design every course around the hours people actually have — four to six a week, in short sessions with a deadline attached — so finishing is the default rather than the exception.",
  },
  {
    label: "Our vision",
    title: "A hiring market that reads what you can do, not where you went to school.",
    text: "SkillBridge exists to make proof portable. Our learners leave with projects, case studies and references that travel — across borders, industries and career breaks.",
  },
];

export default function About() {
  const { firstName, savedCourses, savedCount, toggleSaved } = useLearner();
  const saved = courses.filter((course) => savedCourses.includes(course.id));

  return (
    <>
      {/* ------------------------------------------------------ page head */}
      <section className="pagehead">
        <div className="shell pagehead__inner">
          <p className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            About SkillBridge
          </p>
          <h1 className="pagehead__title">
            We build bridges between{" "}
            <em className="pagehead__title-em">curiosity and careers.</em>
          </h1>
          <p className="pagehead__lede">
            SkillBridge is a learning platform for adults who want a different
            job, not another hobby. Short, practitioner-led courses, small
            cohorts and a syllabus that ends in something you can show.
          </p>
        </div>
      </section>

      {/* --------------------------------------------- mission and vision */}
      <section className="section">
        <div className="shell pillars">
          {PILLARS.map((pillar) => (
            <article className="pillar" key={pillar.label}>
              <p className="pillar__label">{pillar.label}</p>
              <h2 className="pillar__title">{pillar.title}</h2>
              <p className="pillar__text">{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------- why we exist */}
      <section className="section section--tint">
        <div className="shell why">
          <div className="why__aside">
            <SectionHead
              number="01"
              eyebrow="Why we exist"
              title="Talent is everywhere. Access is not."
              text="SkillBridge started in 2021 as a study group of six people in Lagos teaching each other after work. The format has not really changed — only the size."
            />
          </div>

          <div className="why__body">
            <div className="prose">
              <p>
                Most online learning is built for completion metrics, not for
                careers. You buy a course, watch forty percent of it, and keep
                the certificate as a souvenir. Nobody notices when you stop.
              </p>
              <p>
                We rebuilt the format around accountability. Cohorts are capped
                at twenty-four, mentors are practitioners who still ship, and
                every sprint ends with a project someone else critiques. If you
                go quiet, a person asks why.
              </p>
            </div>

            <ul className="benefits">
              {benefits.map((benefit) => (
                <li className="benefits__item" key={benefit}>
                  <span className="benefits__tick" aria-hidden="true">
                    <CheckIcon size={14} />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- audience */}
      <section className="section">
        <div className="shell">
          <SectionHead
            number="02"
            eyebrow="Who it is for"
            title="Three kinds of learners, one format."
          />

          <div className="audience">
            {audiences.map((item) => (
              <article className="audience__card" key={item.title}>
                <h3 className="audience__title">{item.title}</h3>
                <p className="audience__text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------- shared state demonstration */}
      <section className="section section--tint">
        <div className="shell shelf">
          <div className="shelf__intro">
            <SectionHead
              number="03"
              eyebrow="Your shelf"
              title={savedCount ? `You've saved ${savedCount} course${savedCount === 1 ? "" : "s"}, ${firstName}.` : `Nothing saved yet, ${firstName}.`}
              text="Saving a course on the home page is shared state: it lives in React Context, so this shelf and the counter in the navigation update instantly — no reload, and it survives a refresh."
            />
            <Link className="link-arrow" to="/">
              Browse the catalogue
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="shelf__items">
            {savedCount === 0 ? (
              <p className="shelf__empty">
                Save a course from the home page and it appears here.
              </p>
            ) : (
              saved.map((course) => (
                <div className="shelf__row" key={course.id}>
                  <div>
                    <p className="shelf__cat">{course.category}</p>
                    <p className="shelf__title">{course.title}</p>
                  </div>
                  <div className="shelf__side">
                    <span className="shelf__price">${course.price}</span>
                    <button
                      type="button"
                      className="save save--quiet"
                      onClick={() => toggleSaved(course.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- stats */}
      <section className="section section--tight">
        <div className="shell">
          <div className="statline">
            {stats.map((stat) => (
              <div className="statline__item" key={stat.label}>
                <p className="statline__value">{stat.value}</p>
                <p className="statline__label">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="about-cta">
            <div>
              <p className="about-cta__kicker">
                <StarIcon size={13} /> Rated 4.9/5 by 9,400 learners
              </p>
              <h2 className="about-cta__title">Come and build one thing with us.</h2>
            </div>
            <div className="about-cta__actions">
              <Link className="btn btn--primary" to="/contact">
                Start a conversation
                <ArrowRightIcon size={17} />
              </Link>
              <Link className="btn btn--ghost" to="/">
                See the courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
