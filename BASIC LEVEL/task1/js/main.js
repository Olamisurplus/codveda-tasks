/* ==========================================================================
   Lumo — landing page interactions
   Codveda Frontend Internship · Basic Level · Task 1

   Contents
   1. Mobile navigation toggle (with Escape + resize handling)
   2. Sticky header shadow on scroll
   3. Scroll-reveal animations (IntersectionObserver)
   4. Animated stat counters
   5. Active nav link highlighting
   6. Sign-up form validation
   7. Footer year
   ========================================================================== */

(function () {
  "use strict";

  /* Respect the user's motion preference throughout */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------------------------------------------------------------------
     1. Mobile navigation
     -------------------------------------------------------------------- */
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("primary-nav");
  const navLinks = nav ? Array.from(nav.querySelectorAll("a")) : [];

  function setNav(open) {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });

    /* Close the menu after tapping a link (mobile UX) */
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });

    /* Escape closes the menu and returns focus to the button */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setNav(false);
        navToggle.focus();
      }
    });

    /* Always reset the menu when crossing into the desktop layout */
    const desktopQuery = window.matchMedia("(min-width: 900px)");
    const handleBreakpoint = function (event) {
      if (event.matches) setNav(false);
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleBreakpoint);
    } else {
      desktopQuery.addListener(handleBreakpoint); // legacy Safari
    }
  }

  /* ---------------------------------------------------------------------
     2. Header shadow once the page is scrolled
     -------------------------------------------------------------------- */
  const header = document.getElementById("site-header");

  function syncHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  /* ---------------------------------------------------------------------
     3. Scroll-reveal animations
     -------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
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
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------------------------------------------------------------------
     4. Animated stat counters
     -------------------------------------------------------------------- */
  const counters = document.querySelectorAll("[data-count-to]");

  function animateCounter(el) {
    const target = Number(el.dataset.countTo) || 0;
    const suffix = el.dataset.suffix || "";

    if (prefersReducedMotion) {
      el.textContent = target.toLocaleString() + suffix;
      return;
    }

    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      /* easeOutCubic for a softer landing */
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    }

    requestAnimationFrame(tick);
  }

  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
    } else {
      const counterObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.6 }
      );

      counters.forEach(function (el) {
        counterObserver.observe(el);
      });
    }
  }

  /* ---------------------------------------------------------------------
     5. Highlight the nav link for the section in view
     -------------------------------------------------------------------- */
  const sections = document.querySelectorAll("main section[id]");
  const topLevelLinks = Array.from(
    document.querySelectorAll('.nav__link[href^="#"]')
  );

  if (sections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          const id = entry.target.getAttribute("id");

          topLevelLinks.forEach(function (link) {
            const isMatch = link.getAttribute("href") === "#" + id;
            link.classList.toggle("is-active", isMatch);

            if (isMatch) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      /* A band across the middle of the viewport decides the "current" section */
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------------------------------------------------------------------
     6. Sign-up form validation (demo only — nothing is sent anywhere)
     -------------------------------------------------------------------- */
  const form = document.getElementById("signup-form");
  const emailInput = document.getElementById("email");
  const formStatus = document.getElementById("form-status");

  if (form && emailInput && formStatus) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const value = emailInput.value.trim();
      const looksValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

      if (!value) {
        formStatus.textContent = "Please enter your work email.";
        formStatus.classList.add("is-error");
        emailInput.setAttribute("aria-invalid", "true");
        emailInput.focus();
        return;
      }

      if (!looksValid) {
        formStatus.textContent = "That email doesn't look right — try again.";
        formStatus.classList.add("is-error");
        emailInput.setAttribute("aria-invalid", "true");
        emailInput.focus();
        return;
      }

      formStatus.classList.remove("is-error");
      emailInput.removeAttribute("aria-invalid");
      formStatus.textContent =
        "Thanks — check " + value + " for your invite link.";
      form.reset();
    });
  }

  /* ---------------------------------------------------------------------
     7. Footer year
     -------------------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
