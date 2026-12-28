import {
  BriefcaseIcon,
  ChartIcon,
  CodeIcon,
  MegaphoneIcon,
  PaletteIcon,
  RocketIcon,
} from "./Icons.jsx";

/* Maps the `icon` string in data/courses.js to a real component */
const ICONS = {
  code: CodeIcon,
  palette: PaletteIcon,
  chart: ChartIcon,
  megaphone: MegaphoneIcon,
  briefcase: BriefcaseIcon,
  rocket: RocketIcon,
};

export default function CategoryCard({ category }) {
  const IconComponent = ICONS[category.icon] ?? CodeIcon;

  return (
    <li className="category">
      <span className="category__icon" aria-hidden="true">
        <IconComponent size={22} />
      </span>

      <div>
        <h3 className="category__name">{category.name}</h3>
        <p className="category__blurb">{category.blurb}</p>
      </div>

      <p className="category__count">{category.courses} courses</p>
    </li>
  );
}
