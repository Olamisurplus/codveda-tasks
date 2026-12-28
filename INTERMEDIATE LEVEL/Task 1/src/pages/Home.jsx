import { Link } from "react-router-dom";

import CourseCard from "../components/CourseCard.jsx";
import CategoryTile from "../components/CategoryTile.jsx";
import SectionIntro from "../components/SectionIntro.jsx";
import {
  ArrowRightIcon,
  CheckIcon,
  ICONS,
  QuoteIcon,
  StarIcon,
} from "../components/Icons.jsx";
import { categories, courses, partners, reasons, stats, testimonials } from "../data/content.js";
import { usePlatform } from "../context/PlatformContext.jsx";

export default function Home() {
  const { firstName, savedCount } = usePlatform();

  return (
    <>
      {/* ================================================== hero */}
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__lead">
            <p className="pill pill--dark">Career-first learning</p>

            <h1 className="hero__title">
              Build Skills.{" "}
              <span className="hero__title-em">Unlock Your Potential.</span>
            </h1>

            <p className="hero__text">
              {firstName}, SkillBridge is where ambition gets a plan: mentor-led
              courses in design, code, data, product and growth — each one ending
              in a project you can actually show someone.
            </p>

            <div className="hero__buttons">
              <Link className="button button--primary" to="/contact">
                Get Started
                <ArrowRightIcon size={17} />
              </Link>
              <a className="button button--outline" href="#courses">
                Explore Courses
              </a>
            </div>

            <div className="hero__proof">
              <ul className="avatars" aria-hidden="true">
                <li>AO</li>
                <li>TB</li>
                <li>NK</li>
                <li>+</li>
              </ul>
              <p className="hero__proof-text">
                <span className="hero__stars" aria-hidden="true">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </span>
                <span>
                  <strong>4.9/5</strong> from 9,400 learners
                  {savedCount > 0 ? ` · ${savedCount} saved` : " · 62,000 skills built"}
                </span>
              </p>
            </div>
          </div>

          {/* Product-style preview of the learning experience */}
          <div className="hero__stage" aria-label="A preview of the SkillBridge learner dashboard">
            <div className="preview">
              <div className="preview__top">
                <p className="preview__label">Continue learning</p>
                <span className="preview__chip">Week 2 of 3</span>
              </div>

              <div className="preview__course">
                <span className="preview__icon" aria-hidden="true">
                  <ICONS.design size={22} />
                </span>
                <div>
                  <p className="preview__name">UX Foundations</p>
                  <p className="preview__meta">Design · Beginner · 11 hours</p>
                </div>
              </div>

              <div className="preview__progress">
                <div className="preview__bar">
                  <span style={{ width: "64%" }} />
                </div>
                <p className="preview__percent">
                  <strong>64%</strong> complete
                </p>
              </div>

              <ul className="preview__list">
                <li>
                  <CheckIcon size={14} />
                  Wireframe a three-screen flow
                </li>
                <li className="preview__next">
                  <span className="preview__dot" aria-hidden="true" />
                  Prototype critique with your mentor
                </li>
              </ul>

              <div className="preview__mentor">
                <span className="preview__avatar" aria-hidden="true">
                  DE
                </span>
                <div>
                  <p className="preview__mentor-name">Damilola Eze</p>
                  <p className="preview__mentor-role">Senior Product Designer, mentor</p>
                </div>
                <span className="preview__live">Live</span>
              </div>
            </div>

            <div className="float float--one">
              <span className="float__dot" aria-hidden="true" />
              Mentor feedback · 2h ago
            </div>
            <div className="float float--two">
              <ICONS.sparkle size={15} />
              +18 skills this month
            </div>
          </div>
        </div>
      </section>

      {/* =============================================== partners */}
      <section className="partners" aria-label="Companies that hire SkillBridge learners">
        <div className="wrap partners__inner">
          <p className="partners__label">Hiring partners</p>
          <ul className="partners__list">
            {partners.map((partner) => (
              <li key={partner}>{partner}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================================= categories */}
      <section className="section" id="categories">
        <div className="wrap">
          <div className="section__head">
            <SectionIntro
              label="Explore"
              title="Find the skill that changes your work"
              text="Six tracks, each starting with a two-week foundation sprint so you learn what the job feels like before you commit to it."
            />
            <p className="section__aside">
              480 courses · 145 mentors · new cohorts every month
            </p>
          </div>

          <div className="tiles">
            {categories.map((category) => (
              <CategoryTile key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================ courses */}
      <section className="section section--paper" id="courses">
        <div className="wrap">
          <div className="section__head">
            <SectionIntro
              label="Popular courses"
              title="Courses people actually finish"
              text="Short sprints, real projects, and a mentor who notices if you disappear."
            />
            <Link className="text-link" to="/about">
              How our courses work
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="courses">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================== why */}
      <section className="section section--lavender" id="why">
        <div className="wrap">
          <SectionIntro
            label="Why SkillBridge"
            title="Learning that assumes you have a job"
            text="Most platforms sell access and hope. We sell momentum: a small cohort, a working mentor and a deadline that means something."
            align="center"
          />

          <div className="reasons">
            {reasons.map((reason) => {
              const Glyph = ICONS[reason.icon] || ICONS.sparkle;
              return (
                <article className="reason" key={reason.title}>
                  <span className="reason__icon" aria-hidden="true">
                    <Glyph size={22} />
                  </span>
                  <h3 className="reason__title">{reason.title}</h3>
                  <p className="reason__text">{reason.text}</p>
                </article>
              );
            })}
          </div>

          <div className="stats">
            {stats.map((stat) => (
              <div className="stats__item" key={stat.label}>
                <p className="stats__value">{stat.value}</p>
                <p className="stats__label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================= testimonial */}
      <section className="section">
        <div className="wrap">
          <div className="quotes">
            {testimonials.map((item) => (
              <figure className="quote" key={item.name}>
                <QuoteIcon size={28} />
                <blockquote className="quote__text">{item.quote}</blockquote>
                <figcaption className="quote__person">
                  <span className="quote__avatar" aria-hidden="true">
                    {item.initials}
                  </span>
                  <span>
                    <span className="quote__name">{item.name}</span>
                    <span className="quote__role">
                      {item.role} · {item.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================== cta */}
      <section className="section section--tight">
        <div className="wrap">
          <div className="banner">
            <div>
              <p className="banner__label">Next cohort starts 12 January</p>
              <h2 className="banner__title">
                You are one skill away from a different job.
              </h2>
              <p className="banner__text">
                Tell us where you want to be in a year and we will map the
                shortest credible route — course by course, sprint by sprint.
              </p>
            </div>
            <div className="banner__actions">
              <Link className="button button--light" to="/contact">
                Get Started
                <ArrowRightIcon size={17} />
              </Link>
              <a className="button button--ghost-light" href="#courses">
                Browse courses
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
