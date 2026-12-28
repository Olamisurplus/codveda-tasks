import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import Brand from "./Brand.jsx";
import { Bookmark, Cross, Menu, Moon, Sun } from "./Icons.jsx";
import { useSession } from "../context/SessionContext.jsx";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { savedCount, firstName, theme, toggleTheme } = useSession();
  const dark = theme === "dark";

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return undefined;
    const wide = window.matchMedia("(min-width: 940px)");
    const onChange = (event) => event.matches && setOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <header className={`nav${scrolled ? " nav--scrolled" : ""}`}>
      <div className="shell nav__row">
        <Link className="brand" to="/" aria-label="SkillBridge — home">
          <Brand />
          <span className="brand__word">
            Skill<span className="brand__accent">Bridge</span>
          </span>
        </Link>

        <button
          type="button"
          className="nav__burger"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="nav-panel"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <Cross size={20} /> : <Menu size={20} />}
        </button>

        <nav id="nav-panel" className={`nav__panel${open ? " nav__panel--open" : ""}`} aria-label="Primary">
          <ul className="nav__links">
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

          <div className="nav__actions">
            <button
              type="button"
              className="themeToggle"
              onClick={toggleTheme}
              aria-pressed={dark}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              title={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
              <span className="themeToggle__text">{dark ? "Light" : "Dark"}</span>
            </button>

            <span className="chip chip--count" aria-label={`${savedCount} saved courses`}>
              <Bookmark size={15} filled={savedCount > 0} />
              <span className="chip__num">{savedCount}</span>
            </span>

            <span className="avatar" title={`Signed in as ${firstName}`}>
              <span className="avatar__dot" aria-hidden="true">
                {firstName.slice(0, 1).toUpperCase()}
              </span>
              <span className="avatar__name">
                Hi, <strong>{firstName}</strong>
              </span>
            </span>

            <Link className="btn btn--primary btn--sm" to="/contact">
              Get Started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
