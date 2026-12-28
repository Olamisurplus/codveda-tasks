/** Hand-written SVG icons — no icon library needed. */

function Svg({ size = 20, label, children, ...rest }) {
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

export const Search = (props) => (
  <Svg {...props}>
    <circle cx="10.6" cy="10.6" r="6.4" />
    <path d="M15.4 15.4L20 20" />
  </Svg>
);

export const Cross = (props) => (
  <Svg {...props}>
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
  </Svg>
);

export const Pin = (props) => (
  <Svg {...props}>
    <path d="M12 20.6s6.2-5.3 6.2-10.2A6.2 6.2 0 0 0 5.8 10.4c0 4.9 6.2 10.2 6.2 10.2z" />
    <circle cx="12" cy="10.3" r="2.3" />
  </Svg>
);

export const Briefcase = (props) => (
  <Svg {...props}>
    <rect x="3.5" y="7.5" width="17" height="12" rx="2.2" />
    <path d="M9 7.5V6.1A1.6 1.6 0 0 1 10.6 4.5h2.8A1.6 1.6 0 0 1 15 6.1v1.4M3.5 12.6h17" />
  </Svg>
);

export const Repo = (props) => (
  <Svg {...props}>
    <path d="M5.5 4.5h9.2a2.3 2.3 0 0 1 2.3 2.3v12.7H7.8a2.3 2.3 0 0 1-2.3-2.3z" />
    <path d="M5.5 15.2h11.5M8.4 8h5.4" />
  </Svg>
);

export const Users = (props) => (
  <Svg {...props}>
    <circle cx="9.3" cy="8.6" r="3" />
    <path d="M3.9 19.2c0-2.8 2.4-4.7 5.4-4.7s5.4 1.9 5.4 4.7" />
    <path d="M15.9 6a3 3 0 0 1 0 5.4M17.4 14.8c1.8.7 2.7 2.3 2.7 4.4" />
  </Svg>
);

export const LinkOut = (props) => (
  <Svg {...props}>
    <path d="M7.5 16.5L16.5 7.5" />
    <path d="M9.2 7.5h7.3v7.3" />
  </Svg>
);

export const Warn = (props) => (
  <Svg {...props}>
    <path d="M12 4.4l8.2 14.2H3.8z" />
    <path d="M12 9.6v3.9M12 16.3v.1" />
  </Svg>
);

export const Compass = (props) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M15.1 8.9l-1.9 4.2-4.2 1.9 1.9-4.2z" />
  </Svg>
);

export const GitHub = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    width={props.size || 20}
    height={props.size || 20}
    {...props}
  >
    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.2-3.2 4.4 4.4 0 0 1 .1-3.2s1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.4 4.3 18.4 4.6 18.4 4.6a4.4 4.4 0 0 1 .1 3.2 4.7 4.7 0 0 1 1.2 3.2c0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
  </svg>
);

export const Sparkle = (props) => (
  <Svg {...props}>
    <path d="M12 4l1.7 4.6L18.4 10l-4.7 1.4L12 16l-1.7-4.6L5.6 10l4.7-1.4z" />
    <path d="M18 16.6l.7 1.9 2 .7-2 .7-.7 1.9-.7-1.9-2-.7 2-.7z" />
  </Svg>
);
