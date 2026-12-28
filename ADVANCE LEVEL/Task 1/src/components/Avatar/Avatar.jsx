import { useState } from "react";

import cx from "../../lib/cx.js";
import "../../styles/tokens.css";
import "./Avatar.css";

/** Derive up to two initials from a display name ("Ada Lovelace" -> "AL"). */
function initialsFrom(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

/* Deterministic tint index per name, so a person keeps the same colour
   everywhere. The colours themselves live in Avatar.css, backed by tokens. */
const TINT_COUNT = 6;

function tintFor(seed = "") {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9973;
  }
  return (hash % TINT_COUNT) + 1;
}

const STATUS_LABEL = {
  online: "Online",
  offline: "Offline",
  busy: "Busy",
  away: "Away",
};

/**
 * User image with initial fallback. If the image fails to load we fall back to
 * initials instead of showing a broken-image icon. The status ring is
 * decorative; its meaning is also exposed as visually hidden text.
 */
export default function Avatar({
  src,
  name = "",
  size = "md",
  shape = "circle",
  status = null,
  className,
  ...rest
}) {
  const [broken, setBroken] = useState(false);
  const showImage = Boolean(src) && !broken;
  const tint = tintFor(name || "DevNest");
  const initials = initialsFrom(name) || "?";

  return (
    <span
      className={cx(
        "dn-avatar",
        `dn-avatar--${size}`,
        `dn-avatar--${shape}`,
        status && "dn-avatar--hasStatus",
        className
      )}
      {...rest}
    >
      {showImage ? (
        <img
          className="dn-avatar__img"
          src={src}
          alt={name || ""}
          loading="lazy"
          onError={() => setBroken(true)}
        />
      ) : (
        <span
          className={cx("dn-avatar__initials", `dn-avatar__tint--${tint}`)}
          aria-hidden={name ? "true" : undefined}
        >
          {initials}
        </span>
      )}

      {name && !showImage ? <span className="dn-srOnly">{name}</span> : null}

      {status ? (
        <>
          <span
            className={cx("dn-avatar__status", `dn-avatar__status--${status}`)}
            aria-hidden="true"
          />
          <span className="dn-srOnly">{STATUS_LABEL[status] || status}</span>
        </>
      ) : null}
    </span>
  );
}
