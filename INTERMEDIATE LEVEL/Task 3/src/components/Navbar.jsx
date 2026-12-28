import { useEffect, useRef, useState } from "react";

import Avatar from "./Avatar.jsx";
import Brand from "./Brand.jsx";
import { LEARNER } from "../data/courses.js";

const LINKS = [
  { id: "dashboard", label: "Dashboard", href: "#dashboard", icon: "bi-speedometer2" },
  { id: "explore", label: "Explore Courses", href: "#explore", icon: "bi-compass" },
  { id: "learning", label: "My Learning", href: "#learning", icon: "bi-journal-bookmark" },
  { id: "categories", label: "Categories", href: "#categories", icon: "bi-grid-1x2" },
];

export default function Navbar({ active, onNavigate, enrolledCount, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  /* Close the avatar menu on outside click or Escape. */
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  /* Keep the drawer tidy when the viewport grows past the Bootstrap breakpoint. */
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return undefined;
    const wide = window.matchMedia("(min-width: 992px)");
    const onChange = (event) => event.matches && setOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <nav className="navbar navbar-expand-lg sb-navbar sticky-top" aria-label="Main navigation">
      <div className="container">
        <a
          className="navbar-brand sb-brand"
          href="#dashboard"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("dashboard");
          }}
        >
          <Brand />
          <span className="sb-brand__word">
            Skill<span className="sb-brand__accent">Bridge</span>
          </span>
        </a>

        <button
          className="navbar-toggler sb-toggler"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="sb-navbar-panel"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <i className={`bi ${open ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
        </button>

        <div
          className={`collapse navbar-collapse${open ? " show" : ""}`}
          id="sb-navbar-panel"
        >
          <ul className="navbar-nav sb-nav mx-lg-auto mb-2 mb-lg-0">
            {LINKS.map((link) => (
              <li className="nav-item" key={link.id}>
                <a
                  className={`nav-link sb-nav__link${active === link.id ? " active" : ""}`}
                  href={link.href}
                  aria-current={active === link.id ? "page" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(link.id);
                    setOpen(false);
                  }}
                >
                  <i className={`bi ${link.icon} d-lg-none me-2`} aria-hidden="true" />
                  {link.label}
                  {link.id === "learning" && enrolledCount ? (
                    <span className="badge sb-count ms-2 d-none d-lg-inline-flex">
                      {enrolledCount}
                    </span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="btn sb-theme"
            onClick={onToggleTheme}
            aria-pressed={theme === "dark"}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            <i
              className={`bi ${theme === "dark" ? "bi-sun-fill" : "bi-moon-stars-fill"}`}
              aria-hidden="true"
            />
            <span className="sb-theme__text">{theme === "dark" ? "Light" : "Dark"}</span>
          </button>

          <div className="dropdown sb-user" ref={menuRef}>
            <button
              className="btn btn-link sb-user__button dropdown-toggle"
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-haspopup="true"
              aria-label={`Account menu for ${LEARNER.fullName}`}
            >
              <Avatar initials={LEARNER.initials} name={LEARNER.fullName} size="sm" />
              <span className="sb-user__meta d-none d-sm-flex">
                <span className="sb-user__name">{LEARNER.firstName}</span>
                <span className="sb-user__role">{LEARNER.plan}</span>
              </span>
            </button>

            <ul
              className={`dropdown-menu dropdown-menu-end sb-user__menu${
                menuOpen ? " show" : ""
              }`}
            >
              <li className="px-3 py-2 sb-user__head">
                <span className="d-block fw-semibold">{LEARNER.fullName}</span>
                <span className="d-block small text-body-secondary">{LEARNER.role}</span>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <button className="dropdown-item" type="button" disabled>
                  <i className="bi bi-person me-2" aria-hidden="true" />
                  Profile settings
                </button>
              </li>
              <li>
                <button className="dropdown-item" type="button" disabled>
                  <i className="bi bi-bookmark me-2" aria-hidden="true" />
                  Saved courses
                </button>
              </li>
              <li>
                <button className="dropdown-item" type="button" disabled>
                  <i className="bi bi-box-arrow-right me-2" aria-hidden="true" />
                  Sign out
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
