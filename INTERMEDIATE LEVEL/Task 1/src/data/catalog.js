/** Catalogue + copy for SkillBridge. */

export const categories = [
  { id: "design", label: "Design", icon: "design", count: 84, note: "Interfaces & research" },
  { id: "code", label: "Development", icon: "code", count: 126, note: "Web & product engineering" },
  { id: "data", label: "Data", icon: "data", count: 71, note: "SQL, analysis, insight" },
  { id: "product", label: "Product", icon: "product", count: 58, note: "Discovery & delivery" },
  { id: "growth", label: "Growth", icon: "growth", count: 63, note: "Marketing & retention" },
  { id: "career", label: "Career", icon: "career", count: 45, note: "Portfolios & interviews" },
];

export const courses = [
  {
    id: "design-sprint",
    title: "Interface Design Sprint",
    track: "Design",
    level: "Beginner",
    rating: 4.9,
    reviews: 1386,
    hours: 12,
    lessons: 36,
    learners: "3,480",
    price: 49,
    was: 79,
    art: "blue",
    icon: "design",
    summary: "Wireframe, prototype and test a three-screen flow in a fortnight.",
  },
  {
    id: "react-core",
    title: "React, Completely",
    track: "Development",
    level: "Intermediate",
    rating: 4.8,
    reviews: 1042,
    hours: 16,
    lessons: 46,
    learners: "5,120",
    price: 59,
    was: 95,
    art: "navy",
    icon: "code",
    summary: "State, routing, data and a deployment you can point at.",
  },
  {
    id: "sql-insight",
    title: "SQL to Insight",
    track: "Data",
    level: "Beginner",
    rating: 4.7,
    reviews: 806,
    hours: 9,
    lessons: 27,
    learners: "2,940",
    price: 45,
    was: 69,
    art: "teal",
    icon: "data",
    summary: "Ask a real warehouse a real question, then defend the answer.",
  },
  {
    id: "product-craft",
    title: "The Product Craft",
    track: "Product",
    level: "Intermediate",
    rating: 4.8,
    reviews: 719,
    hours: 13,
    lessons: 41,
    learners: "3,760",
    price: 55,
    was: 89,
    art: "violet",
    icon: "product",
    summary: "Interview, cut scope, and write the brief engineers trust.",
  },
  {
    id: "growth-foundations",
    title: "Growth Foundations",
    track: "Growth",
    level: "Beginner",
    rating: 4.6,
    reviews: 574,
    hours: 8,
    lessons: 23,
    learners: "4,210",
    price: 39,
    was: 59,
    art: "amber",
    icon: "growth",
    summary: "Channels, loops and experiments that survive a budget review.",
  },
  {
    id: "career-kit",
    title: "The Career Kit",
    track: "Career",
    level: "All levels",
    rating: 4.9,
    reviews: 1601,
    hours: 6,
    lessons: 19,
    learners: "6,050",
    price: 35,
    was: 55,
    art: "coral",
    icon: "career",
    summary: "Three case studies, a portfolio pass and two mock interviews.",
  },
];

export const metrics = [
  { value: "62,000+", label: "learners" },
  { value: "480", label: "courses" },
  { value: "145", label: "mentors" },
  { value: "4.9/5", label: "rating" },
];

export const advantages = [
  {
    icon: "mentor",
    title: "Taught by practitioners",
    text: "Designers, engineers and PMs who shipped this week — not career trainers reading slides.",
  },
  {
    icon: "clock",
    title: "Finished in sprints",
    text: "Two weeks, one deliverable, one critique. Small enough to finish after work.",
  },
  {
    icon: "career",
    title: "Proof, not paperwork",
    text: "Every track ends with a portfolio review, so your work is ready for a hiring manager.",
  },
];

export const benefits = [
  "Cohorts capped at 24 learners",
  "A project reviewed in every sprint",
  "Lifetime access to enrolled courses",
  "Portfolio and interview support included",
];

export const whyWeExist = [
  {
    title: "Access was the bottleneck",
    text: "The best teaching in design and engineering has always existed. It just was not affordable, close by, or shaped around a working week.",
  },
  {
    title: "Completion was an afterthought",
    text: "Platforms optimise for enrolments. Nobody calls when you stop. We built small cohorts where a mentor notices.",
  },
  {
    title: "Certificates were not evidence",
    text: "Hiring managers want to see the work and hear the reasoning. So every course ends in an artefact, not a badge.",
  },
];

export const voices = [
  {
    quote:
      "The sprint deadline is the whole product. I had been \"about to learn design\" for years — eleven weeks later I had a portfolio and an offer.",
    name: "Amara Okonkwo",
    role: "Product Designer, Lagos",
    initials: "AO",
  },
  {
    quote:
      "First course I have ever finished online. Short lessons, a real deployment at the end, and feedback inside a day.",
    name: "Tunde Balogun",
    role: "Front-end Developer, Abuja",
    initials: "TB",
  },
];

export const questions = [
  {
    q: "How many hours a week?",
    a: "Four to six. Sprints run two weeks and every live session is recorded.",
  },
  {
    q: "Do I need experience?",
    a: "Not for beginner tracks. Intermediate tracks expect one finished project.",
  },
  {
    q: "Can my employer pay?",
    a: "Yes — we invoice companies and send a completion report per learner.",
  },
];

export const heroCards = [
  { title: "Interface Design Sprint", meta: "Design · Beginner", progress: 68, art: "blue", icon: "design" },
  { title: "React, Completely", meta: "Development · Intermediate", progress: 42, art: "navy", icon: "code" },
  { title: "SQL to Insight", meta: "Data · Beginner", progress: 87, art: "teal", icon: "data" },
];
