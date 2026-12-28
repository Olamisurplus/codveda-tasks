import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import Logo from "./Logo.jsx";
import { BookmarkIcon, CloseIcon, MenuIcon } from "./Icons.jsx";
import { useUser } from "../context/UserContext.jsx";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

/** Sticky navigation, shared by every route. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { savedCount, firstName } = useUser();

  /* Close the mobile panel whenever the route changes */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Shadow once the page moves */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Escape closes the menu; desktop width resets it */
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 900px)");
    const onDesktop = (event) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, []);

  return (
    <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <Link to="/" className="brand" aria-label="SkillBridge — home">
          <Logo />
          <span className="brand__text">
            Skill<span className="brand__accent">Bridge</span>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
        </button>

        <nav
          id="site-navigation"
          className={`nav${open ? " nav--open" : ""}`}
          aria-label="Primary navigation"
        >
          <ul className="nav__list">
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `nav__link${isActive ? " is-active" : ""}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="nav__aside">
            {/* Shared state: saved courses come from Context */}
            <span
              className="nav__saved"
              title={`${savedCount} saved course${savedCount === 1 ? "" : "s"}`}
            >
              <BookmarkIcon size={16} filled={savedCount > 0} />
              <span className="nav__saved-count">{savedCount}</span>
              <span className="sr-only">saved courses</span>
            </span>

            <span className="nav__greeting">Hi, {firstName}</span>

            <Link to="/contact" className="btn btn--primary nav__cta">
              Get Started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
