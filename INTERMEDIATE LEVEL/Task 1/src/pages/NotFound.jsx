import { Link } from "react-router-dom";

import { ArrowRightIcon, SparkleIcon } from "../components/Icons.jsx";

export default function NotFound() {
  return (
    <section className="lost">
      <div className="wrap lost__inner">
        <p className="lost__code" aria-hidden="true">
          404
        </p>
        <h1 className="lost__title">This page is not on the syllabus.</h1>
        <p className="lost__text">
          The link may be old, mistyped, or from a course we have retired. Both
          routes below definitely work.
        </p>

        <div className="lost__actions">
          <Link className="button button--primary" to="/">
            Back to home
            <ArrowRightIcon size={17} />
          </Link>
          <Link className="button button--outline-dark" to="/contact">
            Contact support
          </Link>
        </div>

        <p className="lost__hint">
          <SparkleIcon size={15} />
          Tip: 480 courses are waiting on the home page.
        </p>
      </div>
    </section>
  );
}
