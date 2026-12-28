import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Navbar from "./components/Navbar.jsx";
import WelcomeBanner from "./components/WelcomeBanner.jsx";
import StatCard from "./components/StatCard.jsx";
import MyLearning from "./components/MyLearning.jsx";
import ExploreCourses from "./components/ExploreCourses.jsx";
import CategoryGrid from "./components/CategoryGrid.jsx";
import CourseModal from "./components/CourseModal.jsx";
import Footer from "./components/Footer.jsx";
import SectionHeading from "./components/SectionHeading.jsx";
import { COURSES, STATS, enrolledCourses, inProgress } from "./data/courses.js";
import useTheme from "./hooks/useTheme.js";

const SECTION_IDS = ["dashboard", "learning", "explore", "categories"];

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target && typeof target.scrollIntoView === "function") {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState("dashboard");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState(null);
  const noticeTimer = useRef(null);

  const flash = useCallback((message) => {
    setNotice(message);
    clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 6000);
  }, []);

  useEffect(() => () => clearTimeout(noticeTimer.current), []);

  /* Highlight the nav item for whichever section is on screen. */
  useEffect(() => {
    if (typeof window.IntersectionObserver !== "function") return undefined;

    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const navigate = useCallback((id) => {
    setActive(id);
    scrollToSection(id);
  }, []);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();

    return COURSES.filter((course) => {
      const matchesCategory = category === "all" || course.category === category;
      const matchesLevel = level === "all" || course.level === level;
      const matchesTerm =
        !term ||
        `${course.title} ${course.instructor} ${course.summary} ${course.level}`
          .toLowerCase()
          .includes(term);

      return matchesCategory && matchesLevel && matchesTerm;
    });
  }, [query, category, level]);

  const clearFilters = useCallback(() => {
    setQuery("");
    setCategory("all");
    setLevel("all");
  }, []);

  const browseCategory = useCallback(
    (id) => {
      setCategory(id);
      setLevel("all");
      setQuery("");
      scrollToSection("explore");
      setActive("explore");
    },
    []
  );

  const openCourse = useCallback((course) => setSelected(course), []);
  const closeCourse = useCallback(() => setSelected(null), []);

  const handleContinue = useCallback(
    (course) => {
      const lesson = Math.max(1, Math.round((course.lessons * course.progress) / 100));
      flash(`Resuming “${course.title}” at lesson ${lesson} of ${course.lessons}.`);
    },
    [flash]
  );

  const handleModalAction = useCallback(
    (course) => {
      setSelected(null);
      flash(
        course.enrolled && course.progress > 0
          ? `Resuming “${course.title}” — your saved progress is loaded.`
          : `“${course.title}” has been added to My Learning.`
      );
    },
    [flash]
  );

  return (
    <div className="sb-app">
      <a className="sb-skip" href="#dashboard">
        Skip to dashboard content
      </a>

      <Navbar
        active={active}
        onNavigate={navigate}
        enrolledCount={enrolledCourses.length}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="dashboard">
        <WelcomeBanner
          onExplore={() => navigate("explore")}
          onContinue={() => {
            navigate("learning");
            flash("Continue with the course you were last working on.");
          }}
        />

        {notice ? (
          <div className="container sb-noticeWrap">
            <div className="alert alert-primary d-flex align-items-center gap-2 sb-alert" role="status">
              <i className="bi bi-info-circle-fill" aria-hidden="true" />
              <span className="flex-grow-1">{notice}</span>
              <button
                type="button"
                className="btn-close ms-2"
                aria-label="Dismiss message"
                onClick={() => setNotice(null)}
              />
            </div>
          </div>
        ) : null}

        <section className="sb-section sb-stats" aria-labelledby="stats-title">
          <div className="container">
            <SectionHeading
              id="stats-title"
              eyebrow="Your numbers"
              title="Learning statistics"
              text="A snapshot of this cohort so far."
              action={<span className="sb-heading__count">Demo data</span>}
            />

            <div className="row g-3 g-lg-4">
              {STATS.map((stat) => (
                <div className="col-6 col-xl-3" key={stat.id}>
                  <StatCard stat={stat} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <MyLearning onView={openCourse} onContinue={handleContinue} />

        <ExploreCourses
          courses={filtered}
          total={COURSES.length}
          query={query}
          onQuery={setQuery}
          category={category}
          onCategory={setCategory}
          level={level}
          onLevel={setLevel}
          onView={openCourse}
          onClear={clearFilters}
        />

        <CategoryGrid onSelect={browseCategory} />
      </main>

      <Footer />

      <CourseModal course={selected} onClose={closeCourse} onAction={handleModalAction} />

      <p className="visually-hidden">
        This dashboard is a front-end demonstration. Course progress and statistics
        are sample data.
      </p>
      {/* in-progress count is used by the hero panel copy */}
      <span className="visually-hidden">
        {inProgress.length} courses in progress.
      </span>
    </div>
  );
}
