import Brand from "./Brand.jsx";

const COLUMNS = [
  {
    heading: "Learn",
    links: ["Explore courses", "Learning paths", "Free previews", "Certificates"],
  },
  {
    heading: "Company",
    links: ["About SkillBridge", "Mentors", "Careers", "Press kit"],
  },
  {
    heading: "Support",
    links: ["Help centre", "Contact us", "Accessibility", "Community"],
  },
];

export default function Footer() {
  return (
    <footer className="sb-footer" id="footer">
      <div className="container">
        <div className="row g-4 sb-footer__top">
          <div className="col-lg-4">
            <a className="sb-footer__brand" href="#dashboard">
              <Brand tone="light" />
              <span className="sb-brand__word sb-brand__word--light">
                Skill<span className="sb-brand__accentLight">Bridge</span>
              </span>
            </a>
            <p className="sb-footer__text">
              Short, mentor-led courses that end in something you can show. Built for
              people changing the work they do.
            </p>

            <ul className="sb-footer__social" aria-label="Social links">
              {[
                { icon: "bi-twitter-x", label: "SkillBridge on X" },
                { icon: "bi-linkedin", label: "SkillBridge on LinkedIn" },
                { icon: "bi-instagram", label: "SkillBridge on Instagram" },
                { icon: "bi-github", label: "SkillBridge on GitHub" },
              ].map((item) => (
                <li key={item.label}>
                  <a href="#dashboard" aria-label={item.label}>
                    <i className={`bi ${item.icon}`} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-8">
            <div className="row g-4">
              {COLUMNS.map((column) => (
                <div className="col-sm-4" key={column.heading}>
                  <h2 className="sb-footer__heading">{column.heading}</h2>
                  <ul className="sb-footer__list">
                    {column.links.map((link) => (
                      <li key={link}>
                        <a href="#dashboard">{link}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sb-footer__base">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} SkillBridge. Internship demo project — not a real
            business.
          </p>
          <p className="mb-0 sb-footer__meta">
            React · Vite · Bootstrap 5.3 · Bootstrap Icons
          </p>
        </div>
      </div>
    </footer>
  );
}
