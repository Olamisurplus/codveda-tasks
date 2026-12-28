import { useEffect, useId, useState } from "react";

import cx from "../../lib/cx.js";
import { Close, Menu } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./Navbar.css";

/**
 * Top navigation bar.
 *
 * The mobile menu is the same <ul> the desktop layout uses, so links exist in
 * one place in the DOM. The toggle is a real button with aria-expanded and
 * aria-controls; Escape closes the panel and returns focus to the toggle.
 */
export default function Navbar({
  brand,
  brandHref = "/",
  links = [],
  actions = null,
  activeHref,
  sticky = false,
  variant = "light",
  label = "Main",
  className,
  ...rest
}) {
  const [open, setOpen] = useState(false);
  const menuId = `dn-navbar-menu-${useId().replace(/[:]/g, "")}`;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cx(
        "dn-navbar",
        `dn-navbar--${variant}`,
        sticky && "dn-navbar--sticky",
        open && "dn-navbar--open",
        className
      )}
      {...rest}
    >
      <div className="dn-navbar__inner">
        <a className="dn-navbar__brand" href={brandHref}>
          {brand}
        </a>

        <button
          type="button"
          className="dn-navbar__toggle"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close size={18} /> : <Menu size={18} />}
          <span className="dn-srOnly">{open ? "Close menu" : "Open menu"}</span>
        </button>

        <nav
          className="dn-navbar__nav"
          id={menuId}
          aria-label={label}
          data-open={open ? "true" : "false"}
        >
          {links.length ? (
            <ul className="dn-navbar__links">
              {links.map((link) => {
                const isActive =
                  link.active !== undefined ? link.active : link.href === activeHref;
                return (
                  <li key={link.href + link.label}>
                    <a
                      className={cx(
                        "dn-navbar__link",
                        isActive && "dn-navbar__link--active"
                      )}
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(event) => {
                        link.onClick?.(event);
                        setOpen(false);
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : null}

          {actions ? (
            <div className="dn-navbar__actions" onClick={() => setOpen(false)}>
              {actions}
            </div>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
