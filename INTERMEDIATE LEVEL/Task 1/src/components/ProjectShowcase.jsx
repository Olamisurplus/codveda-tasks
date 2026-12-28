import { Arrow, Search, Tick, Users } from "./Icons.jsx";
import { TASK_TWO_LABEL, TASK_TWO_URL } from "../lib/taskTwo.js";

/**
 * Student-showcase band: the SkillBridge story is "every course ends in
 * something you can show", so the Intermediate Task 2 app is presented as a
 * finished project — with a decorative preview and a link that opens it.
 *
 * Task 2 is a separate Vite app, so this is a plain link (new tab), not a
 * router navigation.
 */
export default function ProjectShowcase() {
  return (
    <section className="showcase" aria-labelledby="showcase-title">
      <div className="shell">
        <div className="showcase__card">
          <div className="showcase__copy">
            <p className="showcase__eyebrow">Built inside SkillBridge</p>

            <div className="showcase__heading">
              <h2 className="showcase__title" id="showcase-title">
                Explore Developers
              </h2>
              <span className="showcase__badge">Task 2</span>
            </div>

            <p className="showcase__text">
              Every course here ends in something you can show. This one is a
              live GitHub directory: type a name, a username or a technology and
              browse real profiles — avatar, bio, location, repositories and
              followers, pulled straight from the GitHub REST API.
            </p>

            <ul className="showcase__points">
              <li>
                <Tick size={15} /> Live GitHub data — no sample records
              </li>
              <li>
                <Tick size={15} /> Debounced search, skeletons, rate-limit handling
              </li>
              <li>
                <Tick size={15} /> React, Vite and plain CSS
              </li>
            </ul>

            <div className="showcase__actions">
              <a
                className="btn btn--primary"
                href={TASK_TWO_URL}
                target="_blank"
                rel="noreferrer"
                title={`Open ${TASK_TWO_LABEL}`}
              >
                Open the project
                <Arrow size={16} />
              </a>
              <p className="showcase__note">
                Opens in a new tab · its own dev server on port 5174
              </p>
            </div>
          </div>

          {/* Decorative preview of the Task 2 interface — not real data. */}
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
                Live results from api.github.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
