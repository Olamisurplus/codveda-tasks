import { Suspense, useEffect, useRef, useState } from "react";

/**
 * Keeps a below-the-fold section out of the first paint.
 *
 * The section's own `<section id>` shell stays in the document so the sidebar,
 * the skip links and the scroll-spy keep working before any JavaScript for that
 * section has been downloaded. The heavy component then arrives when the
 * placeholder comes within `ROOT_MARGIN` of the viewport — far enough ahead
 * that a normal scroll never sees the skeleton.
 *
 * The placeholder reserves `min-height` from CSS (`.demo-deferred[data-section]`)
 * so the swap does not move anything that is already on screen.
 */
const ROOT_MARGIN = "1200px 0px";

export default function DeferredSection({ id, children, label }) {
  const ref = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: ROOT_MARGIN }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="demo-deferred" data-section={id} data-loaded={shouldLoad ? "true" : "false"} ref={ref}>
      {shouldLoad ? (
        <Suspense fallback={<DeferredPlaceholder label={label} />}>{children}</Suspense>
      ) : (
        <DeferredPlaceholder label={label} />
      )}
    </div>
  );
}

function DeferredPlaceholder({ label }) {
  return (
    <div className="demo-skeleton">
      <span className="demo-skeleton__bar" aria-hidden="true" />
      <span className="demo-skeleton__bar demo-skeleton__bar--short" aria-hidden="true" />
      <p className="demo-skeleton__text">Loading {label ?? "section"}…</p>
    </div>
  );
}
