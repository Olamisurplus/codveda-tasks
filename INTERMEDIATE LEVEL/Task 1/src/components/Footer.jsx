import { Link } from "react-router-dom";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";

import Logo from "./Logo.jsx";

const SOCIALS = [
  { label: "TaskFlow on X", href: "https://x.com", Icon: Twitter },
  { label: "TaskFlow on LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
  { label: "TaskFlow on Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "TaskFlow on GitHub", href: "https://github.com", Icon: Github },
];

/** Persistent footer shared by every route. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="brand" aria-label="TaskFlow — home">
            <Logo size={28} />
            <span className="brand__name">
              Task<span className="brand__accent">Flow</span>
            </span>
          </Link>
          <p className="footer__text">
            A calm productivity workspace for students, freelancers and
            professionals who want more done with less stress.
          </p>

          <ul className="socials" aria-label="TaskFlow on social media">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  className="social"
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="footer__col" aria-label="Product">
          <h2 className="footer__heading">Product</h2>
          <ul className="footer__list">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>

        <nav className="footer__col" aria-label="Company">
          <h2 className="footer__heading">Company</h2>
          <ul className="footer__list">
            <li>
              <Link to="/about">Our mission</Link>
            </li>
            <li>
              <Link to="/about">Who it's for</Link>
            </li>
            <li>
              <Link to="/contact">Support</Link>
            </li>
          </ul>
        </nav>

        <nav className="footer__col" aria-label="Legal">
          <h2 className="footer__heading">Legal</h2>
          <ul className="footer__list">
            <li>
              <a href="#privacy">Privacy policy</a>
            </li>
            <li>
              <a href="#terms">Terms of service</a>
            </li>
            <li>
              <a href="#security">Security</a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {year} TaskFlow. All rights reserved.</p>
        <p>Built with React, React Router and Vite.</p>
      </div>
    </footer>
  );
}
