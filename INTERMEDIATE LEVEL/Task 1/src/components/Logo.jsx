/**
 * SkillBridge mark — a bridge arch with a horizon line.
 * Gradient version is used in the navbar, flat version in the footer.
 */
export default function Logo({ size = 34, variant = "gradient" }) {
  const gradientId = "sb-logo-gradient";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role="img"
      aria-label="SkillBridge logo"
      focusable="false"
    >
      {variant === "gradient" && (
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="40" y2="40">
            <stop offset="0%" stopColor="#3563E9" />
            <stop offset="100%" stopColor="#6E8BFF" />
          </linearGradient>
        </defs>
      )}

      <rect
        width="40"
        height="40"
        rx="11"
        fill={variant === "gradient" ? `url(#${gradientId})` : "#EEF0FF"}
      />

      <g
        fill="none"
        stroke={variant === "gradient" ? "#fff" : "#3563E9"}
        strokeWidth="2.6"
        strokeLinecap="round"
      >
        <path d="M10 26c0-5.5 4.5-10 10-10s10 4.5 10 10" />
        <path d="M8 26h24" />
        <path d="M20 16v10" strokeWidth="2" />
      </g>
    </svg>
  );
}
