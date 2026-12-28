import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarClock,
  LineChart,
  ListChecks,
  Timer,
} from "lucide-react";

import DashboardPreview from "../components/DashboardPreview.jsx";
import FeatureCard from "../components/FeatureCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { useUser } from "../context/UserContext.jsx";

const FEATURES = [
  {
    icon: <ListChecks size={22} />,
    title: "Smart task management",
    text: "Capture tasks in seconds and let TaskFlow suggest what to tackle first based on priority and effort.",
  },
  {
    icon: <CalendarClock size={22} />,
    title: "Deadline tracking",
    text: "Gentle reminders that arrive before things are overdue — with every due date in one timeline.",
  },
  {
    icon: <LineChart size={22} />,
    title: "Progress insights",
    text: "Weekly reports show how much you actually shipped, and where your hours went.",
  },
  {
    icon: <Timer size={22} />,
    title: "Focus sessions",
    text: "Start a distraction-free block with one click and protect the hours that matter most.",
  },
];

const STATS = [
  { value: "12k+", label: "Active users" },
  { value: "1.4M", label: "Tasks completed" },
  { value: "4.9/5", label: "Average rating" },
  { value: "99.9%", label: "Uptime" },
];

export default function Home() {
  const { firstName } = useUser();

  return (
    <>
      {/* ============================== HERO ============================== */}
      <section className="hero">
        <div className="hero__glow" aria-hidden="true" />

        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="badge">
              <span className="badge__dot" aria-hidden="true" />
              TaskFlow 2.0 is here
            </p>

            <h1 className="hero__title">
              Take Control of Your Time.{" "}
              <span className="text-gradient">Own Your Productivity.</span>
            </h1>

            <p className="hero__text">
              Welcome back, {firstName}. TaskFlow brings your tasks, deadlines and
              progress into one calm workspace — so you can plan a realistic week
              in minutes and actually finish it.
            </p>

            <div className="hero__actions">
              <Link to="/contact" className="btn btn--primary btn--lg">
                Get Started
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn btn--ghost btn--lg">
                Learn More
              </Link>
            </div>

            <ul className="hero__proof">
              <li>Free to start</li>
              <li>No credit card</li>
              <li>Works on every device</li>
            </ul>
          </div>

          <div className="hero__visual">
            <DashboardPreview />
          </div>
        </div>
      </section>

      {/* ============================ FEATURES ============================ */}
      <section className="section" id="features">
        <div className="container">
          <SectionHeading
            eyebrow="Features"
            title="Everything you need to stay on top of your day"
            text="Four focused tools that replace scattered notes, missed deadlines and that nagging feeling you forgot something."
          />

          <ul className="features">
            {FEATURES.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                text={feature.text}
              />
            ))}
          </ul>
        </div>
      </section>

      {/* ============================= STATS ============================== */}
      <section className="stats" aria-label="TaskFlow by the numbers">
        <div className="container stats__grid">
          {STATS.map((stat) => (
            <div className="stat" key={stat.label}>
              <p className="stat__value">{stat.value}</p>
              <p className="stat__label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================== CTA =============================== */}
      <section className="section section--cta">
        <div className="container cta">
          <h2 className="cta__title">
            Your goals deserve more than good intentions.
          </h2>
          <p className="cta__text">
            Create your workspace in under a minute and give your plans a place to
            live.
          </p>
          <Link to="/contact" className="btn btn--primary btn--lg">
            Start your journey
          </Link>
        </div>
      </section>
    </>
  );
}
