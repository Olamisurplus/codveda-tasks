/* ==========================================================================
   TaskFlow — landing page interactions
   Codveda Frontend Internship · Basic Level · Task 1

   Vanilla JavaScript only. Organised into small, self-contained sections:

   01. Utilities & settings
   02. Mobile navigation menu
   03. Smooth scrolling for in-page links
   04. Sticky-header state
   05. Scroll-reveal animations
   06. Button ripple interaction
   07. FAQ accordion
   08. Active navigation link
   09. Footer year
   ========================================================================== */

(function () {
  "use strict";

  /* ======================================================================
     01. Utilities & settings
     ====================================================================== */

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const header = document.getElementById("siteHeader");

  /** Height of the sticky header, used to offset anchor scrolling. */
  function getHeaderHeight() {
    return header ? header.offsetHeight : 0;
  }

  /* ======================================================================
     02. Mobile navigation menu
     ====================================================================== */

  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  function setMenu(open) {
    if (!navToggle || !navMenu) return;

    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
    navMenu.classList.toggle("is-open", open);
    /* Prevents the page behind the menu from scrolling on phones */
    document.body.classList.toggle("nav-open", open);
  }

  function isMenuOpen() {
    return navToggle && navToggle.getAttribute("aria-expanded") === "true";
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      setMenu(!isMenuOpen());
    });

    /* Close after choosing a destination */
    navMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    /* Escape closes the menu and returns focus to the toggle */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isMenuOpen()) {
        setMenu(false);
        navToggle.focus();
      }
    });

    /* Reset when the viewport grows past the mobile layout */
    const desktop = window.matchMedia("(min-width: 900px)");
    const handleDesktopChange = function (event) {
      if (event.matches) setMenu(false);
    };

    if (typeof desktop.addEventListener === "function") {
      desktop.addEventListener("change", handleDesktopChange);
    } else {
      desktop.addListener(handleDesktopChange); // Safari < 14
    }
  }

  /* ======================================================================
     03. Smooth scrolling for in-page links
     ====================================================================== */

  const inPageLinks = document.querySelectorAll('a[href^="#"]');

  inPageLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const hash = link.getAttribute("href");

      /* Ignore bare "#" placeholders and keep the URL tidy */
      if (!hash || hash === "#") {
        event.preventDefault();
        return;
      }

      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();

      const top =
        target.getBoundingClientRect().top +
        window.pageYOffset -
        getHeaderHeight() +
        1;

      window.scrollTo({
        top: top,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });

      /* Keep the address bar in sync without a second jump */
      if (history.replaceState) {
        history.replaceState(null, "", hash);
      }

      /* Move keyboard focus to the destination for screen-reader users */
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  /* ======================================================================
     04. Sticky-header state (adds a border + shadow once scrolled)
     ====================================================================== */

  function syncHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  syncHeaderState();
  window.addEventListener("scroll", syncHeaderState, { passive: true });

  /* ======================================================================
     05. Scroll-reveal animations
     ====================================================================== */

  const revealItems = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // animate once, then stop watching
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -70px 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  /* ======================================================================
     06. Button ripple interaction
     ====================================================================== */

  document.querySelectorAll(".btn").forEach(function (button) {
    button.addEventListener("click", function (event) {
      if (prefersReducedMotion) return;

      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");

      ripple.className = "ripple";
      ripple.style.width = size + "px";
      ripple.style.height = size + "px";
      ripple.style.left = event.clientX - rect.left - size / 2 + "px";
      ripple.style.top = event.clientY - rect.top - size / 2 + "px";

      button.appendChild(ripple);
      ripple.addEventListener("animationend", function () {
        ripple.remove();
      });
    });
  });

  /* ======================================================================
     07. FAQ accordion
     ====================================================================== */

  const accordionItems = Array.from(
    document.querySelectorAll(".accordion__item")
  );

  function closeItem(item) {
    const trigger = item.querySelector(".accordion__trigger");
    const panel = item.querySelector(".accordion__panel");

    if (!trigger || !panel) return;

    trigger.setAttribute("aria-expanded", "false");
    panel.style.maxHeight = "0px";
    item.classList.remove("is-open");
  }

  function openItem(item) {
    const trigger = item.querySelector(".accordion__trigger");
    const panel = item.querySelector(".accordion__panel");

    if (!trigger || !panel) return;

    trigger.setAttribute("aria-expanded", "true");
    /* scrollHeight keeps the transition smooth regardless of content length */
    panel.style.maxHeight = panel.scrollHeight + "px";
    item.classList.add("is-open");
  }

  if (accordionItems.length) {
    /* Set the initial state from the markup's aria-expanded values */
    accordionItems.forEach(function (item) {
      const trigger = item.querySelector(".accordion__trigger");
      const isOpen = trigger && trigger.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        openItem(item);
      } else {
        closeItem(item);
      }

      if (trigger) {
        trigger.addEventListener("click", function () {
          const currentlyOpen =
            trigger.getAttribute("aria-expanded") === "true";

          /* One answer open at a time keeps the page calm */
          accordionItems.forEach(function (other) {
            if (other !== item) closeItem(other);
          });

          if (currentlyOpen) {
            closeItem(item);
          } else {
            openItem(item);
          }
        });
      }
    });

    /* Recalculate the open panel's height when the text reflows */
    window.addEventListener("resize", function () {
      const openPanel = document.querySelector(
        ".accordion__trigger[aria-expanded='true']"
      );
      if (!openPanel) return;

      const panel = document.getElementById(
        openPanel.getAttribute("aria-controls")
      );
      if (panel) panel.style.maxHeight = panel.scrollHeight + "px";
    });
  }

  /* ======================================================================
     08. Active navigation link while scrolling
     ====================================================================== */

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      const matches = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", matches);

      if (matches) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if (sections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      /* A narrow band in the middle of the viewport decides the section */
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ======================================================================
     09. Footer year
     ====================================================================== */

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
