/** The SkillBridge bridge mark, used in the navigation and the footer. */
export default function Brand({ size = 36, tone = "blue" }) {
  const fill = tone === "light" ? "#FFFFFF" : "#3563E9";
  const ink = tone === "light" ? "#101B35" : "#FFFFFF";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="brand__mark"
    >
      <rect width="40" height="40" rx="13" fill={fill} />
      <path d="M9 26.4h22" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M12.6 26.4v-5.2a7.4 7.4 0 0 1 14.8 0v5.2"
        stroke={ink}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
