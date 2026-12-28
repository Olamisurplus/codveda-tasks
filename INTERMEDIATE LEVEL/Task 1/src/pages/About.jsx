import { Link } from "react-router-dom";

import SectionIntro from "../components/SectionIntro.jsx";
import { ArrowRightIcon, CheckIcon, StarIcon } from "../components/Icons.jsx";
import { benefits, courses, stats } from "../data/content.js";
import { usePlatform } from "../context/PlatformContext.jsx";

const PILLARS = [
  {
    tone: "navy",
    label: "Mission",
    title: "Make career-changing skills learnable inside a working week.",
    text: "We design every course around the hours learners actually have: four to six a week, in focused sessions, with a deadline attached. Finishing becomes the default rather than the exception.",
  },
  {
    tone: "lavender",
    label: "Vision",
    title: "A hiring market that reads what you can do, not where you studied.",
    text: "SkillBridge exists so that proof travels. Learners leave with projects, critiques and references — evidence that works across borders, industries and career breaks.",
  },
];

const EXIST = [
  {
    title: "Because access is uneven",
    text: "Talent is distributed evenly; opportunity is not. The best design and engineering teaching has always existed — it has just never been affordable or close by.",
  },
  {
    title: "Because completion is broken",
    text: "Most platforms optimise for enrolments, not outcomes. Nobody notices when you stop. We built around small cohorts and visible progress instead.",
  },
  {
    title: "Because evidence beats certificates",
    text: "Hiring managers do not want another PDF. They want to see the thing you made, and hear you explain why you made it that way.",
  },
];

export default function About() {
  const { firstName, saved, savedCount, toggleSaved } = usePlatform();
  const savedCourses = courses.filter((course) => saved.includes(course.id));

  return (
    <>
      {/* ================================================== page head */}
      <section className="page-head">
        <div className="wrap page-head__inner">
          <p className="pill">About SkillBridge</p>
          <h1 className="page-head__title">
            We build bridges between <span className="accent">curiosity and careers.</span>
          </h1>
          <p className="page-head__text">
            SkillBridge started in 2021 as six colleagues teaching each other
            after work in Lagos. The website is bigger, the format is the same:
            small groups, working mentors, and something finished every two weeks.
          </p>

          <dl className="page-head__facts">
            <div>
              <dt>Founded</dt>
              <dd>2021 · Lagos</dd>
            </div>
            <div>
              <dt>Learners</dt>
              <dd>62,000+</dd>
            </div>
            <div>
              <dt>Mentors</dt>
              <dd>145 practitioners</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ======================================== mission and vision */}
      <section className="section">
        <div className="wrap pillars">
          {PILLARS.map((pillar) => (
            <article className={`pillar pillar--${pillar.tone}`} key={pillar.label}>
              <p className="pillar__label">{pillar.label}</p>
              <h2 className="pillar__title">{pillar.title}</h2>
              <p className="pillar__text">{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============================================ why we exist */}
      <section className="section section--paper">
        <div className="wrap exist">
          <div className="exist__intro">
            <SectionIntro
              label="Why we exist"
              title="Three problems we got tired of."
              text="Every design decision in this product we tested against the question: does this help someone finish and get hired?"
            />
            <div className="exist__note">
              <StarIcon size={14} />
              <span>9,400 reviews · 4.9 average</span>
            </div>
          </div>

          <ol className="exist__list">
            {EXIST.map((item, index) => (
              <li className="exist__item" key={item.title}>
                <span className="exist__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="exist__title">{item.title}</h3>
                  <p className="exist__text">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================================== benefits */}
      <section className="section section--lavender">
        <div className="wrap">
          <SectionIntro
            label="Benefits"
            title="What every learner gets, on every track"
            text="No add-ons, no upsell layer. These are included in the price of a course."
          />

          <div className="benefits">
            {benefits.map((benefit) => (
              <article className="benefit" key={benefit.title}>
                <span className="benefit__tick" aria-hidden="true">
                  <CheckIcon size={15} />
                </span>
                <h3 className="benefit__title">{benefit.title}</h3>
                <p className="benefit__text">{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================ shared state demonstration */}
      <section className="section">
        <div className="wrap shelf">
          <div className="shelf__intro">
            <SectionIntro
              label="Shared state"
              title={
                savedCount === 0
                  ? `Your shelf is empty, ${firstName}`
                  : `${firstName}, you have saved ${savedCount} course${savedCount === 1 ? "" : "s"}`
              }
              text="Bookmarks live in React Context, so the counter in the navigation bar and this list are the same data. Save something on the home page and it appears here — no reload, and it survives a refresh."
            />
            <Link className="text-link" to="/">
              Back to the catalogue
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="shelf__panel">
            {savedCount === 0 ? (
              <div className="shelf__empty">
                <p>
                  Nothing saved yet. Tap <strong>Save</strong> on any course card
                  and it lands here.
                </p>
              </div>
            ) : (
              <ul className="shelf__list">
                {savedCourses.map((course) => (
                  <li className="shelf__item" key={course.id}>
                    <div>
                      <p className="shelf__cat">{course.category}</p>
                      <p className="shelf__name">{course.title}</p>
                    </div>
                    <div className="shelf__actions">
                      <span className="shelf__price">${course.price}</span>
                      <button
                        type="button"
                        className="save save--plain"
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

      {/* ==================================================== stats */}
      <section className="section section--tight">
        <div className="wrap">
          <div className="stats stats--band">
            {stats.map((stat) => (
              <div className="stats__item" key={stat.label}>
                <p className="stats__value">{stat.value}</p>
                <p className="stats__label">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="closer">
            <div>
              <h2 className="closer__title">Come and finish one thing with us.</h2>
              <p className="closer__text">
                A free skills check takes two minutes and ends with a
                recommendation you can act on this week.
              </p>
            </div>
            <div className="closer__actions">
              <Link className="button button--primary" to="/contact">
                Start a conversation
                <ArrowRightIcon size={17} />
              </Link>
              <Link className="button button--outline-dark" to="/">
                See the courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
