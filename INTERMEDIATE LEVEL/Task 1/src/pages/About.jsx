import { useEffect, useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Users,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";
import { useUser } from "../context/UserContext.jsx";

const AUDIENCES = [
  {
    icon: <GraduationCap size={22} />,
    title: "Students",
    text: "Balance coursework, revision and a side project without losing track of what is due next.",
  },
  {
    icon: <Briefcase size={22} />,
    title: "Freelancers",
    text: "Keep five client projects in view at once, with deadlines and hours in one honest timeline.",
  },
  {
    icon: <Users size={22} />,
    title: "Small teams",
    text: "Share a workspace that shows who owns what — without another status meeting.",
  },
];

const BENEFITS = [
  "Plan a realistic week in about five minutes",
  "Reminders that land before the deadline, not after",
  "Progress you can see, not just feel",
  "One workspace for study, work and personal goals",
];

export default function About() {
  const { name, setName, firstName } = useUser();
  const [draft, setDraft] = useState(name);
  const [saved, setSaved] = useState(false);

  /* Keep the local input in sync if the shared name changes elsewhere */
  useEffect(() => {
    setDraft(name);
  }, [name]);

  /* Hide the confirmation after a moment */
  useEffect(() => {
    if (!saved) return undefined;
    const timer = window.setTimeout(() => setSaved(false), 2400);
    return () => window.clearTimeout(timer);
  }, [saved]);

  function handleSave(event) {
    event.preventDefault();

    const trimmed = draft.trim();
    if (!trimmed) return;

    setName(trimmed); // updates Context → navbar + Home update instantly
    setSaved(true);
  }

  return (
    <>
      <section className="section section--top">
        <div className="container about-intro">
          <p className="eyebrow">About TaskFlow</p>
          <h1 className="page-title">
            Productivity should feel <span className="text-gradient">simple</span>
          </h1>
          <p className="page-lede">
            TaskFlow started from a simple observation: most productivity tools are
            built for teams with a project manager, not for the student balancing
            coursework and a side hustle, or the freelancer juggling five clients.
          </p>
        </div>
      </section>

      {/* ============================ MISSION ============================= */}
      <section className="section section--alt">
        <div className="container mission">
          <div>
            <h2 className="section__title section__title--left">Our mission</h2>
            <p className="body-text">
              To make productivity simple and accessible. A workspace that takes a
              minute to understand, stays out of your way while you do the actual
              work, and never makes you feel behind.
            </p>
            <p className="body-text">
              We believe a good plan should feel calm. That is why TaskFlow shows
              you today, protects your focus time and keeps the rest of the backlog
              quietly out of sight.
            </p>

            <ul className="benefits">
              {BENEFITS.map((benefit) => (
                <li key={benefit}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <aside className="mission__card" aria-label="TaskFlow in numbers">
            <p className="mission__label">Since launch</p>
            <p className="mission__value text-gradient">1.4M</p>
            <p className="mission__caption">tasks completed by real people</p>

            <dl className="mission__list">
              <div>
                <dt>Founded</dt>
                <dd>2024</dd>
              </div>
              <div>
                <dt>Users</dt>
                <dd>12,000+</dd>
              </div>
              <div>
                <dt>Average rating</dt>
                <dd>4.9 / 5</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* =========================== WHO IT'S FOR ========================= */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Who it's for"
            title="Built for people who do the work"
            text="Students, freelancers and small teams all use the same calm workspace — just with different plans."
          />

          <ul className="features features--three">
            {AUDIENCES.map((audience) => (
              <li className="feature" key={audience.title}>
                <span className="feature__icon" aria-hidden="true">
                  {audience.icon}
                </span>
                <h3 className="feature__title">{audience.title}</h3>
                <p className="feature__text">{audience.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===================== SHARED STATE DEMO ========================== */}
      <section className="section section--alt">
        <div className="container">
          <div className="personalise">
            <div>
              <p className="eyebrow">Shared state demo</p>
              <h2 className="section__title section__title--left">
                Personalise your workspace
              </h2>
              <p className="body-text">
                This name is stored in <strong>React Context</strong>. Change it
                here, then navigate to Home or Contact — the greeting and the
                navbar update everywhere without a page reload.
              </p>
            </div>

            <form className="personalise__form" onSubmit={handleSave}>
              <label className="field-label" htmlFor="display-name">
                Display name
              </label>
              <div className="personalise__row">
                <input
                  id="display-name"
                  className="input"
                  type="text"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="e.g. Ada Obi"
                  maxLength={40}
                />
                <button type="submit" className="btn btn--primary">
                  Save name
                </button>
              </div>

              <p className="personalise__current">
                Currently saved: <strong>{name}</strong> (shown as “{firstName}”)
              </p>

              <p
                className="personalise__status"
                role="status"
                aria-live="polite"
              >
                {saved ? "Saved — check the navbar above." : ""}
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
