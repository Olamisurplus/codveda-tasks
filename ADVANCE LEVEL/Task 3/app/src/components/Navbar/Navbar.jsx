import { useEffect, useId, useRef, useState } from "react";

import cx from "../../lib/cx.js";
import { enterList } from "../../motion/microInteractions.js";
import "../../motion/motion.css";
import { Close, Menu } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./Navbar.css";

/**
 * Storefront header. Links live in one <ul> for every breakpoint, and the mobile
 * toggle is a real button with aria-expanded / aria-controls. Escape closes the
 * panel and collapses it again after a link is chosen.
 *
 * Pass `announcement` for the promo strip and `search` for a SearchBar slot.
 */
export default function Navbar({
  brand,
  brandHref = "/",
  links = [],
  actions = null,
  search = null,
  announcement = null,
  activeHref,
  sticky = true,
  variant = "light",
  label = "Main",
  className,
  ...rest
}) {
  const [open, setOpen] = useState(false);
  const menuId = `sg-navbar-menu-${useId().replace(/:/g, "")}`;
  const navRef = useRef(null);
  const opened = useRef(false);

  /* The mobile menu becomes visible through CSS (`data-open`), so the items are
     in the DOM the moment it opens — the stagger is purely additive. */
  useEffect(() => {
    if (!open) {
      opened.current = false;
      return;
    }
    if (opened.current) return;
    opened.current = true;
    const items = navRef.current?.querySelectorAll(".sg-navbar__links li");
    if (items?.length) enterList(items, { y: -6, stagger: 0.045, duration: 0.26 });
  }, [open]);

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
        "sg-navbar",
        `sg-navbar--${variant}`,
        sticky && "sg-navbar--sticky",
        open && "sg-navbar--open",
        className
      )}
      {...rest}
    >
      {announcement ? <div className="sg-navbar__announcement">{announcement}</div> : null}

      <div className="sg-navbar__inner">
        <a className="sg-navbar__brand" href={brandHref}>
          {brand}
        </a>

        <button
          type="button"
          className="sg-navbar__toggle"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close size={18} /> : <Menu size={18} />}
          <span className="sg-srOnly">{open ? "Close menu" : "Open menu"}</span>
        </button>

        <nav
          ref={navRef}
          className="sg-navbar__nav"
          id={menuId}
          aria-label={label}
          data-open={open ? "true" : "false"}
        >
          {search ? <div className="sg-navbar__search">{search}</div> : null}

          {links.length ? (
            <ul className="sg-navbar__links">
              {links.map((link) => {
                const isActive = link.active !== undefined ? link.active : link.href === activeHref;
                return (
                  <li key={`${link.href}-${link.label}`}>
                    <a
                      className={cx("sg-navbar__link", isActive && "sg-navbar__link--active")}
                      href={link.href}
                      data-motion-hover="link"
                      aria-current={isActive ? "page" : undefined}
                      onClick={(event) => {
                        link.onClick?.(event);
                        setOpen(false);
                      }}
                    >
                      {link.label}
                      {link.badge ? <span className="sg-navbar__pill">{link.badge}</span> : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : null}

          {actions ? (
            <div className="sg-navbar__actions" onClick={() => setOpen(false)}>
              {actions}
            </div>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
