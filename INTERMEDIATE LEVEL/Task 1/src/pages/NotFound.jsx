import { Link } from "react-router-dom";

import { ArrowRightIcon } from "../components/Icons.jsx";

/** Custom 404 for any route React Router cannot match. */
export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container notfound__inner">
        <p className="notfound__code">404</p>
        <h1 className="notfound__title">This lesson isn't on the curriculum</h1>
        <p className="notfound__text">
          The page you were looking for has moved, or it never existed. Let's get
          you back to something useful.
        </p>

        <div className="notfound__actions">
          <Link to="/" className="btn btn--primary btn--lg">
            Back to home
          </Link>
          <Link to="/contact" className="btn btn--ghost btn--lg">
            Contact support
            <ArrowRightIcon size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
