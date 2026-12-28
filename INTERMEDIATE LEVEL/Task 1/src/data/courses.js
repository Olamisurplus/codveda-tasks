/**
 * Static content for the SkillBridge landing page.
 * Keeping it in one file means the cards and categories stay in sync and the
 * components stay presentational.
 */

export const categories = [
  {
    id: "development",
    icon: "code",
    name: "Development",
    courses: 182,
    blurb: "Web, mobile and backend engineering",
  },
  {
    id: "design",
    icon: "palette",
    name: "Design",
    courses: 96,
    blurb: "UI/UX, product and visual craft",
  },
  {
    id: "data",
    icon: "chart",
    name: "Data & Analytics",
    courses: 74,
    blurb: "Python, SQL and dashboards",
  },
  {
    id: "marketing",
    icon: "megaphone",
    name: "Marketing",
    courses: 61,
    blurb: "Growth, SEO and content strategy",
  },
  {
    id: "business",
    icon: "briefcase",
    name: "Business",
    courses: 48,
    blurb: "Product, finance and leadership",
  },
  {
    id: "career",
    icon: "rocket",
    name: "Career Skills",
    courses: 39,
    blurb: "Communication, interviews and growth",
  },
];

export const courses = [
  {
    id: "full-stack-web",
    title: "Full-Stack Web Development",
    category: "Development",
    level: "Beginner",
    weeks: 12,
    lessons: 86,
    rating: 4.9,
    learners: "12.4k",
    price: "$89",
    blurb:
      "Go from your first HTML file to a deployed full-stack app with React and Node.",
    tone: "blue",
  },
  {
    id: "ui-ux-foundations",
    title: "UI/UX Design Foundations",
    category: "Design",
    level: "Beginner",
    weeks: 8,
    lessons: 54,
    rating: 4.8,
    learners: "8.1k",
    price: "$69",
    blurb:
      "Research, wireframe and prototype interfaces people actually enjoy using.",
    tone: "lavender",
  },
  {
    id: "data-analytics-python",
    title: "Data Analytics with Python",
    category: "Data",
    level: "Intermediate",
    weeks: 10,
    lessons: 62,
    rating: 4.9,
    learners: "9.6k",
    price: "$79",
    blurb:
      "Clean, analyse and visualise real datasets with pandas, SQL and Matplotlib.",
    tone: "mint",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Strategy",
    category: "Marketing",
    level: "Beginner",
    weeks: 6,
    lessons: 38,
    rating: 4.7,
    learners: "6.3k",
    price: "$49",
    blurb:
      "Build campaigns that convert — SEO, paid social, email and measurement.",
    tone: "peach",
  },
  {
    id: "product-management",
    title: "Product Management Essentials",
    category: "Business",
    level: "Intermediate",
    weeks: 7,
    lessons: 41,
    rating: 4.8,
    learners: "5.2k",
    price: "$75",
    blurb:
      "Turn user problems into roadmaps, specs and shipped features teams believe in.",
    tone: "lavender",
  },
  {
    id: "public-speaking",
    title: "Public Speaking & Communication",
    category: "Career",
    level: "All levels",
    weeks: 4,
    lessons: 24,
    rating: 4.6,
    learners: "3.8k",
    price: "Free",
    blurb:
      "Present with confidence, structure ideas clearly and handle tough questions.",
    tone: "blue",
  },
];

/** Small proof points used in the "Why SkillBridge" section. */
export const stats = [
  { value: "48k+", label: "Learners" },
  { value: "500+", label: "Courses" },
  { value: "120+", label: "Expert mentors" },
  { value: "4.8/5", label: "Average rating" },
];
