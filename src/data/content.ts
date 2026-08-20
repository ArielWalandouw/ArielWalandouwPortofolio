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
];

export const profile = {
  name: "Ariel Walandouw",
  roles: ["Full Stack Developer", "Data Scientist"],
  tagline:
    "I'm an Information Technology graduate who works on web development and data science, building practical applications and analysing data.",
  photo: "/photo/FotoProfilBiru.jpeg",
  location: "Manado, Indonesia",
  available: true,
};

export const cvUrl = "/CV/Ariel%20Walandouw%20-CV%20(3).pdf";

export const socials = {
  github: "https://github.com/ArielWalandouw",
  linkedin: "https://www.linkedin.com/in/ariel-zalverino-walandouw-597691274",
  email: "arielwalandouw24@gmail.com",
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
];

export const aboutParagraphs = [
  "I am a Bachelor of Informatics Engineering graduate from Sam Ratulangi University with Cum Laude honors.",
  "I work on web development and data science, building applications and tools that are actually used.",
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
  logo?: string;
  logoSide?: "left" | "right";
  logoWidth?: number;
  logoHeight?: number;
  logoLayout?: "title" | "block";
};

export const experience: Experience[] = [
  {
    role: "Data and Information Processor",
    company: "Balai Bahasa Provinsi Sulawesi Utara",
    period: "Dec 2025 — Jun 2026",
    type: "Internship",
    logo: "/photo/Pengalaman/Balai.png",
    logoSide: "left",
    logoWidth: 447,
    logoHeight: 447,
    description: [
      "Contributed to the development of Kamus Melayu Manado, a web-based digital dictionary designed to preserve the Malay Manado language and local cultural terms of North Sulawesi.",
      "Responsible for building the user and admin interfaces with search functionality, category filtering, and a data submission system.",
      "Implemented structured data validation and role-based access control to maintain data accuracy and system security — ensuring the regional heritage language remains accessible and preserved digitally.",
    ],
    stack: ["Laravel", "MySQL", "Tailwind CSS"],
  },
  {
    role: "Data Analyst Intern",
    company: "Kementerian Kesehatan RI",
    period: "Mar 2024 — May 2024",
    type: "Internship",
    logo: "/photo/Pengalaman/Kemenkes.png",
    logoSide: "right",
    logoWidth: 259,
    logoHeight: 194,
    description: [
      "Assisted the team in developing data visualizations to support data-driven decision-making.",
      "Actively participated in project discussions and team meetings, providing analytical input based on data findings.",
      "Performed data validation and cleaning processes to ensure the quality and accuracy of data used in public health analysis.",
    ],
    stack: ["Python", "Pandas", "Excel", "Tableau"],
  },
  {
    role: "Assistant Lecture",
    company: "Universitas Sam Ratulangi",
    period: "Aug 2023 — Dec 2023",
    type: "Academic",
    logo: "/photo/Pengalaman/Unsrat-transparent.png",
    logoSide: "left",
    logoWidth: 479,
    logoHeight: 417,
    logoLayout: "block",
    description: [
      "Assisted lecturers in practical sessions, prepared learning materials, and facilitated student discussions.",
      "Evaluated assignments and provided constructive feedback to support students' academic development.",
      "Bridged communication between students and lecturers during lectures and consultation sessions.",
    ],
    stack: [],
  },
  {
    role: "Full Stack Developer",
    company: "Unsrat IT Community",
    period: "Aug 2023 — Dec 2023",
    type: "Volunteer",
    logo: "/photo/Pengalaman/Unity-crop.png",
    logoSide: "right",
    logoWidth: 180,
    logoHeight: 156,
    logoLayout: "block",
    description: [
      "Developed and maintained a high-performance web platform using the Laravel framework, focusing on a seamless user experience and solid backend architecture.",
      "Successfully integrated internal games into the web ecosystem, handling cross-platform compatibility and real-time data synchronization.",
      "Designed and implemented RESTful APIs connecting the web interface to game engines, optimizing performance and reducing latency.",
    ],
    stack: ["Laravel", "Blade", "Tailwind CSS", "MySQL"],
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  stack: string[];
  demoUrl?: string;
  githubUrl?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    title: "Kamus Melayu-Manado",
    category: "Full Stack",
    description:
      "A bilingual dictionary for the Manado/Melayu-Manado language with word search, category filtering, user word submissions, authentication, and an admin dashboard to manage users and dictionary entries.",
    stack: ["Laravel", "PHP", "MySQL", "Blade", "Tailwind"],
    demoUrl: "/kamu",
    githubUrl: "https://github.com/ArielWalandouw/Kamus-Melayu_manado",
    accent: "#14b8a6",
  },
  {
    title: "Dashboard Profil Kesehatan Indonesia",
    category: "Data Analyst",
    description:
      "Analisis & klasterisasi profil kesehatan 514 kabupaten/kota Indonesia 2023 dari data Kemenkes RI — indeks kesehatan gabungan (TB, malaria, sanitasi, tenaga kesehatan) dan segmentasi risiko dengan KMeans.",
    stack: ["Python", "Pandas", "Scikit-learn", "Next.js", "Chart.js"],
    demoUrl: "/kesehatan",
    githubUrl: "https://github.com/ArielWalandouw",
    accent: "#0ea5e9",
  },
  {
    title: "Deteksi Risiko Kredit Macet pada Nasabah",
    category: "Machine Learning",
    description:
      "Credit scoring berbasis data 150.000 nasabah (Kaggle Give Me Some Credit) — prediksi probabilitas default dengan Logistic Regression, Random Forest, dan Gradient Boosting (ROC-AUC 0,87) plus demo interaktif dengan penjelasan faktor risiko.",
    stack: ["Python", "Pandas", "Scikit-learn", "Next.js", "Chart.js"],
    demoUrl: "/kredit",
    accent: "#0d9488",
  },
  {
    title: "Klasifikasi Resiko Stunting",
    category: "Machine Learning",
    description:
      "Skripsi — prediksi status gizi balita (TB/U) menggunakan 5 model ensemble learning pada 120.999 data balita: Random Forest, Gradient Boosting, AdaBoost, Bagging, dan Stacking (akurasi terbaik 99,92%). Demo interaktif berbasis z-score WHO/Permenkes.",
    stack: ["Python", "Scikit-learn", "Pandas", "Streamlit", "Next.js"],
    demoUrl: "/stunting",
    accent: "#10b981",
  },
  {
    title: "Dashboard Profil Kesehatan Sulawesi Utara",
    category: "Data Analyst",
    description:
      "Analisis profil kesehatan 15 kabupaten/kota Sulawesi Utara 2023 dari data Kemenkes RI — indeks kesehatan gabungan (TB, malaria, sanitasi, tenaga kesehatan) dengan query SQL MySQL dan dashboard interaktif ala Power BI.",
    stack: ["MySQL", "SQL", "Python", "Pandas", "Power BI", "Next.js"],
    demoUrl: "/sulut",
    accent: "#0ea5e9",
  },
  {
    title: "Data Warehouse Retail BI",
    category: "Data Analyst",
    description:
      "Data warehouse ritel dengan skema bintang (fact_sales + 4 dimensi) — ETL data transaksi ke MySQL, query SQL analitik, dan dashboard business intelligence: tren revenue, kategori, region, segmen pelanggan, dan top produk.",
    stack: ["MySQL", "SQL", "Python", "Power BI", "Next.js", "Chart.js"],
    demoUrl: "/retail",
    accent: "#2563eb",
  },
  {
    title: "Credit Risk Analytics BI",
    category: "Data Analyst",
    description:
      "Analisis BI risiko kredit 150.000 nasabah (Kaggle Give Me Some Credit) — pipeline ETL CSV → MySQL, query SQL analitik, dan dashboard default rate per segmen umur, pendapatan, utilisasi, serta riwayat keterlambatan.",
    stack: ["MySQL", "SQL", "Python", "Pandas", "Power BI", "Next.js"],
    demoUrl: "/kredit-bi",
    accent: "#7c3aed",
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
    title: "Belajar Dasar Visualisasi Data",
    issuer: "Dicoding",
    year: "2024",
    icon: "brain",
    credential: "/photo/Serti/Dicoding%201.pdf",
  },
  {
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding",
    year: "2024",
    icon: "chart",
    credential: "/photo/Serti/Dicoding%202.pdf",
  },
  {
    title: "Belajar Machine Learning untuk Pemula",
    issuer: "Dicoding",
    year: "2024",
    icon: "web",
    credential: "/photo/Serti/Dicoding%203.pdf",
  },
  {
    title: "Cloud Practitioner Essentials",
    issuer: "Dicoding",
    year: "2024",
    icon: "cloud",
    credential: "/photo/Serti/Dicoding%204.pdf",
  },
  {
    title: "Belajar Membuat Aplikasi Back-End untuk Pemula",
    issuer: "Dicoding",
    year: "2024",
    icon: "code",
    credential: "/photo/Serti/Dicoding%205.pdf",
  },
  {
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding",
    year: "2024",
    icon: "brain",
    credential: "/photo/Serti/Dicoding%206.pdf",
  },
  {
    title: "Belajar Membuat Front-End Web untuk Pemula",
    issuer: "Dicoding",
    year: "2024",
    icon: "chart",
    credential: "/photo/Serti/Dicoding%207.pdf",
  },
  {
    title: "Belajar Membuat Aplikasi Web dengan React",
    issuer: "Dicoding",
    year: "2024",
    icon: "web",
    credential: "/photo/Serti/Dicoding%208.pdf",
  },
  {
    title: "Microsoft Azure Data Fundamentals",
    issuer: "Microsoft",
    year: "2024",
    icon: "cloud",
    credential: "/photo/Serti/microsoft.pdf",
  },
  {
    title: "Software Engineering",
    issuer: "RevoU",
    year: "2024",
    icon: "code",
    credential: "/photo/Serti/RevoU.pdf",
  },
  {
    title: "Junior Web Developer",
    issuer: "BNSP",
    year: "2024",
    icon: "web",
    credential: "/photo/Serti/WebDevjpg.jpg",
  },
  {
    title: "Operator Komputer Madya",
    issuer: "BNSP",
    year: "2024",
    icon: "brain",
    credential: "/photo/Serti/OKM.jpg",
  },
];

