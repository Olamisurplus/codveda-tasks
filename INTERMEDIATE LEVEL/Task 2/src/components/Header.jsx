import { GitHub } from "./Icons.jsx";

const LINKS = [
  { href: "#explore", label: "Explore" },
  { href: "#tips", label: "Search tips" },
];

export default function Header() {
  return (
    <header className="topbar">
      <div className="shell topbar__row">
        <a className="brand" href="#top" aria-label="SkillBridge — back to top">
          <svg
            width="36"
            height="36"
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <rect width="40" height="40" rx="13" fill="#3563E9" />
            <path d="M9 26.4h22" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M12.6 26.4v-5.2a7.4 7.4 0 0 1 14.8 0v5.2"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="brand__word">
            Skill<span className="brand__accent">Bridge</span>
          </span>
          <span className="brand__tag">Developers</span>
        </a>

        <nav className="topbar__nav" aria-label="Secondary">
          {LINKS.map((link) => (
            <a className="topbar__link" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
          <a
            className="topbar__link topbar__link--icon"
            href="https://docs.github.com/en/rest"
            target="_blank"
            rel="noreferrer"
          >
            <GitHub size={16} />
            GitHub API
          </a>
        </nav>
      </div>
    </header>
  );
}
