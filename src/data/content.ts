export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const profile = {
  name: "Ariel Walandouw",
  roles: ["AI Engineer", "Full Stack Developer", "Data Scientist"],
  tagline:
    "I'm a graduate of Information Technology focused on Artificial Intelligence, Machine Learning, Data Science, and Full Stack Web Development. I have experience building AI-powered applications, performing data analysis, and developing modern digital solutions.",
  photo: "/profile.jpg",
  location: "Manado, Indonesia",
  available: true,
};

export const heroBadges = [
  "AI Enthusiast",
  "Machine Learning",
  "Laravel Developer",
  "Python Developer",
  "Data Analytics",
  "Problem Solver",
];

export const heroFloatingTech = [
  "Python",
  "Laravel",
  "Machine Learning",
  "OpenAI",
  "TensorFlow",
  "Pandas",
  "Scikit Learn",
  "MySQL",
  "GitHub",
  "Docker",
];

export const cvUrl = "/cv.pdf";

export const socials = {
  github: "https://github.com/arielwalandouw",
  linkedin: "https://www.linkedin.com/in/ariel-walandouw",
  email: "ariel.walandouw@gmail.com",
  twitter: "https://twitter.com/arielwalandouw",
};

export type Stat = {
  value: number;
  suffix?: string;
  label: string;
};

export const stats: Stat[] = [
  { value: 4, suffix: "+", label: "Years Learning" },
  { value: 15, suffix: "+", label: "Projects Completed" },
  { value: 10, suffix: "+", label: "Technologies" },
  { value: 100, suffix: "%", label: "Passion" },
];

export const aboutParagraphs = [
  "I am a Bachelor of Informatics Engineering graduate from Sam Ratulangi University with Cum Laude honors. Over the years I have developed a deep passion for building intelligent systems that solve real-world challenges.",
  "Combining strong fundamentals in computer science with hands-on product building, I love turning complex problems into clean, scalable, and elegant digital products.",
];

export const aboutSkills = [
  "Machine Learning",
  "Artificial Intelligence",
  "Data Analytics",
  "Web Development",
  "Backend Development",
  "Full Stack Development",
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  type: string;
  description: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "AI Full Stack Developer",
    company: "Freelance / Personal Projects",
    period: "2023 — Present",
    type: "Full-time",
    description: [
      "Designed and shipped AI-powered full stack applications combining machine learning backends with modern frontends.",
      "Built RESTful APIs, prepared datasets, and fine-tuned models for classification and recommendation use cases.",
      "Integrated third-party AI services (OpenAI) to power conversational and generative features.",
    ],
    stack: ["Python", "React", "Node.js", "PostgreSQL", "OpenAI"],
  },
  {
    role: "Machine Learning Intern",
    company: "Tech Startup",
    period: "2022 — 2023",
    type: "Internship",
    description: [
      "Built and evaluated machine learning models for churn prediction and customer segmentation.",
      "Performed data cleaning, feature engineering, and exploratory data analysis with Pandas.",
      "Collaborated with engineering to deploy models as REST APIs in production.",
    ],
    stack: ["Python", "Scikit Learn", "Pandas", "Docker", "FastAPI"],
  },
  {
    role: "Backend Developer (Capstone)",
    company: "University Capstone",
    period: "2021 — 2022",
    type: "Academic",
    description: [
      "Developed the backend architecture for a thesis project in academic information management.",
      "Built secure authentication, RESTful APIs, and administrative dashboards.",
      "Wrote comprehensive documentation and unit tests for core modules.",
    ],
    stack: ["Laravel", "MySQL", "PHP", "REST API", "Git"],
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  stack: string[];
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    title: "AI-Powered Product Recommendation",
    category: "Machine Learning",
    description:
      "A recommendation engine analysing user behaviour to offer personalised product suggestions with an interactive dashboard.",
    stack: ["Python", "Scikit-learn", "React", "FastAPI"],
    image: "/projects/recommendation.png",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#3b82f6",
  },
  {
    title: "Chatbot Assistant",
    category: "Artificial Intelligence",
    description:
      "Conversational assistant built on large language models, wired with retrieval over a custom knowledge base.",
    stack: ["OpenAI", "Node.js", "Next.js", "Pinecone"],
    image: "/projects/chatbot.png",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#0ea5e9",
  },
  {
    title: "Data Analytics Dashboard",
    category: "Data Science",
    description:
      "Real-time analytics dashboard visualising KPIs, trends, and anomalies from large event datasets.",
    stack: ["Python", "Pandas", "PostgreSQL", "Chart.js"],
    image: "/projects/dashboard.png",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#22d3ee",
  },
  {
    title: "E-Commerce Backend",
    category: "Full Stack",
    description:
      "Scalable e-commerce platform with product management, payments, authentication, and role-based access.",
    stack: ["Laravel", "MySQL", "Vue.js", "REST API"],
    image: "/projects/ecommerce.png",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#2563eb",
  },
  {
    title: "Image Classification",
    category: "Deep Learning",
    description:
      "Convolutional neural network that classifies and classifies images across dozens of categories with a simple web interface.",
    stack: ["TensorFlow", "Keras", "Flask", "Python"],
    image: "/projects/image-classification.png",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#4f46e5",
  },
  {
    title: "Portfolio Platform",
    category: "Web Development",
    description:
      "Modern, animated developer portfolio with glassmorphism design, smooth transitions, and content that is easy to manage.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    image: "/projects/portfolio.png",
    demoUrl: "#",
    githubUrl: "#",
    accent: "#38bdf8",
  },
  {
    title: "Kamus Melayu-Manado",
    category: "Full Stack",
    description:
      "A bilingual dictionary for the Manado/Melayu-Manado language with word search, user word submissions, authentication, and an admin dashboard to manage users and dictionary entries.",
    stack: ["Laravel", "PHP", "MySQL", "Blade", "Tailwind"],
    image: "/projects/kamus.png",
    demoUrl: "/kamu",
    githubUrl: "https://github.com/ArielWalandouw/Kamus-Melayu_manado",
    accent: "#14b8a6",
  },
];

