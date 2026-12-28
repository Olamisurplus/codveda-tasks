import { Fragment } from "react";

import cx from "../../lib/cx.js";
import { ChevronRight } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./Breadcrumbs.css";

/**
 * Breadcrumb trail inside a <nav aria-label="Breadcrumb">, with the current page
 * marked aria-current="page" and not linked. Long trails collapse in the middle
 * (`maxItems`) so the bar cannot wrap into three lines on a phone.
 */
export default function Breadcrumbs({
  items = [],
  maxItems = 0,
  label = "Breadcrumb",
  size = "md",
  className,
  ...rest
}) {
  if (!items.length) return null;

  const collapse = maxItems > 0 && items.length > maxItems;
  const visible = collapse
    ? [items[0], { ellipsis: true, label: "…" }, ...items.slice(-(maxItems - 1))]
    : items;

  return (
    <nav className={cx("sg-breadcrumbs", `sg-breadcrumbs--${size}`, className)} aria-label={label} {...rest}>
      <ol className="sg-breadcrumbs__list">
        {visible.map((item, index) => {
          const isLast = index === visible.length - 1;
          return (
            <Fragment key={`${item.label}-${index}`}>
              <li className="sg-breadcrumbs__item">
                {item.ellipsis ? (
                  <span className="sg-breadcrumbs__ellipsis" aria-hidden="true">
                    {item.label}
                  </span>
                ) : isLast || item.current ? (
                  <span className="sg-breadcrumbs__current" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <a className="sg-breadcrumbs__link" href={item.href || "#"}>
                    {item.label}
                  </a>
                )}
              </li>
              {!isLast ? (
                <li className="sg-breadcrumbs__sep" aria-hidden="true">
                  <ChevronRight size={13} />
                </li>
              ) : null}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
