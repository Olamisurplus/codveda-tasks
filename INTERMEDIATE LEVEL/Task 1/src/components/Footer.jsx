import { Link } from "react-router-dom";

import Logo from "./Logo.jsx";
import { GithubIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from "./Icons.jsx";

const COLUMNS = [
  {
    heading: "Learn",
    links: [
      { label: "All courses", to: "/" },
      { label: "Categories", to: "/" },
      { label: "Learning paths", to: "/" },
      { label: "Mentor-led sprints", to: "/" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "About SkillBridge", to: "/about" },
      { label: "Our mission", to: "/about" },
      { label: "Careers", to: "/about" },
      { label: "Press kit", to: "/about" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Contact us", to: "/contact" },
      { label: "Help centre", to: "/contact" },
      { label: "Learner community", to: "/contact" },
      { label: "Hiring partners", to: "/contact" },
    ],
  },
];

const SOCIALS = [
  { label: "SkillBridge on X", href: "https://x.com", Icon: TwitterIcon },
  { label: "SkillBridge on LinkedIn", href: "https://linkedin.com", Icon: LinkedinIcon },
  { label: "SkillBridge on Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "SkillBridge on GitHub", href: "https://github.com", Icon: GithubIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="foot">
      <div className="shell">
        <div className="foot__top">
          <div className="foot__brand">
            <Link className="wordmark wordmark--light" to="/" aria-label="SkillBridge — home">
              <Logo tone="light" />
              <span className="wordmark__text">
                Skill<span className="wordmark__accent">Bridge</span>
              </span>
            </Link>
            <p className="foot__blurb">
              A career-first learning platform for people who would rather build
              proof than collect certificates.
            </p>
            <ul className="socials" aria-label="SkillBridge on social media">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    className="socials__link"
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
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="foot__base">
          <p>&copy; {year} SkillBridge Learning Ltd. Lagos · Lisbon · remote.</p>
          <p className="foot__note">
            Built with React, React Router and the Context API. Not a real
            learning business — an internship build.
          </p>
        </div>
      </div>
    </footer>
  );
}
