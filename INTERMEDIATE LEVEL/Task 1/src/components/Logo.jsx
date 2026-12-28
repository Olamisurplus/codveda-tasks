/**
 * TaskFlow mark: a gradient rounded square with a check.
 * Kept as its own component so the navbar and footer stay in sync.
 */
export default function Logo({ size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role="img"
      aria-label="TaskFlow logo"
      focusable="false"
    >
      <defs>
        <linearGradient id="tf-logo-gradient" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#tf-logo-gradient)" />
      <path
        d="M9 16.5l4.8 4.8L23 11"
        fill="none"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
