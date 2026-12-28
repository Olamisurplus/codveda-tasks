/**
 * Inline SVG icon set — written by hand so the project needs no icon package.
 * Icons are decorative (aria-hidden) unless a `label` is passed.
 */

function Base({ size = 20, label, children, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={label ? undefined : "true"}
      role={label ? "img" : undefined}
      focusable="false"
      {...rest}
    >
      {label ? <title>{label}</title> : null}
      {children}
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <Base {...props}>
      <path d="M4 7.5h16M4 12h16M4 16.5h10" />
    </Base>
  );
}

export function CloseIcon(props) {
  return (
    <Base {...props}>
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </Base>
  );
}

export function ArrowRightIcon(props) {
  return (
    <Base {...props}>
      <path d="M4.5 12h14" />
      <path d="M13 6.5l5.5 5.5-5.5 5.5" />
    </Base>
  );
}

export function ArrowUpRightIcon(props) {
  return (
    <Base {...props}>
      <path d="M7 17L17 7" />
      <path d="M8.5 7H17v8.5" />
    </Base>
  );
}

export function CheckIcon(props) {
  return (
    <Base {...props}>
      <path d="M5 12.5l4.5 4.5L19 6.5" />
    </Base>
  );
}

export function StarIcon({ size = 14, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d="M12 2.8l2.85 6.03 6.6.87-4.83 4.57 1.2 6.53L12 17.6l-5.82 3.2 1.2-6.53L2.55 9.7l6.6-.87z" />
    </svg>
  );
}

export function ClockIcon(props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.4V12l3.1 1.9" />
    </Base>
  );
}

export function UsersIcon(props) {
  return (
    <Base {...props}>
      <circle cx="9.2" cy="8.6" r="3.1" />
      <path d="M3.6 19.4c0-2.9 2.5-4.9 5.6-4.9s5.6 2 5.6 4.9" />
      <path d="M16.1 5.8a3.1 3.1 0 0 1 0 5.7M17.5 14.9c2 .7 3 2.4 3 4.5" />
    </Base>
  );
}

export function BookmarkIcon({ filled = false, ...props }) {
  return (
    <Base {...props} fill={filled ? "currentColor" : "none"}>
      <path d="M6.6 4.4h10.8a.9.9 0 0 1 .9.9v14.3l-6.3-4.3-6.3 4.3V5.3a.9.9 0 0 1 .9-.9z" />
    </Base>
  );
}

export function PlayIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      width={props.size || 16}
      height={props.size || 16}
    >
      <path d="M8.5 5.4l10 6.6-10 6.6z" />
    </svg>
  );
}

export function DesignIcon(props) {
  return (
    <Base {...props}>
      <path d="M12 3.6c-4.7 0-8.4 3.7-8.4 8.3 0 4.7 3.7 8.5 8.4 8.5 1.4 0 2-.9 2-1.9 0-1.6 1-2.2 2.4-2.2h1.6a2.7 2.7 0 0 0 2.7-2.7c0-5.1-4.2-10-8.7-10z" />
      <circle cx="8.5" cy="10.4" r="1.05" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7.9" r="1.05" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="10.4" r="1.05" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function CodeIcon(props) {
  return (
    <Base {...props}>
      <path d="M8.8 7.6L4.4 12l4.4 4.4M15.2 7.6L19.6 12l-4.4 4.4" />
      <path d="M13.2 5.6l-2.4 12.8" />
    </Base>
  );
}

export function DataIcon(props) {
  return (
    <Base {...props}>
      <path d="M4 19.5h16" />
      <path d="M7.2 19.5v-5.8M12 19.5V7.8M16.8 19.5v-8.6" />
    </Base>
  );
}

export function ProductIcon(props) {
  return (
    <Base {...props}>
      <path d="M12 3.6l7.6 4.1v8.6L12 20.4l-7.6-4.1V7.7z" />
      <path d="M4.4 7.7L12 11.8l7.6-4.1M12 11.8v8.6" />
    </Base>
  );
}

export function GrowthIcon(props) {
  return (
    <Base {...props}>
      <path d="M4 17.5l5-5 3.2 3.2L20 8" />
      <path d="M15.4 8H20v4.6" />
    </Base>
  );
}

export function CareerIcon(props) {
  return (
    <Base {...props}>
      <rect x="3.4" y="7.4" width="17.2" height="12.2" rx="2.2" />
      <path d="M9 7.4V6a1.6 1.6 0 0 1 1.6-1.6h2.8A1.6 1.6 0 0 1 15 6v1.4M3.4 12.6h17.2" />
    </Base>
  );
}

export function MentorIcon(props) {
  return (
    <Base {...props}>
      <circle cx="9.5" cy="8.5" r="3.2" />
      <path d="M3.8 19.6c0-3 2.6-5.1 5.7-5.1 1.2 0 2.3.3 3.2.9" />
      <path d="M14.6 17.5l1.9 1.9 4-4.4" />
    </Base>
  );
}

export function SprintIcon(props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.3" />
      <path d="M12 7.6V12l3.4 2" />
      <path d="M12 3.7v1.4M20.3 12h-1.4M12 20.3v-1.4M3.7 12h1.4" />
    </Base>
  );
}

