import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import Logo from "./Logo.jsx";
import { ArrowRightIcon, BookmarkIcon, CloseIcon, MenuIcon } from "./Icons.jsx";
import { useLearner } from "../context/LearnerContext.jsx";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const { pathname } = useLocation();
  const { savedCount, firstName } = useLearner();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return undefined;
    const wide = window.matchMedia("(min-width: 960px)");
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <div className="notice">
        <p className="notice__text">
          <span className="notice__tag">New</span>
          Winter sprint cohorts open — 24 seats each.
          <Link className="notice__link" to="/contact">
            Reserve a seat
            <ArrowRightIcon size={14} />
          </Link>
        </p>
      </div>

      <header className={`masthead${lifted ? " masthead--lifted" : ""}`}>
        <div className="shell masthead__row">
          <Link className="wordmark" to="/" aria-label="SkillBridge — home">
            <Logo />
            <span className="wordmark__text">
              Skill<span className="wordmark__accent">Bridge</span>
            </span>
          </Link>

          <button
            type="button"
            className="burger"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>

          <nav
            id="primary-nav"
            className={`nav${menuOpen ? " nav--open" : ""}`}
            aria-label="Primary"
          >
            <ul className="nav__list">
              {LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) => `nav__link${isActive ? " is-active" : ""}`}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="nav__tools">
              <span className="saved-pill" title="Courses you have bookmarked">
                <BookmarkIcon size={15} filled={savedCount > 0} />
                <span className="saved-pill__count">{savedCount}</span>
                <span className="saved-pill__word">saved</span>
              </span>

              <span className="greeting">
                <span className="greeting__dot" aria-hidden="true">
                  {firstName.charAt(0).toUpperCase()}
                </span>
                <span className="greeting__text">
                  Hi, <strong>{firstName}</strong>
                </span>
              </span>

              <Link className="btn btn--primary btn--sm" to="/contact">
                Start learning
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
