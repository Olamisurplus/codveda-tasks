/** Hand-written inline SVG icons — no icon dependency needed. */

function Icon({ size = 20, label, children, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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

export const Menu = (props) => (
  <Icon {...props}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </Icon>
);

export const Cross = (props) => (
  <Icon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
);

export const Arrow = (props) => (
  <Icon {...props}>
    <path d="M4.5 12h14" />
    <path d="M13 6.5l5.5 5.5-5.5 5.5" />
  </Icon>
);

export const Tick = (props) => (
  <Icon {...props}>
    <path d="M5 12.5l4.5 4.5L19 6.5" />
  </Icon>
);

export const Star = ({ size = 14, ...rest }) => (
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
    <path d="M12 2.9l2.8 5.9 6.5.9-4.7 4.5 1.2 6.4L12 17.5l-5.8 3.1 1.2-6.4L2.7 9.7l6.5-.9z" />
  </svg>
);

export const Clock = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="8.3" />
    <path d="M12 7.5V12l3 1.8" />
  </Icon>
);

export const People = (props) => (
  <Icon {...props}>
    <circle cx="9.2" cy="8.6" r="3" />
    <path d="M3.8 19.3c0-2.9 2.4-4.8 5.4-4.8s5.4 1.9 5.4 4.8" />
    <path d="M15.9 5.9a3 3 0 0 1 0 5.5M17.4 14.9c1.9.7 2.8 2.3 2.8 4.4" />
  </Icon>
);

export const Bookmark = ({ filled = false, ...props }) => (
  <Icon {...props} fill={filled ? "currentColor" : "none"}>
    <path d="M6.7 4.5h10.6a.8.8 0 0 1 .8.8v14.2l-6.1-4.2-6.1 4.2V5.3a.8.8 0 0 1 .8-.8z" />
  </Icon>
);

export const Play = ({ size = 14, ...rest }) => (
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
    <path d="M8.6 5.5l9.9 6.5-9.9 6.5z" />
  </svg>
);

export const Design = (props) => (
  <Icon {...props}>
    <path d="M12 3.6c-4.7 0-8.4 3.8-8.4 8.4 0 4.6 3.7 8.4 8.4 8.4 1.4 0 2-.9 2-1.9 0-1.6 1-2.1 2.3-2.1h1.6a2.7 2.7 0 0 0 2.7-2.7c0-5.2-4.2-10.1-8.6-10.1z" />
    <circle cx="8.6" cy="10.3" r="1.05" fill="currentColor" stroke="none" />
    <circle cx="12" cy="7.9" r="1.05" fill="currentColor" stroke="none" />
    <circle cx="15.4" cy="10.3" r="1.05" fill="currentColor" stroke="none" />
  </Icon>
);

export const Code = (props) => (
  <Icon {...props}>
    <path d="M8.7 7.7L4.4 12l4.3 4.3M15.3 7.7L19.6 12l-4.3 4.3" />
    <path d="M13.1 5.8l-2.2 12.4" />
  </Icon>
);

export const Data = (props) => (
  <Icon {...props}>
    <path d="M4 19.4h16" />
    <path d="M7.2 19.4v-5.6M12 19.4V7.9M16.8 19.4v-8.5" />
  </Icon>
);

export const Product = (props) => (
  <Icon {...props}>
    <path d="M12 3.7l7.5 4v8.6L12 20.3l-7.5-4V7.7z" />
    <path d="M4.5 7.7L12 11.7l7.5-4M12 11.7v8.6" />
  </Icon>
);

export const Growth = (props) => (
  <Icon {...props}>
    <path d="M4 17.4l5-5 3.1 3.1L20 8.2" />
    <path d="M15.3 8.2H20v4.7" />
  </Icon>
);

export const Career = (props) => (
  <Icon {...props}>
    <rect x="3.5" y="7.5" width="17" height="12" rx="2.2" />
    <path d="M9 7.5V6.1a1.6 1.6 0 0 1 1.6-1.6h2.8A1.6 1.6 0 0 1 15 6.1v1.4M3.5 12.7h17" />
  </Icon>
);

export const Mentor = (props) => (
  <Icon {...props}>
    <circle cx="9.6" cy="8.6" r="3.1" />
    <path d="M3.9 19.4c0-2.9 2.5-4.9 5.7-4.9 1.1 0 2.2.3 3 .8" />
    <path d="M14.7 17.4l1.9 1.9 4-4.3" />
  </Icon>
);

export const Spark = (props) => (
  <Icon {...props}>
    <path d="M12 4.2l1.6 4.5 4.5 1.5-4.5 1.5L12 16.2l-1.6-4.5L5.9 10.2l4.5-1.5z" />
    <path d="M18 16.8l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
  </Icon>
);

export const Mail = (props) => (
  <Icon {...props}>
    <rect x="3.2" y="5.6" width="17.6" height="12.8" rx="2.3" />
    <path d="M4 7.1l8 5.5 8-5.5" />
  </Icon>
);

export const Phone = (props) => (
  <Icon {...props}>
    <path d="M7.1 4l2.2-.6 1.7 4-2 1.4a11.3 11.3 0 0 0 5.9 5.9l1.4-2 4 1.7-.6 2.2a2 2 0 0 1-2.2 1.4C10.6 17.2 6.8 13.4 6 7.4A2 2 0 0 1 7.1 4z" />
  </Icon>
);

export const Pin = (props) => (
  <Icon {...props}>
    <path d="M12 20.7s6.3-5.4 6.3-10.3A6.3 6.3 0 0 0 5.7 10.4c0 4.9 6.3 10.3 6.3 10.3z" />
    <circle cx="12" cy="10.3" r="2.4" />
  </Icon>
);

export const Quote = ({ size = 28, ...rest }) => (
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
    <path d="M9.4 5.5C6.2 7 4 9.9 4 13.6c0 3 1.8 5.1 4.3 5.1 2.1 0 3.6-1.5 3.6-3.5 0-2-1.4-3.4-3.2-3.4-.3 0-.7 0-.9.2.4-1.9 1.7-3.4 3.3-4.3zm9.2 0c-3.2 1.5-5.4 4.4-5.4 8.1 0 3 1.8 5.1 4.3 5.1 2.1 0 3.6-1.5 3.6-3.5 0-2-1.4-3.4-3.2-3.4-.3 0-.7 0-.9.2.4-1.9 1.7-3.4 3.3-4.3z" />
  </svg>
);

export const X = (props) => (
  <Icon {...props}>
    <path d="M4.3 4.3l6.3 8.4-6.1 7M19.7 4.3l-6 7.4 6 8.1h-3.4l-3.6-4.6-4.2 4.6H5l6.4-7.8-6.1-7.6h3.5l3.4 4.2z" />
  </Icon>
);

export const LinkedIn = (props) => (
  <Icon {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3.2" />
    <path d="M8 11.1v5.4M8 8.1v.1M11.9 16.5v-5.4M11.9 13.2c0-1.4.9-2.5 2.2-2.5 1.4 0 2.3.9 2.3 2.6v3.2" />
  </Icon>
);

export const Instagram = (props) => (
  <Icon {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5.2" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="0.85" fill="currentColor" stroke="none" />
  </Icon>
);

export const GitHub = (props) => (
  <Icon {...props}>
    <path d="M9.5 20.1v-2.5c-2.8.6-3.4-1.4-3.4-1.4-.2-.7-.7-1.2-1.3-1.6-1-.6.1-.6.1-.6.8 0 1.4.5 1.7 1.1.9 1.4 2.3 1 3 .8.1-.8.4-1.3.8-1.6-2.4-.3-4.3-1.2-4.3-4.8a3.8 3.8 0 0 1 1-2.6 3.5 3.5 0 0 1 .1-2.6s.9-.3 2.8 1a7.5 7.5 0 0 1 3.9 0c1.9-1.3 2.8-1 2.8-1a3.5 3.5 0 0 1 .1 2.6 3.8 3.8 0 0 1 1 2.6c0 3.6-2 4.5-4.3 4.8.4.4.8 1.1.8 2.2v3.3" />
  </Icon>
);

export const Sun = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="4.1" />
    <path d="M12 3.2v2M12 18.8v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M3.2 12h2M18.8 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
  </Icon>
);

export const Moon = (props) => (
  <Icon {...props}>
    <path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.6 8.6 0 1 0 10.4 10.4z" />
  </Icon>
);

export const Search = (props) => (
  <Icon {...props}>
    <circle cx="10.6" cy="10.6" r="6.4" />
    <path d="M15.4 15.4L20 20" />
  </Icon>
);

export const Users = (props) => (
  <Icon {...props}>
    <circle cx="9.3" cy="8.6" r="3" />
    <path d="M3.9 19.2c0-2.8 2.4-4.7 5.4-4.7s5.4 1.9 5.4 4.7" />
    <path d="M15.9 6a3 3 0 0 1 0 5.4M17.4 14.8c1.8.7 2.7 2.3 2.7 4.4" />
  </Icon>
);

export const ICON_MAP = {
  design: Design,
  code: Code,
  data: Data,
  product: Product,
  growth: Growth,
  career: Career,
  mentor: Mentor,
  clock: Clock,
  spark: Spark,
};
