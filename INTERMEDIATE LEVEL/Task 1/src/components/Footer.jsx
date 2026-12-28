import { Link } from "react-router-dom";

import Logo from "./Logo.jsx";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "./Icons.jsx";

const SOCIALS = [
  { label: "SkillBridge on X", href: "https://x.com", Icon: TwitterIcon },
  { label: "SkillBridge on LinkedIn", href: "https://linkedin.com", Icon: LinkedinIcon },
  { label: "SkillBridge on Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "SkillBridge on GitHub", href: "https://github.com", Icon: GithubIcon },
];

const COLUMNS = [
  {
    heading: "Learn",
    links: [
      { label: "All courses", to: "/" },
      { label: "Categories", to: "/" },
      { label: "Learning paths", to: "/" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", to: "/about" },
      { label: "Our mission", to: "/about" },
      { label: "Careers", to: "/about" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Contact", to: "/contact" },
      { label: "Help centre", to: "/contact" },
      { label: "Community", to: "/contact" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="brand brand--footer" aria-label="SkillBridge — home">
            <Logo size={32} variant="flat" />
            <span className="brand__text brand__text--light">
              Skill<span className="brand__accent">Bridge</span>
            </span>
          </Link>

          <p className="footer__text">
            A modern learning platform for people who want to build real skills
            and move their careers forward — one focused course at a time.
          </p>

          <ul className="socials" aria-label="SkillBridge on social media">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  className="social"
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

        {COLUMNS.map((column) => (
          <nav className="footer__col" key={column.heading} aria-label={column.heading}>
            <h2 className="footer__heading">{column.heading}</h2>
            <ul className="footer__list">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container footer__bottom">
        <p>&copy; {year} SkillBridge. All rights reserved.</p>
        <p>Built with React, React Router and Vite.</p>
      </div>
    </footer>
  );
}
