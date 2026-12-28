import { Link } from "react-router-dom";

import CourseCard from "../components/CourseCard.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import Heading from "../components/Heading.jsx";
import ProjectShowcase from "../components/ProjectShowcase.jsx";
import { Arrow, ICON_MAP, Quote, Star, Tick } from "../components/Icons.jsx";
import {
  advantages,
  categories,
  courses,
  heroCards,
  metrics,
  voices,
} from "../data/catalog.js";
import { useSession } from "../context/SessionContext.jsx";

export default function Home() {
  const { firstName, savedCount } = useSession();

  return (
    <>
      {/* ======================================================= hero */}
      <section className="hero">
        <div className="shell">
          <div className="hero__intro">
            <p className="tag">Online learning, built around work</p>

            <h1 className="hero__title">
              Build Skills.{" "}
              <span className="hero__title-accent">Unlock Your Potential.</span>
            </h1>

            <p className="hero__lede">
              {firstName}, SkillBridge is a modern learning platform for people who
              want a different job: short, mentor-led courses in design, code, data
              and product — each ending in a project you can show.
            </p>

            <div className="hero__cta">
              <Link className="btn btn--primary btn--lg" to="/contact">
                Get Started
                <Arrow size={17} />
              </Link>
              <a className="btn btn--outline btn--lg" href="#courses">
                Explore Courses
              </a>
            </div>

            <p className="hero__trust">
              <span className="hero__stars" aria-hidden="true">
                <Star />
                <Star />
                <Star />
                <Star />
                <Star />
              </span>
              Rated <strong>4.9/5</strong> by 9,400 learners
              <span className="hero__sep" aria-hidden="true" />
              {savedCount > 0 ? `${savedCount} saved in this session` : "62,000 skills built"}
            </p>
          </div>

          {/* Three fanned course cards as the hero visual */}
          <div className="stack" aria-hidden="true">
            {heroCards.map((item, index) => {
              const Glyph = ICON_MAP[item.icon];
              return (
                <div className={`stack__card stack__card--${index + 1}`} key={item.title}>
                  <span className={`stack__art stack__art--${item.art}`}>
                    <Glyph size={22} />
                  </span>
                  <p className="stack__title">{item.title}</p>
                  <p className="stack__meta">{item.meta}</p>
                  <div className="stack__bar">
                    <span style={{ width: `${item.progress}%` }} />
                  </div>
                  <p className="stack__progress">{item.progress}% complete</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================== metrics */}
      <section className="metrics" aria-label="SkillBridge in numbers">
        <dl className="shell metrics__grid">
          {metrics.map((metric) => (
            <div className="metrics__item" key={metric.label}>
              <dd className="metrics__value">{metric.value}</dd>
              <dt className="metrics__label">{metric.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ================================================ categories */}
      <section className="band" id="categories">
        <div className="shell">
          <Heading
            eyebrow="Featured categories"
            title="Pick a track. See the job before you commit."
            text="Every track opens with a two-week foundation sprint, so you find out what the work feels like early."
          />

          <div className="cats">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* =================================================== courses */}
      <section className="band band--paper" id="courses">
        <div className="shell">
          <div className="band__split">
            <Heading
              eyebrow="Popular courses"
              title="Courses learners finish"
              text="Short sprints, one reviewed project each, and mentors who reply in a day."
            />
            <Link className="link" to="/about">
              How our courses work
              <Arrow size={16} />
            </Link>
          </div>

          <div className="deck">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================= why */}
      <section className="band" id="why">
        <div className="shell">
          <Heading
            eyebrow="Why SkillBridge"
            title="Three things we do differently"
            text="No infinite library, no autoplay syllabus. A small group, a working mentor, a deadline that means something."
            center
          />

          <div className="why">
            {advantages.map((item) => {
              const Glyph = ICON_MAP[item.icon] || ICON_MAP.spark;
              return (
                <article className="why__card" key={item.title}>
                  <span className="why__icon" aria-hidden="true">
                    <Glyph size={22} />
                  </span>
                  <h3 className="why__title">{item.title}</h3>
                  <p className="why__text">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================== voices */}
      <section className="band band--lavender">
        <div className="shell">
          <Heading eyebrow="Learner stories" title="What finishing actually looks like" center />

          <div className="voices">
            {voices.map((voice) => (
              <figure className="voice" key={voice.name}>
                <Quote size={26} />
                <blockquote className="voice__text">{voice.quote}</blockquote>
                <figcaption className="voice__by">
                  <span className="voice__avatar" aria-hidden="true">
                    {voice.initials}
                  </span>
                  <span>
                    <span className="voice__name">{voice.name}</span>
                    <span className="voice__role">{voice.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ProjectShowcase />

      {/* ========================================================= cta */}
      <section className="band band--tight">
        <div className="shell">
          <div className="cta">
            <div className="cta__copy">
              <p className="cta__kicker">Cohorts open monthly</p>
              <h2 className="cta__title">Start with one skill. Finish with proof.</h2>
              <p className="cta__text">
                Tell us the role you are aiming for and we will map the shortest
                credible route to it — course by course.
              </p>
              <ul className="cta__points">
                <li>
                  <Tick size={15} /> Free skills check
                </li>
                <li>
                  <Tick size={15} /> No card required
                </li>
                <li>
                  <Tick size={15} /> Reply in two working days
                </li>
              </ul>
            </div>

            <div className="cta__actions">
              <Link className="btn btn--light btn--lg" to="/contact">
                Get Started
                <Arrow size={17} />
              </Link>
              <a className="btn btn--ghost btn--lg" href="#courses">
                Browse courses
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
