/** SkillBridge mark: a bridge arch inside a rounded tile. */
export default function Brand({ size = 36, tone = "blue" }) {
  const bg = tone === "blue" ? "#3563E9" : tone === "light" ? "rgba(255,255,255,0.12)" : "#101B35";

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
      <rect width="40" height="40" rx="13" fill={bg} />
      <path d="M9 26.4h22" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M12.6 26.4v-5.2a7.4 7.4 0 0 1 14.8 0v5.2"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
