import { Arrow, Search, Tick, Users } from "./Icons.jsx";
import { TASK_TWO_URL } from "../lib/taskTwo.js";

/**
 * SkillBridge talent directory — presented as a feature of this product, not as
 * a separate project. The directory itself runs as its own app (see
 * src/lib/taskTwo.js), so the call to action is a plain link in a new tab.
 */
export default function ProjectShowcase() {
  return (
    <section className="showcase" aria-labelledby="showcase-title">
      <div className="shell">
        <div className="showcase__card">
          <div className="showcase__copy">
            <p className="showcase__eyebrow">The SkillBridge directory</p>

            <h2 className="showcase__title" id="showcase-title">
              Explore Developers
            </h2>

            <p className="showcase__text">
              Meet the people who take our courses and the mentors who teach
              them. Search by name, skill or city and open a live profile —
              avatar, bio, location, repositories and followers, kept in sync
              with GitHub.
            </p>

            <ul className="showcase__points">
              <li>
                <Tick size={15} /> Mentors, graduates and alumni in one place
              </li>
              <li>
                <Tick size={15} /> Profiles synced with GitHub — nothing made up
              </li>
              <li>
                <Tick size={15} /> Search by name, technology or city
              </li>
            </ul>

            <div className="showcase__actions">
              <a
                className="btn btn--primary"
                href={TASK_TWO_URL}
                target="_blank"
                rel="noreferrer"
                title="Explore developers on SkillBridge"
              >
                Explore developers
                <Arrow size={16} />
              </a>
              <p className="showcase__note">Opens in a new tab</p>
            </div>
          </div>

          {/* Decorative preview of the directory — not real data. */}
          <div className="showcase__preview" aria-hidden="true">
            <div className="mini">
              <div className="mini__bar">
                <span />
                <span />
                <span />
              </div>

              <div className="mini__head">
                <span className="mini__logo">
                  <Users size={14} />
                </span>
                <span className="mini__title">Explore Developers</span>
              </div>

              <div className="mini__search">
                <Search size={14} />
                <span className="mini__query">react</span>
                <span className="mini__caret" />
              </div>

              <div className="mini__rows">
                {[0, 1].map((index) => (
                  <div className="mini__row" key={index}>
                    <span className={`mini__avatar mini__avatar--${index + 1}`} />
                    <span className="mini__meta">
                      <span className="mini__name" />
                      <span className="mini__sub" />
                    </span>
                    <span className="mini__stat mini__stat--wide" />
                    <span className="mini__stat mini__stat--narrow" />
                  </div>
                ))}
                <div className="mini__row mini__row--skeleton">
                  <span className="mini__avatar mini__avatar--ghost" />
                  <span className="mini__meta">
                    <span className="mini__name mini__name--ghost" />
                    <span className="mini__sub mini__sub--ghost" />
                  </span>
                </div>
              </div>

              <p className="mini__foot">
                <span className="mini__dot" />
                Live profiles from GitHub
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
