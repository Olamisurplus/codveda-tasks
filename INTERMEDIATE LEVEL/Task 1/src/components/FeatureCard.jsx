/**
 * Reusable feature card.
 *
 * @param {ReactNode} icon  a Lucide icon element
 * @param {string} title    short feature name
 * @param {string} text     one or two sentences of description
 */
export default function FeatureCard({ icon, title, text }) {
  return (
    <li className="feature">
      <span className="feature__icon" aria-hidden="true">
        {icon}
      </span>
      <h3 className="feature__title">{title}</h3>
      <p className="feature__text">{text}</p>
    </li>
  );
}
