/* Editorial copy and catalogue data for SkillBridge. Kept out of the components
   so the pages stay about layout, not content. */

export const categories = [
  {
    id: "design",
    name: "Design",
    icon: "design",
    blurb: "Interfaces, systems and the craft of making things usable.",
    courses: 84,
  },
  {
    id: "development",
    name: "Development",
    icon: "development",
    blurb: "Front-end, back-end and the habits of shipping software.",
    courses: 126,
  },
  {
    id: "data",
    name: "Data",
    icon: "data",
    blurb: "SQL, analysis and telling the truth with numbers.",
    courses: 71,
  },
  {
    id: "product",
    name: "Product",
    icon: "product",
    blurb: "Discovery, roadmaps and decisions that hold up.",
    courses: 58,
  },
  {
    id: "marketing",
    name: "Marketing",
    icon: "marketing",
    blurb: "Positioning, campaigns and growth you can measure.",
    courses: 63,
  },
  {
    id: "career",
    name: "Career",
    icon: "career",
    blurb: "Portfolios, interviews and the next step up.",
    courses: 45,
  },
];

export const courses = [
  {
    id: "design-foundations",
    title: "Product Design Foundations",
    category: "Design",
    level: "Beginner",
    rating: 4.9,
    reviews: 1284,
    hours: 12,
    lessons: 38,
    learners: "3,480",
    price: 49,
    was: 79,
    tone: "indigo",
    icon: "design",
    blurb:
      "Go from blank artboard to a tested prototype: layout, type, colour and critique.",
    featured: true,
  },
  {
    id: "react-production",
    title: "React: Components to Production",
    category: "Development",
    level: "Intermediate",
    rating: 4.8,
    reviews: 967,
    hours: 18,
    lessons: 52,
    learners: "5,120",
    price: 59,
    was: 95,
    tone: "navy",
    icon: "development",
    blurb: "Routing, state, data fetching and the deployment checklist that matters.",
  },
  {
    id: "data-storytelling",
    title: "Data Storytelling with SQL",
    category: "Data",
    level: "Beginner",
    rating: 4.7,
    reviews: 742,
    hours: 10,
    lessons: 31,
    learners: "2,940",
    price: 45,
    was: 69,
    tone: "teal",
    icon: "data",
    blurb: "Query your first warehouse, then turn the numbers into a decision.",
  },
  {
    id: "product-practice",
    title: "Product Management in Practice",
    category: "Product",
    level: "Intermediate",
    rating: 4.8,
    reviews: 811,
    hours: 14,
    lessons: 44,
    learners: "3,760",
    price: 55,
    was: 89,
    tone: "plum",
    icon: "product",
    blurb: "Interview users, cut scope, and write the one-page spec engineers trust.",
  },
  {
    id: "growth-playbook",
    title: "The Growth Marketing Playbook",
    category: "Marketing",
    level: "Beginner",
    rating: 4.6,
    reviews: 604,
    hours: 8,
    lessons: 26,
    learners: "4,210",
    price: 39,
    was: 59,
    tone: "amber",
    icon: "marketing",
    blurb: "Positioning, channels and experiments that survive a real budget.",
  },
  {
    id: "portfolio-lab",
    title: "Portfolio & Interview Lab",
    category: "Career",
    level: "All levels",
    rating: 4.9,
    reviews: 1523,
    hours: 6,
    lessons: 20,
    learners: "6,050",
    price: 35,
    was: 55,
    tone: "coral",
    icon: "career",
    blurb: "Three case studies, a stranger-proof portfolio and interview rehearsals.",
  },
];

export const stats = [
  { value: "62,000", label: "learners building skills" },
  { value: "480", label: "practitioner-led courses" },
  { value: "145", label: "working mentors" },
  { value: "4.9/5", label: "average course rating" },
];

export const pathSteps = [
  {
    step: "01",
    title: "Explore",
    text: "Take the two-minute skills check and see which roles fit you now.",
  },
  {
    step: "02",
    title: "Learn",
    text: "Join a two-week sprint with a mentor who still does the work.",
  },
  {
    step: "03",
    title: "Build",
    text: "Ship one real project per sprint — the thing your portfolio needs.",
  },
  {
    step: "04",
    title: "Get hired",
    text: "Rehearse interviews, tighten your story and meet hiring partners.",
  },
];

export const reasons = [
  {
    title: "Learn from people still doing the work",
    text: "Every course is led by a practitioner — designers, engineers, analysts and PMs who ship weekly and teach what they actually use.",
  },
  {
    title: "Short sprints, one real outcome",
    text: "Two-week sprints, one project each. You finish with evidence you can show a hiring manager, not a certificate to file away.",
  },
  {
    title: "Momentum you can measure",
    text: "Weekly reviews, peer critique and a mentor who notices when you go quiet. Progress stays visible, so it stays real.",
  },
];

export const benefits = [
  "Mentor-led cohorts capped at 24 learners",
  "A project-based syllabus, rebuilt every quarter",
  "Lifetime access to every course you enrol in",
  "Portfolio reviews and interview practice included",
];

export const audiences = [
  {
    title: "Career switchers",
    text: "You have transferable judgement but no portfolio. We start from your experience and build the proof employers ask for.",
  },
  {
    title: "Working professionals",
    text: "Four focused hours a week is enough. Sprints are designed around a full calendar, not an empty one.",
  },
  {
    title: "New graduates",
    text: "Skip the queue of identical CVs. Leave with three case studies and a network before your first interview.",
  },
];

export const testimonials = [
  {
    quote:
      "I had been 'about to learn design' for three years. The sprint structure and the weekly critique are what finally made it stick — I moved into a product design role eight months later.",
    name: "Amara Okonkwo",
    role: "Product Designer, Lagos",
  },
  {
    quote:
      "The React course is the first one I have finished. Short lessons, a real deployment at the end, and a mentor who answered within a day.",
    name: "Tunde Balogun",
    role: "Front-end Developer, Abuja",
  },
];

export const faqs = [
  {
    q: "How much time does a course take?",
    a: "Most learners set aside four to six hours a week. Sprints are two weeks long and every session is recorded.",
  },
  {
    q: "Do I need experience to start?",
    a: "No. Beginner tracks assume nothing; intermediate tracks ask for one finished project or equivalent work experience.",
  },
  {
    q: "Is there a refund window?",
    a: "Fourteen days, no questions asked, as long as you have not completed a graded project.",
  },
];
