import { Arrow } from "./Icons.jsx";
import { TASK_TWO_LABEL, TASK_TWO_URL } from "../lib/taskTwo.js";

/**
 * Hand-off from Task 1 to Task 2. Task 2 is a separate app with its own dev
 * server, so this is a normal link (not router navigation).
 */
export default function TaskBridge() {
  return (
    <section className="bridge" aria-labelledby="bridge-title">
      <div className="shell">
        <div className="bridge__inner">
          <div className="bridge__copy">
            <p className="bridge__eyebrow">Intermediate level · Task 2</p>
            <h2 className="bridge__title" id="bridge-title">
              Explore Developers
            </h2>
            <p className="bridge__text">
              The next project in this internship: search GitHub for developers
              by name, username or technology and browse live profiles — avatar,
              bio, location, repos and followers straight from the GitHub REST
              API.
            </p>
          </div>

          <div className="bridge__actions">
            <a
              className="btn btn--primary"
              href={TASK_TWO_URL}
              title={`Open ${TASK_TWO_LABEL}`}
              target="_blank"
              rel="noreferrer"
            >
              Open Task 2
              <Arrow size={16} />
            </a>
            <p className="bridge__hint">Separate app — dev server on port 5174</p>
          </div>
        </div>
      </div>
    </section>
  );
}
