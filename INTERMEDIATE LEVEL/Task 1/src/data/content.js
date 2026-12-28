/**
 * Skills catalogue and page copy.
 * Kept in one module so the pages read as layout, not data entry.
 */

export const categories = [
  {
    id: "design",
    name: "UI / UX Design",
    icon: "design",
    blurb: "Interfaces, research and design systems that hold up in production.",
    courses: 92,
    span: "wide",
  },
  {
    id: "development",
    name: "Web Development",
    icon: "code",
    blurb: "React, the browser and the habits that keep a codebase healthy.",
    courses: 134,
    span: "wide",
  },
  {
    id: "data",
    name: "Data & Analytics",
    icon: "data",
    blurb: "SQL, spreadsheets and decisions backed by evidence.",
    courses: 76,
  },
  {
    id: "product",
    name: "Product",
    icon: "product",
    blurb: "Discovery, prioritisation and specs engineers respect.",
    courses: 58,
  },
  {
    id: "growth",
    name: "Growth",
    icon: "growth",
    blurb: "Positioning, campaigns and numbers you can defend.",
    courses: 64,
  },
  {
    id: "career",
    name: "Career Lab",
    icon: "career",
    blurb: "Portfolios, interviews and salary conversations.",
    courses: 41,
  },
];

export const courses = [
  {
    id: "ux-foundations",
    title: "UX Foundations",
    category: "UI / UX Design",
    level: "Beginner",
    rating: 4.9,
    reviews: 1420,
    hours: 11,
    lessons: 34,
    learners: "3,480",
    price: 49,
    was: 79,
    tone: "blue",
    icon: "design",
    blurb: "Research, wireframes and a tested prototype — the full first loop.",
  },
  {
    id: "react-in-practice",
    title: "React in Practice",
    category: "Web Development",
    level: "Intermediate",
    rating: 4.8,
    reviews: 1076,
    hours: 17,
    lessons: 48,
    learners: "5,120",
    price: 59,
    was: 95,
    tone: "navy",
    icon: "code",
    blurb: "Components, routing, state and the deploy checklist that matters.",
  },
  {
    id: "sql-for-decisions",
    title: "SQL for Decisions",
    category: "Data & Analytics",
    level: "Beginner",
    rating: 4.7,
    reviews: 812,
    hours: 9,
    lessons: 28,
    learners: "2,940",
    price: 45,
    was: 69,
    tone: "teal",
    icon: "data",
    blurb: "Query a real warehouse, then turn the result into a recommendation.",
  },
  {
    id: "product-thinking",
    title: "Product Thinking",
    category: "Product",
    level: "Intermediate",
    rating: 4.8,
    reviews: 703,
    hours: 13,
    lessons: 40,
    learners: "3,760",
    price: 55,
    was: 89,
    tone: "violet",
    icon: "product",
    blurb: "Interview users, cut scope and write the one-page spec that ships.",
  },
  {
    id: "growth-loops",
    title: "Growth Loops",
    category: "Growth",
    level: "Beginner",
    rating: 4.6,
    reviews: 588,
    hours: 8,
    lessons: 24,
    learners: "4,210",
    price: 39,
    was: 59,
    tone: "amber",
    icon: "growth",
    blurb: "Acquisition, retention and experiments that survive a budget review.",
  },
  {
    id: "career-lab",
    title: "Portfolio & Interview Lab",
    category: "Career Lab",
    level: "All levels",
    rating: 4.9,
    reviews: 1533,
    hours: 6,
    lessons: 21,
    learners: "6,050",
    price: 35,
    was: 55,
    tone: "coral",
    icon: "career",
    blurb: "Three case studies, a portfolio review and two mock interviews.",
  },
];

export const stats = [
  { value: "62,000+", label: "learners worldwide" },
  { value: "480", label: "practitioner-led courses" },
  { value: "145", label: "active mentors" },
  { value: "4.9/5", label: "average course rating" },
];

export const reasons = [
  {
    icon: "mentor",
    title: "Mentors who still do the work",
    text: "Every course is taught by a working designer, engineer, analyst or PM — people who ship this week and teach what they actually used.",
  },
  {
    icon: "sprint",
    title: "Learn in two-week sprints",
    text: "One project per sprint, reviewed by a mentor and two peers. You leave with evidence, not a certificate that expires in a folder.",
  },
  {
    icon: "career",
    title: "Built around your career",
    text: "Every track ends in an interview-ready portfolio review, so the skill you learn is the skill you can sell at the next interview.",
  },
];

export const benefits = [
  {
    title: "Cohorts capped at 24",
    text: "Small enough that a mentor knows your name and notices when you disappear.",
  },
  {
    title: "One project per sprint",
    text: "A finished artefact every two weeks — the raw material of a portfolio.",
  },
  {
    title: "Lifetime course access",
    text: "Come back to any course you have enrolled in, including every future update.",
  },
  {
    title: "Career support included",
    text: "Portfolio reviews, interview rehearsals and salary conversations, free.",
  },
];

export const partners = [
  "Northwind",
  "Monzo Labs",
  "Flutterwave",
  "Andela",
  "Paystack",
  "Kinetic",
];

export const testimonials = [
  {
    quote:
      "Three years of meaning to learn design, then eleven weeks at SkillBridge and I had a portfolio. The sprint deadlines are what made the difference.",
    name: "Amara Okonkwo",
    role: "Product Designer",
    company: "Lagos",
    initials: "AO",
  },
  {
    quote:
      "I finished a React course for the first time in my life. Short lessons, a real deployment at the end, and feedback that arrived within a day.",
    name: "Tunde Balogun",
    role: "Front-end Developer",
    company: "Abuja",
    initials: "TB",
  },
];

export const faqs = [
  {
    q: "How much time do I need each week?",
    a: "Four to six focused hours. Sprints run for two weeks and every live session is recorded.",
  },
  {
    q: "Do I need experience to start?",
    a: "Not for beginner tracks. Intermediate tracks expect one finished project or comparable work.",
  },
  {
    q: "Can my employer pay?",
    a: "Yes — we invoice companies directly and provide a completion report for each learner.",
  },
];

export const roadMap = [
  { step: "01", label: "Explore", detail: "Free skills check, track recommendation" },
  { step: "02", label: "Learn", detail: "Two-week sprint with a working mentor" },
  { step: "03", label: "Prove", detail: "Ship a project, get a written critique" },
  { step: "04", label: "Move", detail: "Portfolio review and interview practice" },
];