export type SkillGroup = {
  title: string;
  icon: "code" | "brain" | "database" | "cloud" | "mobile" | "tool";
  skills: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Artificial Intelligence & Machine Learning",
    icon: "brain",
    skills: [
      { name: "Python", level: 90 },
      { name: "TensorFlow", level: 80 },
      { name: "Scikit Learn", level: 85 },
      { name: "Pandas", level: 88 },
      { name: "OpenAI", level: 82 },
    ],
  },
  {
    title: "Web Development",
    icon: "code",
    skills: [
      { name: "Laravel", level: 88 },
      { name: "React", level: 84 },
      { name: "Next.js", level: 82 },
      { name: "JavaScript / TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 86 },
    ],
  },
  {
    title: "Backend & Databases",
    icon: "database",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "MySQL", level: 87 },
      { name: "PostgreSQL", level: 82 },
      { name: "REST API", level: 88 },
      { name: "MongoDB", level: 78 },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: "cloud",
    skills: [
      { name: "Docker", level: 78 },
      { name: "Git / GitHub", level: 90 },
      { name: "AWS", level: 74 },
      { name: "Linux", level: 80 },
      { name: "Vercel", level: 84 },
    ],
  },
];

export const toolChips = [
  "Python",
  "Laravel",
  "React",
  "Next.js",
  "TensorFlow",
  "Pandas",
  "Scikit Learn",
  "OpenAI",
  "MySQL",
  "PostgreSQL",
  "Node.js",
  "Docker",
  "GitHub",
  "Redis",
  "Tailwind",
  "FastAPI",
];

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  credential?: string;
  icon: string;
};

export const certifications: Certification[] = [
  {
    title: "Machine Learning Specialization",
    issuer: "Coursera — DeepLearning.AI",
    year: "2023",
    icon: "brain",
  },
  {
    title: "TensorFlow Developer Certificate",
    issuer: "Google",
    year: "2023",
    icon: "tensor",
  },
  {
    title: "Data Science with Python",
    issuer: "DataCamp",
    year: "2022",
    icon: "chart",
  },
  {
    title: "Full Stack Web Development",
    issuer: "Udemy",
    year: "2021",
    icon: "web",
  },
  {
    title: "Cloud Developer (Associate)",
    issuer: "AWS Academy",
    year: "2022",
    icon: "cloud",
  },
  {
    title: "Laravel Backend Development",
    issuer: "PHP Community",
    year: "2022",
    icon: "code",
  },
];

export type Achievement = {
  title: string;
  description: string;
  year: string;
  icon: string;
};

export const achievements: Achievement[] = [
  {
    title: "Cum Laude Graduate",
    description: "Graduated with honours from Sam Ratulangi University.",
    year: "2023",
    icon: "award",
  },
  {
    title: "AI Hackathon Finalist",
    description: "Reached the final round in a regional AI innovation competition.",
    year: "2022",
    icon: "trophy",
  },
  {
    title: "Top-rated Contributor",
    description: "Open-source contributions recognised by the developer community.",
    year: "2022",
    icon: "star",
  },
  {
    title: "Best Capstone Project",
    description: "Awarded best final project for the university capstone.",
    year: "2022",
    icon: "medal",
  },
  {
    title: "Data Science Bootcamp",
    description: "Completed an intensive data science bootcamp program.",
    year: "2021",
    icon: "target",
  },
  {
    title: "Speaker / Mentee Mentor",
    description: "Guided junior developers in web and AI fundamentals.",
    year: "2021",
    icon: "users",
  },
];