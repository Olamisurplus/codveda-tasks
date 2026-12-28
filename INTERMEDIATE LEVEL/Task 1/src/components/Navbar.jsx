import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

import Logo from "./Logo.jsx";
import { useUser } from "../context/UserContext.jsx";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

/**
 * Sticky navigation bar.
 * - NavLink gives us the `.is-active` class for the current route
 * - The mobile menu closes on navigation, on Escape and when resized to desktop
 * - Greeting reads the shared name from UserContext
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { firstName } = useUser();

  /* Close the mobile menu whenever the route changes */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Add a shadow once the page is scrolled */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Escape closes the menu; returning to desktop width resets it too */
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
        <Link to="/" className="brand" aria-label="TaskFlow — home">
          <Logo />
          <span className="brand__name">
            Task<span className="brand__accent">Flow</span>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>

        <nav
          id="primary-navigation"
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

          <div className="nav__actions">
            <span className="nav__greeting" title="Shared state from React Context">
              Hi, {firstName}
            </span>
            <Link to="/contact" className="btn btn--primary nav__cta">
              Get Started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
