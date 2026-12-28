import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

/** Custom 404 page for any route React Router cannot match. */
export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container notfound__inner">
        <p className="notfound__code text-gradient">404</p>

        <h1 className="notfound__title">This page took the day off</h1>
        <p className="notfound__text">
          The page you're looking for doesn't exist, or it moved somewhere else.
          Let's get you back to familiar ground.
        </p>

        <div className="notfound__actions">
          <Link to="/" className="btn btn--primary btn--lg">
            <ArrowLeft size={18} aria-hidden="true" />
            Back to home
          </Link>
          <Link to="/contact" className="btn btn--ghost btn--lg">
            <Compass size={18} aria-hidden="true" />
            Contact support
          </Link>
        </div>
      </div>
    </section>
  );
}
