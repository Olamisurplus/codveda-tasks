import cx from "../../lib/cx.js";
import "../../styles/tokens.css";
import "./Card.css";

const PADDING = { none: null, sm: "dn-card--padSm", md: null, lg: "dn-card--padLg" };

/**
 * Surface container for grouped content. Pass `href` to turn the whole card
 * into a single link target (the accessible pattern for clickable cards),
 * or `interactive` for hover elevation on a non-link card.
 */
export default function Card({
  children,
  title,
  subtitle,
  eyebrow,
  media = null,
  footer = null,
  action = null,
  variant = "elevated",
  padding = "md",
  interactive = false,
  href,
  className,
  ...rest
}) {
  const Tag = href ? "a" : "div";
  const Wrapper = href ? "article" : "div";
  const hasHeader = title || subtitle || eyebrow || action;

  return (
    <Wrapper className={cx("dn-cardWrap", className)}>
      <Tag
        className={cx(
          "dn-card",
          `dn-card--${variant}`,
          PADDING[padding] || null,
          (interactive || href) && "dn-card--interactive"
        )}
        href={href}
        {...rest}
      >
        {media ? <div className="dn-card__media">{media}</div> : null}

        <div className="dn-card__body">
          {hasHeader ? (
            <header className="dn-card__header">
              <div>
                {eyebrow ? <p className="dn-card__eyebrow">{eyebrow}</p> : null}
                {title ? <h3 className="dn-card__title">{title}</h3> : null}
                {subtitle ? <p className="dn-card__subtitle">{subtitle}</p> : null}
              </div>
              {action ? <div className="dn-card__action">{action}</div> : null}
            </header>
          ) : null}

          {children ? <div className="dn-card__content">{children}</div> : null}
        </div>

        {footer ? <footer className="dn-card__footer">{footer}</footer> : null}
      </Tag>
    </Wrapper>
  );
}
