/**
 * Decorative product preview for the hero.
 *
 * Built from plain markup so it scales with the layout instead of being a
 * fixed-size screenshot. It is marked aria-hidden — the surrounding copy
 * already explains the product, so screen readers can skip the fake UI.
 */

const TASKS = [
  { name: "Finalise client proposal", tag: "High", done: true },
  { name: "Study session · Statistics", tag: "Study", done: true },
  { name: "Team sync notes", tag: "Team", done: true },
  { name: "Ship landing page", tag: "High", done: false },
  { name: "Review week's goals", tag: "Personal", done: false },
];

const BARS = [46, 68, 38, 84, 62, 24, 16];
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

const RING_RADIUS = 34;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const COMPLETION = 0.78; // 78%

export default function DashboardPreview() {
  return (
    <div className="dash" aria-hidden="true">
      <div className="dash__bar">
        <span className="dash__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="dash__title">TaskFlow · Today</span>
        <span className="dash__avatar">AO</span>
      </div>

      <div className="dash__body">
        <div className="dash__stats">
          <div className="mini">
            <p className="mini__label">Tasks done</p>
            <p className="mini__value">24</p>
            <p className="mini__delta mini__delta--up">+12% this week</p>
          </div>
          <div className="mini">
            <p className="mini__label">Focus time</p>
            <p className="mini__value">4h 20m</p>
            <p className="mini__delta mini__delta--up">+8% this week</p>
          </div>
          <div className="mini">
            <p className="mini__label">Streak</p>
            <p className="mini__value">12 days</p>
            <p className="mini__delta">best: 18 days</p>
          </div>
        </div>

        <div className="dash__panel">
          <div className="panel">
            <div className="panel__head">
              <p className="panel__title">Today's tasks</p>
              <span className="panel__hint">3 of 5</span>
            </div>

            <ul className="tasks">
              {TASKS.map((task) => (
                <li
                  key={task.name}
                  className={`task${task.done ? " task--done" : ""}`}
                >
                  <span className="task__box" />
                  <span className="task__name">{task.name}</span>
                  <span className="pill">{task.tag}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel panel--aside">
            <p className="panel__title">Weekly progress</p>

            <div className="ring">
              <svg viewBox="0 0 96 96" width="96" height="96" focusable="false">
                <circle className="ring__track" cx="48" cy="48" r={RING_RADIUS} />
                <circle
                  className="ring__value"
                  cx="48"
                  cy="48"
                  r={RING_RADIUS}
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE * (1 - COMPLETION)}
                />
              </svg>
              <p className="ring__label">
                <strong>{Math.round(COMPLETION * 100)}%</strong>
                <span>complete</span>
              </p>
            </div>

            <div className="chart">
              {BARS.map((height, index) => (
                <div className="chart__col" key={`${DAYS[index]}-${index}`}>
                  <span
                    className={`chart__bar${index === 4 ? " chart__bar--today" : ""}`}
                    style={{ height: `${height}%` }}
                  />
                  <span className="chart__day">{DAYS[index]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