export function SparkleIcon(props) {
  return (
    <Base {...props}>
      <path d="M12 4l1.7 4.6L18.5 10l-4.8 1.4L12 16l-1.7-4.6L5.5 10l4.8-1.4z" />
      <path d="M18 16.5l.8 2.1 2.2.7-2.2.7-.8 2.1-.8-2.1-2.2-.7 2.2-.7z" />
    </Base>
  );
}

export function MailIcon(props) {
  return (
    <Base {...props}>
      <rect x="3.2" y="5.6" width="17.6" height="12.8" rx="2.3" />
      <path d="M4 7l8 5.6L20 7" />
    </Base>
  );
}

export function PhoneIcon(props) {
  return (
    <Base {...props}>
      <path d="M7.1 3.9l2.3-.6 1.7 4.1-2 1.4a11.4 11.4 0 0 0 5.9 5.9l1.4-2 4.1 1.7-.6 2.3a2 2 0 0 1-2.3 1.4C10.6 17.3 6.7 13.4 5.8 7.3a2 2 0 0 1 1.3-3.4z" />
    </Base>
  );
}

export function PinIcon(props) {
  return (
    <Base {...props}>
      <path d="M12 20.8s6.4-5.5 6.4-10.4A6.4 6.4 0 0 0 5.6 10.4c0 4.9 6.4 10.4 6.4 10.4z" />
      <circle cx="12" cy="10.4" r="2.4" />
    </Base>
  );
}

export function QuoteIcon({ size = 30, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d="M9.4 5.4C6.2 6.9 4 9.8 4 13.5c0 3.1 1.8 5.2 4.3 5.2 2.1 0 3.7-1.5 3.7-3.6 0-2-1.4-3.4-3.2-3.4-.4 0-.7.1-1 .2.4-1.9 1.7-3.4 3.3-4.3zm9.2 0c-3.2 1.5-5.4 4.4-5.4 8.1 0 3.1 1.8 5.2 4.3 5.2 2.1 0 3.7-1.5 3.7-3.6 0-2-1.4-3.4-3.2-3.4-.4 0-.7.1-1 .2.4-1.9 1.7-3.4 3.3-4.3z" />
    </svg>
  );
}

export function TwitterIcon(props) {
  return (
    <Base {...props}>
      <path d="M4.2 4.2l6.4 8.5-6.2 7.1M19.8 4.2l-6.1 7.5 6.1 8.1h-3.5l-3.6-4.6-4.3 4.6H4.9l6.5-7.9-6.2-7.7h3.6l3.4 4.3z" />
    </Base>
  );
}

export function LinkedinIcon(props) {
  return (
    <Base {...props}>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="3.2" />
      <path d="M7.9 11v5.6M7.9 8v.1M11.8 16.6V11M11.8 13.2c0-1.4.9-2.5 2.3-2.5 1.4 0 2.3.9 2.3 2.6v3.3" />
    </Base>
  );
}

export function InstagramIcon(props) {
  return (
    <Base {...props}>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.1" cy="6.9" r="0.85" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function GithubIcon(props) {
  return (
    <Base {...props}>
      <path d="M9.4 20.2v-2.5c-2.9.6-3.5-1.4-3.5-1.4-.2-.7-.7-1.3-1.3-1.6-1-.7.1-.7.1-.7.8 0 1.4.5 1.8 1.1.9 1.4 2.3 1 3 .8.1-.8.4-1.3.8-1.6-2.4-.3-4.3-1.2-4.3-4.9a3.9 3.9 0 0 1 1-2.6 3.6 3.6 0 0 1 .1-2.7s.9-.3 2.8 1a7.6 7.6 0 0 1 4 0c1.9-1.3 2.8-1 2.8-1a3.6 3.6 0 0 1 .1 2.7 3.9 3.9 0 0 1 1 2.6c0 3.7-2 4.6-4.3 4.9.4.4.8 1.1.8 2.2v3.4" />
    </Base>
  );
}

export const ICONS = {
  design: DesignIcon,
  code: CodeIcon,
  data: DataIcon,
  product: ProductIcon,
  growth: GrowthIcon,
  career: CareerIcon,
  mentor: MentorIcon,
  sprint: SprintIcon,
  sparkle: SparkleIcon,
};
