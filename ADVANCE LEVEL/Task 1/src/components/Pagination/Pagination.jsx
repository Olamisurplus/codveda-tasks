import cx from "../../lib/cx.js";
import { ChevronLeft, ChevronRight } from "../../lib/icons.jsx";
import "../../styles/tokens.css";
import "./Pagination.css";

/* Build a page list with at most one ellipsis on each side of the current page. */
function buildPages(page, pageCount, siblingCount) {
  const totalToShow = siblingCount * 2 + 5;
  if (pageCount <= totalToShow) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  const left = Math.max(page - siblingCount, 1);
  const right = Math.min(page + siblingCount, pageCount);
  const pages = [1];

  if (left > 2) pages.push("start-ellipsis");
  for (let index = Math.max(left, 2); index <= Math.min(right, pageCount - 1); index += 1) {
    pages.push(index);
  }
  if (right < pageCount - 1) pages.push("end-ellipsis");
  pages.push(pageCount);

  return pages;
}

/**
 * Page navigation. Rendered as a <nav> with aria-label so it appears in a screen
 * reader's landmark list; the current page uses aria-current="page" rather than
 * a colour-only cue.
 */
export default function Pagination({
  page = 1,
  pageCount = 1,
  onChange,
  siblingCount = 1,
  showFirstLast = false,
  label = "Pagination",
  className,
  ...rest
}) {
  if (pageCount < 1) return null;

  const pages = buildPages(page, pageCount, siblingCount);
  const go = (next) => {
    if (next < 1 || next > pageCount || next === page) return;
    onChange?.(next);
  };

  return (
    <nav className={cx("dn-pagination", className)} aria-label={label} {...rest}>
      <ul className="dn-pagination__list">
        {showFirstLast ? (
          <li>
            <button
              type="button"
              className="dn-pagination__page"
              onClick={() => go(1)}
              disabled={page === 1}
              aria-label="First page"
            >
              <ChevronLeft size={15} />
              <ChevronLeft size={15} style={{ marginLeft: "-8px" }} />
            </button>
          </li>
        ) : null}

        <li>
          <button
            type="button"
            className="dn-pagination__page dn-pagination__page--control"
            onClick={() => go(page - 1)}
            disabled={page === 1}
          >
            <ChevronLeft size={15} />
            <span className="dn-pagination__controlText">Previous</span>
          </button>
        </li>

        {pages.map((entry) =>
          typeof entry === "number" ? (
            <li key={entry}>
              <button
                type="button"
                className={cx(
                  "dn-pagination__page",
                  entry === page && "dn-pagination__page--current"
                )}
                onClick={() => go(entry)}
                aria-current={entry === page ? "page" : undefined}
                aria-label={`Page ${entry}`}
              >
                {entry}
              </button>
            </li>
          ) : (
            <li key={entry} aria-hidden="true">
              <span className="dn-pagination__ellipsis">&hellip;</span>
            </li>
          )
        )}

        <li>
          <button
            type="button"
            className="dn-pagination__page dn-pagination__page--control"
            onClick={() => go(page + 1)}
            disabled={page === pageCount}
          >
            <span className="dn-pagination__controlText">Next</span>
            <ChevronRight size={15} />
          </button>
        </li>

        {showFirstLast ? (
          <li>
            <button
              type="button"
              className="dn-pagination__page"
              onClick={() => go(pageCount)}
              disabled={page === pageCount}
              aria-label="Last page"
            >
              <ChevronRight size={15} />
              <ChevronRight size={15} style={{ marginLeft: "-8px" }} />
            </button>
          </li>
        ) : null}
      </ul>
    </nav>
  );
}
