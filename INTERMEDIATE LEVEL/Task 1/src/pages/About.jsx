import { Link } from "react-router-dom";

import SectionHeading from "../components/SectionHeading.jsx";
import { BookmarkIcon, CheckIcon } from "../components/Icons.jsx";
import { useUser } from "../context/UserContext.jsx";

const BENEFITS = [
  "Project-based lessons that end with something you can show",
  "Mentor feedback inside every module, not just a comments section",
  "Lifetime access — revisit a lesson whenever you need it",
  "Certificates that link to the work you actually built",
];

const AUDIENCES = [
  {
    title: "Career switchers",
    text: "Structured paths that take you from curious to employable, without a second degree.",
  },
  {
    title: "Students",
    text: "Affordable, focused courses that fit around lectures and exams.",
  },
  {
    title: "Working professionals",
    text: "Short, high-signal modules you can finish in a lunch break or a commute.",
  },
];

export default function About() {
  const { firstName, savedCount } = useUser();

  return (
    <>
      {/* ============================= INTRO ============================== */}
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">About SkillBridge</p>
          <h1 className="page-title">
            We build bridges between <span className="hero__title-accent">curiosity and careers</span>
          </h1>
          <p className="page-lede">
            SkillBridge is an online learning platform for people who want real
            skills, not just another certificate. We work with practitioners to
            turn the way they actually do the job into courses you can follow.
          </p>
        </div>
      </section>

      {/* ========================== MISSION / VISION ====================== */}
      <section className="section section--tint">
        <div className="container mission">
          <article className="mission__card">
            <p className="mission__label">Our mission</p>
            <h2 className="mission__title">Make quality skills training accessible</h2>
            <p className="mission__text">
              Give anyone with a phone and an internet connection access to the
              same practical training that used to be reserved for people with the
              right network, the right city or the right budget.
            </p>
          </article>

          <article className="mission__card">
            <p className="mission__label">Our vision</p>
            <h2 className="mission__title">A world where skills speak louder</h2>
            <p className="mission__text">
              A hiring landscape where what you can build matters more than where
              you studied — and where learning never has to stop because life got
              busy.
            </p>
          </article>
        </div>
      </section>

      {/* ============================ WHY WE EXIST ======================== */}
      <section className="section">
        <div className="container why__copy why__copy--wide">
          <SectionHeading
            eyebrow="Why we exist"
            title="Because most online courses are built to be bought, not finished"
            text="We started SkillBridge after watching talented people collect subscriptions they never opened. The problem was never motivation — it was structure. So we build short, sequenced paths with a mentor on the other end."
            align="left"
          />

          <ul className="benefits">
            {BENEFITS.map((benefit) => (
              <li key={benefit}>
                <span className="benefits__icon" aria-hidden="true">
                  <CheckIcon size={15} />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================ WHO IT'S FOR ======================== */}
      <section className="section section--tint">
        <div className="container">
          <SectionHeading
            eyebrow="Who it's for"
            title="Built for people with a lot going on"
            text="Different starting points, same goal: to be able to do something new by the end of the course."
          />

          <ul className="audience">
            {AUDIENCES.map((audience) => (
              <li className="audience__card" key={audience.title}>
                <h3 className="audience__title">{audience.title}</h3>
                <p className="audience__text">{audience.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ======================= SHARED STATE DEMO ======================== */}
      <section className="section">
        <div className="container">
          <div className="saved-card">
            <span className="saved-card__icon" aria-hidden="true">
              <BookmarkIcon size={22} filled={savedCount > 0} />
            </span>

            <div>
              <h2 className="saved-card__title">
                {savedCount > 0
                  ? `${firstName}, you've saved ${savedCount} course${savedCount === 1 ? "" : "s"}`
                  : `${firstName}, your saved courses will appear here`}
              </h2>
              <p className="saved-card__text">
                This count lives in <strong>React Context</strong>. Save a course
                on the Home page, then come back here — or check the badge in the
                navigation bar. Nothing reloads, and a refresh keeps your list.
              </p>
            </div>

            <Link to="/" className="btn btn--primary">
              Browse courses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
