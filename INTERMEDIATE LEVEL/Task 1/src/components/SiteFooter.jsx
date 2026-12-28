import { Link } from "react-router-dom";

import Brand from "./Brand.jsx";
import { GithubIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from "./Icons.jsx";

const GROUPS = [
  {
    title: "Learn",
    links: [
      { label: "All courses", to: "/" },
      { label: "Categories", to: "/" },
      { label: "Learning paths", to: "/" },
      { label: "For teams", to: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About SkillBridge", to: "/about" },
      { label: "Mission", to: "/about" },
      { label: "Mentors", to: "/about" },
      { label: "Careers", to: "/about" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact us", to: "/contact" },
      { label: "Help centre", to: "/contact" },
      { label: "Community", to: "/contact" },
      { label: "Accessibility", to: "/contact" },
    ],
  },
];

const SOCIALS = [
  { label: "SkillBridge on X", href: "https://x.com", Icon: TwitterIcon },
  { label: "SkillBridge on LinkedIn", href: "https://linkedin.com", Icon: LinkedinIcon },
  { label: "SkillBridge on Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "SkillBridge on GitHub", href: "https://github.com", Icon: GithubIcon },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__main">
          <div className="footer__identity">
            <Link className="logo logo--light" to="/" aria-label="SkillBridge — home">
              <Brand tone="light" />
              <span className="logo__name">
                Skill<span className="logo__accent">Bridge</span>
              </span>
            </Link>

            <p className="footer__blurb">
              A modern learning platform for people who want skills that change
              their work — taught by practitioners, finished in sprints.
            </p>

            <ul className="social" aria-label="SkillBridge on social media">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    className="social__link"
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

          <nav className="footer__groups" aria-label="Footer">
            {GROUPS.map((group) => (
              <div className="footer__group" key={group.title}>
                <h2 className="footer__title">{group.title}</h2>
                <ul className="footer__links">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p>&copy; {year} SkillBridge Learning Ltd. Lagos · Lisbon · remote.</p>
          <p className="footer__fine">
            Internship build — React, React Router and Context API. Not a real
            learning business.
          </p>
        </div>
      </div>
    </footer>
  );
}
