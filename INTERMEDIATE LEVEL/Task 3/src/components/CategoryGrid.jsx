import CategoryCard from "./CategoryCard.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { CATEGORIES, COURSES } from "../data/courses.js";

const countFor = (id) => COURSES.filter((course) => course.category === id).length;

export default function CategoryGrid({ onSelect }) {
  return (
    <section className="sb-section" id="categories" aria-labelledby="categories-title">
      <div className="container">
        <SectionHeading
          id="categories-title"
          eyebrow="Browse by track"
          title="Categories"
          text="Six tracks, each built around the work people actually get hired to do."
        />

        <div className="row g-4">
          {CATEGORIES.map((category) => (
            <div className="col-sm-6 col-lg-4" key={category.id}>
              <CategoryCard
                category={category}
                count={countFor(category.id)}
                onSelect={onSelect}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
