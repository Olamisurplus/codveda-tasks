import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import Brand from "./Brand.jsx";
import { BookmarkIcon, CloseIcon, MenuIcon } from "./Icons.jsx";
import { usePlatform } from "../context/PlatformContext.jsx";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const { pathname } = useLocation();
  const { savedCount, firstName } = usePlatform();

  /* A route change always closes the mobile panel. */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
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
    const query = window.matchMedia("(min-width: 920px)");
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <header className={`header${stuck ? " header--stuck" : ""}`}>
      <div className="wrap header__bar">
        <Link className="logo" to="/" aria-label="SkillBridge — home">
          <Brand />
          <span className="logo__name">
            Skill<span className="logo__accent">Bridge</span>
          </span>
        </Link>

        <button
          type="button"
          className="hamburger"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
        </button>

        <nav id="site-nav" className={`menu${open ? " menu--open" : ""}`} aria-label="Primary">
          <ul className="menu__links">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) => `menu__link${isActive ? " is-active" : ""}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="menu__side">
            <span className="counter" aria-label={`${savedCount} saved courses`}>
              <BookmarkIcon size={15} filled={savedCount > 0} />
              <span className="counter__value">{savedCount}</span>
            </span>

            <span className="who">
              <span className="who__badge" aria-hidden="true">
                {firstName.slice(0, 1).toUpperCase()}
              </span>
              <span className="who__name">
                Hi, <strong>{firstName}</strong>
              </span>
            </span>

            <Link className="button button--primary button--small" to="/contact">
              Get started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
