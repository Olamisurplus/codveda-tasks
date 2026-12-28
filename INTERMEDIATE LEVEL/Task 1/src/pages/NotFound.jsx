import { Link } from "react-router-dom";

import { Arrow, Spark } from "../components/Icons.jsx";

export default function NotFound() {
  return (
    <section className="missing">
      <div className="shell missing__inner">
        <span className="missing__icon" aria-hidden="true">
          <Spark size={26} />
        </span>
        <p className="missing__code" aria-hidden="true">
          404
        </p>
        <h1 className="missing__title">This lesson is not on the curriculum.</h1>
        <p className="missing__text">
          The link may be old or mistyped. Both routes below are definitely live.
        </p>
        <div className="missing__actions">
          <Link className="btn btn--primary" to="/">
            Back to home
            <Arrow size={17} />
          </Link>
          <Link className="btn btn--outline" to="/contact">
            Contact support
          </Link>
        </div>
      </div>
    </section>
  );
}
