/**
 * SkillBridge identity mark — a bridge deck on two arches.
 * `tone="light"` is used on the dark footer.
 */
export default function Brand({ size = 36, tone = "dark" }) {
  const light = tone === "light";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="40" height="40" rx="12" fill={light ? "#FFFFFF" : "#101B35"} fillOpacity={light ? 0.1 : 1} />
      <path d="M9.5 26.8h21" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <path
        d="M12.8 26.8v-5.4a7.2 7.2 0 0 1 14.4 0v5.4"
        stroke="#3563E9"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M20 14.2v-3.1" stroke={light ? "#C6D0E6" : "#FFFFFF"} strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}
