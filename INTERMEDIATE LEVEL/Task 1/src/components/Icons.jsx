/**
 * Small inline icon set.
 *
 * Written by hand (instead of pulling in an icon library) so the project keeps
 * only three runtime dependencies: react, react-dom and react-router-dom.
 * Every icon inherits `currentColor` and is hidden from screen readers —
 * pass an aria-label to the surrounding button if the icon is the only label.
 */

function Icon({ size = 20, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

/* ---------- Navigation ---------- */
export const MenuIcon = (props) => (
  <Icon {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
);

export const CloseIcon = (props) => (
  <Icon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
);

export const ArrowRightIcon = (props) => (
  <Icon {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </Icon>
);

export const CheckIcon = (props) => (
  <Icon {...props}>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </Icon>
);

/* ---------- Meta ---------- */
export const StarIcon = (props) => (
  <Icon {...props} fill="currentColor" stroke="none">
    <path d="M12 3.6l2.5 5.1 5.6.7-4.1 3.9 1.1 5.5L12 16l-5.1 2.8 1.1-5.5L4 9.4l5.6-.7L12 3.6z" />
  </Icon>
);

export const ClockIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="8.2" />
    <path d="M12 7.6V12l3 1.8" />
  </Icon>
);

export const UsersIcon = (props) => (
  <Icon {...props}>
    <circle cx="9" cy="8.4" r="3.2" />
    <path d="M3.2 20c0-3.2 2.6-5.4 5.8-5.4s5.8 2.2 5.8 5.4" />
    <path d="M16 8.8a2.6 2.6 0 100-5.2M16.4 14.8c2.3.4 4 2.3 4 5" />
  </Icon>
);

export const BookmarkIcon = ({ filled = false, ...props }) => (
  <Icon {...props} fill={filled ? "currentColor" : "none"}>
    <path d="M6.5 4.5h11a1 1 0 011 1v14l-6.5-4-6.5 4v-14a1 1 0 011-1z" />
  </Icon>
);

export const PlayIcon = (props) => (
  <Icon {...props} fill="currentColor" stroke="none">
    <path d="M8 5.5v13l10-6.5-10-6.5z" />
  </Icon>
);

/* ---------- Categories ---------- */
export const CodeIcon = (props) => (
  <Icon {...props}>
    <path d="M9 7.5L4.5 12 9 16.5M15 7.5L19.5 12 15 16.5" />
  </Icon>
);

export const PaletteIcon = (props) => (
  <Icon {...props}>
    <path d="M12 3.8a8.2 8.2 0 100 16.4c1.3 0 1.9-.9 1.9-1.8 0-1.6-1.4-1.9-1.4-3.1 0-.9.8-1.6 1.8-1.6h1.5c2.1 0 3.2-1.4 3.2-3.1 0-3.7-3.2-6.8-9-6.8z" />
    <circle cx="8.4" cy="10" r="1" fill="currentColor" stroke="none" />
    <circle cx="11.6" cy="7.6" r="1" fill="currentColor" stroke="none" />
    <circle cx="15.2" cy="9" r="1" fill="currentColor" stroke="none" />
  </Icon>
);

export const ChartIcon = (props) => (
  <Icon {...props}>
    <path d="M4 19.2V13m5.3 6.2V8.6m5.3 10.6v-7.4M20 19.2V5.2" />
  </Icon>
);

export const MegaphoneIcon = (props) => (
  <Icon {...props}>
    <path d="M4 10.5v3a1.5 1.5 0 001.5 1.5H8l7 4V6.5l-7 4H5.5A1.5 1.5 0 004 12z" />
    <path d="M18.5 9a4 4 0 010 6" />
  </Icon>
);

export const BriefcaseIcon = (props) => (
  <Icon {...props}>
    <rect x="3.4" y="7.6" width="17.2" height="12" rx="2.4" />
    <path d="M9 7.6V6a1.6 1.6 0 011.6-1.6h2.8A1.6 1.6 0 0115 6v1.6M3.4 12.4h17.2" />
  </Icon>
);

export const RocketIcon = (props) => (
  <Icon {...props}>
    <path d="M12 3.4c3.4 1.6 5.4 5 5.4 9l-2.7 2.7H9.3L6.6 12.4c0-4 2-7.4 5.4-9z" />
    <circle cx="12" cy="9.6" r="2" />
    <path d="M9.3 15.1L7.4 19l3.2-1.3M14.7 15.1L16.6 19l-3.2-1.3" />
  </Icon>
);

/* ---------- Contact & social ---------- */
export const MailIcon = (props) => (
  <Icon {...props}>
    <rect x="3.4" y="5.6" width="17.2" height="12.8" rx="2.4" />
    <path d="M4.6 7.4l7.4 5.4 7.4-5.4" />
  </Icon>
);

export const PhoneIcon = (props) => (
  <Icon {...props}>
    <path d="M8.2 4.5H5.8c-.9 0-1.6.8-1.5 1.7.3 3.4 1.7 6.5 3.9 8.8 2.3 2.2 5.4 3.6 8.8 3.9.9.1 1.7-.6 1.7-1.5v-2.4l-4-1.4-1.6 1.9a13 13 0 01-5.3-5.3l1.9-1.6-1.5-4.1z" />
  </Icon>
);

export const MapPinIcon = (props) => (
  <Icon {...props}>
    <path d="M12 21c4-4.4 6-7.6 6-10a6 6 0 10-12 0c0 2.4 2 5.6 6 10z" />
    <circle cx="12" cy="10.8" r="2.2" />
  </Icon>
);

export const TwitterIcon = (props) => (
  <Icon {...props} fill="currentColor" stroke="none">
    <path d="M4 4l7 8.5L4.5 20h2.4l5.2-6.1L16.8 20H20l-7.3-8.9L19.4 4H17l-4.8 5.6L8.2 4H4z" />
  </Icon>
);

export const LinkedinIcon = (props) => (
  <Icon {...props} fill="currentColor" stroke="none">
    <path d="M6.5 8.8H3.7V20h2.8V8.8zM5.1 3.6a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zM20.3 13.6c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5.9-2.9 1.6V8.8h-2.8V20h2.8v-6c0-1.4.7-2.2 1.8-2.2s1.9.8 1.9 2.2v6h2.9v-6.4z" />
  </Icon>
);

export const InstagramIcon = (props) => (
  <Icon {...props}>
    <rect x="4" y="4" width="16" height="16" rx="4.6" />
    <circle cx="12" cy="12" r="3.5" />
    <circle cx="16.6" cy="7.4" r="1" fill="currentColor" stroke="none" />
  </Icon>
);

export const GithubIcon = (props) => (
  <Icon {...props} fill="currentColor" stroke="none">
    <path d="M12 3a9 9 0 00-2.8 17.5c.4.1.6-.2.6-.5v-1.9c-2.5.5-3-1.2-3-1.2-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.3-2-.2-4.1-1-4.1-4.5 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.3 0 0 .8-.3 2.5.9a8.6 8.6 0 014.6 0c1.7-1.2 2.5-.9 2.5-.9.5 1.2.2 2.1.1 2.3.6.6.9 1.4.9 2.4 0 3.5-2.1 4.3-4.1 4.5.3.3.6.9.6 1.8v2.6c0 .3.2.6.6.5A9 9 0 0012 3z" />
  </Icon>
);
