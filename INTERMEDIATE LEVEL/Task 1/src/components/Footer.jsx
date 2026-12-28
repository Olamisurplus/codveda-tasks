import { Link } from "react-router-dom";

import Brand from "./Brand.jsx";
import { Arrow, GitHub, Instagram, LinkedIn, X } from "./Icons.jsx";
import { TASK_TWO_URL } from "../lib/taskTwo.js";

const COLUMNS = [
  {
    heading: "Learn",
    items: [
      { label: "All courses", to: "/" },
      { label: "Categories", to: "/" },
      { label: "Learning paths", to: "/" },
      { label: "For teams", to: "/contact" },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "About", to: "/about" },
      { label: "Mission", to: "/about" },
      { label: "Mentors", to: "/about" },
      { label: "Careers", to: "/about" },
    ],
  },
  {
    heading: "Support",
    items: [
      { label: "Contact", to: "/contact" },
      { label: "Help centre", to: "/contact" },
      { label: "Community", to: "/contact" },
      { label: "Accessibility", to: "/contact" },
    ],
  },
];

const SOCIAL = [
  { label: "SkillBridge on X", href: "https://x.com", Icon: X },
  { label: "SkillBridge on LinkedIn", href: "https://linkedin.com", Icon: LinkedIn },
  { label: "SkillBridge on Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "SkillBridge on GitHub", href: "https://github.com", Icon: GitHub },
];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="shell">
        <div className="foot__grid">
          <div className="foot__brand">
            <Link className="brand brand--light" to="/" aria-label="SkillBridge — home">
              <Brand tone="light" />
              <span className="brand__word">
                Skill<span className="brand__accent">Bridge</span>
              </span>
            </Link>
            <p className="foot__text">
              Learn the thing that changes your work. Mentor-led courses, built in
              two-week sprints, finished with proof.
            </p>
            <ul className="foot__social" aria-label="Social links">
              {SOCIAL.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    className="foot__socialLink"
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon size={17} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="foot__cols">
            {COLUMNS.map((column) => (
              <nav className="foot__col" key={column.heading} aria-label={column.heading}>
                <h2 className="foot__heading">{column.heading}</h2>
                <ul className="foot__list">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      <Link to={item.to}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="foot__base">
          <p>&copy; {new Date().getFullYear()} SkillBridge. Internship project — not a real business.</p>
          <a className="foot__taskLink" href={TASK_TWO_URL}>
            Task 2 — Explore Developers
            <Arrow size={14} />
          </a>
          <p className="foot__meta">React · React Router · Context API · Vite</p>
        </div>
      </div>
    </footer>
  );
}
