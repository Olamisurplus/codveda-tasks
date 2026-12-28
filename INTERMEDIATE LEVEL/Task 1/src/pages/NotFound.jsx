import { Link } from "react-router-dom";

import { ArrowRightIcon, CompassIcon } from "../components/Icons.jsx";

export default function NotFound() {
  return (
    <section className="section lost">
      <div className="shell lost__inner">
        <span className="lost__mark" aria-hidden="true">
          <CompassIcon size={30} />
        </span>
        <p className="lost__code">404</p>
        <h1 className="lost__title">That page took a different bridge.</h1>
        <p className="lost__text">
          The link is broken, the lesson moved, or the address was typed by hand.
          Either way, here are two routes that definitely exist.
        </p>
        <div className="lost__actions">
          <Link className="btn btn--primary" to="/">
            Back to home
            <ArrowRightIcon size={17} />
          </Link>
          <Link className="btn btn--ghost" to="/contact">
            Talk to us
          </Link>
        </div>
      </div>
    </section>
  );
}
