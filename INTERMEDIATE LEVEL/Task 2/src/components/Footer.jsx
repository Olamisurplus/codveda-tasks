import { GitHub } from "./Icons.jsx";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="shell foot__row">
        <p className="foot__brand">
          <strong>SkillBridge</strong> · Explore Developers
        </p>
        <p className="foot__note">
          Live data from the{" "}
          <a href="https://docs.github.com/en/rest" target="_blank" rel="noreferrer">
            GitHub REST API
          </a>
          . Unauthenticated requests are rate limited by GitHub.
        </p>
        <a
          className="foot__link"
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
        >
          <GitHub size={16} /> github.com
        </a>
      </div>
    </footer>
  );
}
