/* Inline SVG icons for the library. Decorative by default: every icon-bearing
   control carries its own accessible name, so icons are aria-hidden. */

function Icon({ size = 16, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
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

export const Search = (props) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.6-3.6" />
  </Icon>
);

export const Cart = (props) => (
  <Icon {...props}>
    <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H6" />
    <circle cx="9.5" cy="20" r="1.4" />
    <circle cx="17.5" cy="20" r="1.4" />
  </Icon>
);

export const Heart = (props) => (
  <Icon {...props}>
    <path d="M12 20s-7.5-4.4-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3c0 5-7.5 9.4-7.5 9.4z" />
  </Icon>
);

export const Star = ({ filled = false, ...props }) => (
  <Icon fill={filled ? "currentColor" : "none"} {...props}>
    <path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9z" />
  </Icon>
);

export const Check = (props) => (
  <Icon {...props}>
    <path d="M20 6L9 17l-5-5" />
  </Icon>
);

export const CheckCircle = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 12.4l2.4 2.4 4.6-5" />
  </Icon>
);

export const Close = (props) => (
  <Icon {...props}>
    <path d="M18 6L6 18M6 6l12 12" />
  </Icon>
);

export const Plus = (props) => (
  <Icon {...props}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

export const Minus = (props) => (
  <Icon {...props}>
    <path d="M5 12h14" />
  </Icon>
);

export const Trash = (props) => (
  <Icon {...props}>
    <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    <path d="M6 7l1 12a2 2 0 0 0 2 1.8h6A2 2 0 0 0 17 19l1-12" />
    <path d="M10 11v6M14 11v6" />
  </Icon>
);

export const ChevronLeft = (props) => (
  <Icon {...props}>
    <path d="M15 5l-7 7 7 7" />
  </Icon>
);

export const ChevronRight = (props) => (
  <Icon {...props}>
    <path d="M9 5l7 7-7 7" />
  </Icon>
);

export const ChevronDown = (props) => (
  <Icon {...props}>
    <path d="M6 9l6 6 6-6" />
  </Icon>
);

export const Menu = (props) => (
  <Icon {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
);

export const ArrowRight = (props) => (
  <Icon {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </Icon>
);

export const Truck = (props) => (
  <Icon {...props}>
    <path d="M2 7h11v9H2z" />
    <path d="M13 11h4.5l3.5 3.4V16h-8" />
    <circle cx="6.5" cy="18" r="1.7" />
    <circle cx="17" cy="18" r="1.7" />
  </Icon>
);

export const Shield = (props) => (
  <Icon {...props}>
    <path d="M12 3l7 3v5.5c0 4.2-2.9 7.8-7 9.5-4.1-1.7-7-5.3-7-9.5V6z" />
    <path d="M9 12l2 2 4-4.2" />
  </Icon>
);

export const Package = (props) => (
  <Icon {...props}>
    <path d="M20 8.5v7L12 20l-8-4.5v-7L12 4z" />
    <path d="M4 8.5l8 4.5 8-4.5M12 13v7" />
  </Icon>
);

export const CreditCard = (props) => (
  <Icon {...props}>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M2.5 10h19M6 15h4" />
  </Icon>
);

export const Info = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </Icon>
);

export const Warning = (props) => (
  <Icon {...props}>
    <path d="M10.3 4.3L2.6 17.6A1.6 1.6 0 0 0 4 20h16a1.6 1.6 0 0 0 1.4-2.4L13.7 4.3a2 2 0 0 0-3.4 0z" />
    <path d="M12 9v4M12 17h.01" />
  </Icon>
);

export const Eye = (props) => (
  <Icon {...props}>
    <path d="M2.5 12S5.8 5.5 12 5.5 21.5 12 21.5 12 18.2 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="3" />
  </Icon>
);

export const EyeOff = (props) => (
  <Icon {...props}>
    <path d="M4 4l16 16" />
    <path d="M9.9 5.1A9.6 9.6 0 0 1 12 4.9c6.2 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3 3.8" />
    <path d="M6.3 7.3A17 17 0 0 0 2.5 11.4s3.3 6.5 9.5 6.5a9.4 9.4 0 0 0 4-.9" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </Icon>
);

export const Zoom = (props) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.6-3.6M11 8.5v5M8.5 11h5" />
  </Icon>
);

export const Bolt = (props) => (
  <Icon {...props}>
    <path d="M13 3L5 13.5h5l-1 7.5 8-10.5h-5z" />
  </Icon>
);
