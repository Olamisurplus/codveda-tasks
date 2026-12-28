/**
 * SkillBridge mark: a bridge deck carried by two arches, drawn on a small
 * rounded tile. `tone="solid"` for light surfaces, `tone="light"` for the navy
 * footer.
 */
export default function Logo({ size = 34, tone = "solid" }) {
  const solid = tone === "solid";

  return (
    <span className={`mark mark--${tone}`} aria-hidden="true">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          width="40"
          height="40"
          rx="11"
          fill={solid ? "#101B35" : "#FFFFFF"}
          fillOpacity={solid ? 1 : 0.08}
        />
        <path
          d="M9 26.5h22"
          stroke={solid ? "#FFFFFF" : "#FFFFFF"}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M12.5 26.5v-5.2a7.5 7.5 0 0 1 15 0v5.2"
          stroke="#3563E9"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M20 13.8v-3.3"
          stroke={solid ? "#FFFFFF" : "#C9D3EA"}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
