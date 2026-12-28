import { useState } from "react";

import { Briefcase, LinkOut, Pin, Repo, Users } from "./Icons.jsx";

const number = new Intl.NumberFormat("en", { notation: "compact" });

function stat(value) {
  if (value === null || value === undefined) return "—";
  return number.format(value);
}

export default function DeveloperCard({ developer }) {
  const [imageFailed, setImageFailed] = useState(false);

  const displayName = developer.name || developer.login;
  const initials = (developer.name || developer.login)
    .split(/[\s-]+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return (
    <article className="dev">
      <div className="dev__head">
        {imageFailed ? (
          <span className="dev__avatar dev__avatar--fallback" aria-hidden="true">
            {initials}
          </span>
        ) : (
          <img
            className="dev__avatar"
            src={developer.avatarUrl}
            alt={`${displayName} on GitHub`}
            width="64"
            height="64"
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        )}

        <div className="dev__id">
          <h3 className="dev__name">{displayName}</h3>
          <p className="dev__login">@{developer.login}</p>
        </div>
      </div>

      <p className={`dev__bio${developer.bio ? "" : " dev__bio--empty"}`}>
        {developer.bio || "No bio on GitHub yet."}
      </p>

      <ul className="dev__meta">
        {developer.location ? (
          <li>
            <Pin size={14} />
            {developer.location}
          </li>
        ) : null}
        {developer.company ? (
          <li>
            <Briefcase size={14} />
            {developer.company}
          </li>
        ) : null}
      </ul>

      <dl className="dev__stats">
        <div className="dev__stat">
          <dt>
            <Repo size={14} />
            Repos
          </dt>
          <dd>{stat(developer.repos)}</dd>
        </div>
        <div className="dev__stat">
          <dt>
            <Users size={14} />
            Followers
          </dt>
          <dd>{stat(developer.followers)}</dd>
        </div>
        <div className="dev__stat">
          <dt>Following</dt>
          <dd>{stat(developer.following)}</dd>
        </div>
      </dl>

      <a
        className="dev__link"
        href={developer.profileUrl}
        target="_blank"
        rel="noreferrer"
      >
        View GitHub profile
        <LinkOut size={15} />
      </a>
    </article>
  );
}
