/**
 * Hand-written icon set — no icon library, so the bundle stays tiny.
 * Every icon is decorative by default (aria-hidden); pass a `title` only when
 * the icon carries meaning on its own.
 */

function Svg({ size = 20, title, children, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : "true"}
      role={title ? "img" : undefined}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <Svg {...props}>
      <path d="M3.5 7h17M3.5 12h17M3.5 17h11" />
    </Svg>
  );
}

export function CloseIcon(props) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  );
}

export function ArrowRightIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </Svg>
  );
}

export function ArrowUpRightIcon(props) {
  return (
    <Svg {...props}>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </Svg>
  );
}

export function CheckIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4.5 12.5l4.5 4.5L19.5 6.5" />
    </Svg>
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
      <path d="M12 2.6l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.7 6.1 20.8l1.2-6.6L2.5 9.6l6.6-.9z" />
    </svg>
  );
}

export function ClockIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </Svg>
  );
}

export function UsersIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <path d="M16 5.6a3.2 3.2 0 0 1 0 6.2M17.4 14.9c2 .6 3.1 2.3 3.1 4.6" />
    </Svg>
  );
}

export function BookmarkIcon({ filled = false, ...props }) {
  return (
    <Svg {...props} fill={filled ? "currentColor" : "none"}>
      <path d="M6.5 4.5h11a1 1 0 0 1 1 1v14l-6.5-4.4-6.5 4.4v-14a1 1 0 0 1 1-1z" />
    </Svg>
  );
}

export function CompassIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M15.2 8.8l-2 4.4-4.4 2 2-4.4z" />
    </Svg>
  );
}

export function CodeIcon(props) {
  return (
    <Svg {...props}>
      <path d="M9 7.5L4.5 12 9 16.5M15 7.5L19.5 12 15 16.5" />
    </Svg>
  );
}

export function PaletteIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.4 0 2-.9 2-1.9 0-1.6 1-2.1 2.3-2.1H18a2.6 2.6 0 0 0 2.6-2.6A8.6 8.6 0 0 0 12 3.5z" />
      <circle cx="8.6" cy="10.2" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.4" cy="10.2" r="1" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function ChartIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 20h16" />
      <path d="M7 20v-6M12 20V8M17 20v-9" />
    </Svg>
  );
}

export function CubeIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 3.5l7.5 4v9l-7.5 4-7.5-4v-9z" />
      <path d="M4.5 7.5L12 11.5l7.5-4M12 11.5V20" />
    </Svg>
  );
}

export function MegaphoneIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 10.5v3a1.5 1.5 0 0 0 1.5 1.5H8l7 3.5V7L8 10.5H5.5A1.5 1.5 0 0 0 4 12z" />
      <path d="M8 15v3.2A1.8 1.8 0 0 0 11.6 19" />
      <path d="M18 9.2a4 4 0 0 1 0 5.6" />
    </Svg>
  );
}

export function BriefcaseIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
      <path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.5 12.5h17" />
    </Svg>
  );
}

export function MailIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.2" />
      <path d="M3.8 7l8.2 6 8.2-6" />
    </Svg>
  );
}

export function PhoneIcon(props) {
  return (
    <Svg {...props}>
      <path d="M7.2 3.8l2.2-.6 1.6 4-1.9 1.4a11 11 0 0 0 5.9 5.9l1.4-1.9 4 1.6-.6 2.2a2 2 0 0 1-2.2 1.4C10.8 17.2 6.8 13.2 6 7.2a2 2 0 0 1 1.2-3.4z" />
    </Svg>
  );
}

export function PinIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 21s6.5-5.4 6.5-10.4A6.5 6.5 0 0 0 5.5 10.6C5.5 15.6 12 21 12 21z" />
      <circle cx="12" cy="10.4" r="2.4" />
    </Svg>
  );
}

export function QuoteIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      width={props.size || 32}
      height={props.size || 32}
    >
      <path d="M9.6 5.2c-3.4 1.5-5.6 4.4-5.6 8.2 0 3.2 1.8 5.4 4.4 5.4 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.1-1 .2.4-1.9 1.7-3.5 3.4-4.4zm9.2 0c-3.4 1.5-5.6 4.4-5.6 8.2 0 3.2 1.8 5.4 4.4 5.4 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.1-1 .2.4-1.9 1.7-3.5 3.4-4.4z" />
    </svg>
  );
}

export function TwitterIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 4l6.5 8.6L4.3 20M20 4l-6.2 7.6L20 20h-3.6l-3.6-4.7L8.9 20H5.2l6.6-8L5 4h3.7l3.3 4.3z" />
    </Svg>
  );
}

export function LinkedinIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M7.8 10.6v6M7.8 7.6v.1M11.6 16.6v-6M11.6 13.1c0-1.4.9-2.5 2.3-2.5s2.3.9 2.3 2.6v3.4" />
    </Svg>
  );
}

export function InstagramIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function GithubIcon(props) {
  return (
    <Svg {...props}>
      <path d="M9.5 20v-2.6c-3 .6-3.6-1.4-3.6-1.4-.2-.7-.7-1.3-1.3-1.6-1-.7.1-.7.1-.7.8.1 1.4.5 1.8 1.1.9 1.5 2.4 1.1 3 .8.1-.8.5-1.3.9-1.6-2.4-.3-4.4-1.2-4.4-5a4 4 0 0 1 1-2.7 3.7 3.7 0 0 1 .1-2.7s.9-.3 2.9 1a7.7 7.7 0 0 1 4 0c2-1.3 2.9-1 2.9-1a3.7 3.7 0 0 1 .1 2.7 4 4 0 0 1 1 2.7c0 3.8-2 4.7-4.4 5 .5.4.9 1.2.9 2.3V20" />
    </Svg>
  );
}

export const CATEGORY_ICONS = {
  design: PaletteIcon,
  development: CodeIcon,
  data: ChartIcon,
  product: CubeIcon,
  marketing: MegaphoneIcon,
  career: BriefcaseIcon,
  compass: CompassIcon,
};