export type Achievement = {
  title: string;
  description: string;
  year: string;
  icon: string;
  photos?: string[];
};

export const achievements: Achievement[] = [
  {
    title: "Cum Laude Graduate",
    description: "Graduated with honours from Sam Ratulangi University.",
    year: "2025",
    icon: "award",
    photos: [
      "/photo/Achivment/cumlaude-1.jpg",
      "/photo/Achivment/cumlaude-2.jpg",
      "/photo/Achivment/cumlaude-3.jpg",
      "/photo/Achivment/cumlaude-4.jpg",
      "/photo/Achivment/cumlaude-5.jpg",
      "/photo/Achivment/cumlaude-6.jpg",
      "/photo/Achivment/cumlaude-7.jpg",
      "/photo/Achivment/cumlaude-8.jpg",
      "/photo/Achivment/cumlaude-9.jpg",
      "/photo/Achivment/cumlaude-10.jpg",
      "/photo/Achivment/cumlaude-11.jpg",
    ],
  },
  {
    title: "Waraney Minahasa 2024",
    description: "Named Waraney Minahasa 2024 in the regional Minahasa event.",
    year: "2024",
    icon: "trophy",
    photos: [
      "/photo/Achivment2/waraney-1.jpg",
      "/photo/Achivment2/waraney-2.jpg",
      "/photo/Achivment2/waraney-3.jpg",
      "/photo/Achivment2/waraney-4.jpg",
      "/photo/Achivment2/waraney-5.jpg",
      "/photo/Achivment2/waraney-6.jpg",
      "/photo/Achivment2/waraney-7.jpg",
      "/photo/Achivment2/waraney-8.jpg",
      "/photo/Achivment2/waraney-9.jpg",
    ],
  },
  {
    title: "Nyong Sulawesi Utara 2025",
    description: "Held the Nyong Sulawesi Utara 2025 title.",
    year: "2025",
    icon: "trophy",
    photos: [
      "/photo/Achivment3/nyong-1.jpg",
      "/photo/Achivment3/nyong-2.jpg",
      "/photo/Achivment3/nyong-3.jpg",
      "/photo/Achivment3/nyong-4.jpg",
      "/photo/Achivment3/nyong-5.jpg",
      "/photo/Achivment3/nyong-6.jpg",
      "/photo/Achivment3/nyong-7.jpg",
      "/photo/Achivment3/nyong-8.jpg",
      "/photo/Achivment3/nyong-9.jpg",
      "/photo/Achivment3/nyong-10.jpg",
      "/photo/Achivment3/nyong-11.jpg",
    ],
  },
];