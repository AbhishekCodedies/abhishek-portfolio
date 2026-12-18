export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "cyan" | "mint" | "sky";
  spanClass?: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  type: string;
  isCurrent?: boolean;
  description?: string;
  responsibilitiesLabel?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  badgeText: string;
  shortDescription: string;
  technologies: string[];
  focusAreas: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  showViewProject?: boolean;
  iconName: "film" | "dashboard" | "vote";
  accent: "cyan" | "mint" | "sky";
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  boardOrLocation: string;
  duration: string;
  score: string;
  statusLabel?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  provider: string;
  year?: string;
  description: string;
  credentialUrl?: string;
  credentialLabel?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  description: string;
}

export const PERSONAL_INFO = {
  name: "Abhishek Kumar",
  initials: "AK",
  headline: "Software Developer | Data Analyst",
  headlineRoles: ["Software Developer", "Data Analyst"],
  degreeShort: "B.Tech in Computer Science Engineering",
  university: "Chandigarh University",
  graduationStatus: "Graduated – Degree Completed",
  location: "New Delhi, India",
  email: "abhishekcse556@gmail.com",
  github: "https://github.com/AbhishekCodedies",
  linkedin: "https://linkedin.com/in/abhishek-kumar-t44",
  profileImage: "/images/profile.png",
  resumeUrl: "/Abhishek_Kumar_Resume.pdf",
  resumeFilename: "Abhishek_Kumar_Resume.pdf",
  availabilityBadge: "Data Analyst Intern · Shiv Naresh Sports Pvt. Ltd.",
  heroIntro:
    "Computer Science Engineering graduate from Chandigarh University with practical experience in Data Analytics and software development. Interested in building useful applications, analyzing business data, and developing technology-driven solutions to real-world problems.",
  aboutBio:
    "I'm Abhishek Kumar, a Computer Science Engineering graduate interested in Software Development and Data Analytics. I enjoy developing applications, working with business data, creating dashboards, and solving practical problems using technology.",
  professionalInterests: [
    "Software Development",
    "Data Analytics",
    "Business Intelligence",
    "Application Development",
    "Database Management",
    "Problem Solving",
  ],
  currentInternshipSummary: {
    role: "Data Analyst Intern",
    company: "Shiv Naresh Sports Pvt. Ltd.",
    location: "Kirti Nagar, New Delhi",
    status: "Currently undergoing internship training",
    areas: [
      "Excel and Google Sheets",
      "Inventory analysis",
      "Production reporting",
      "Dispatch tracking",
      "KPI dashboards",
      "Business data analysis",
    ],
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Typed OOP languages, analytical querying, and scripting",
    accent: "cyan",
    spanClass: "lg:col-span-4",
    skills: ["Java", "C++", "SQL", "Python (Basic)"],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "Enterprise Java APIs, ORM persistence, and access control",
    accent: "mint",
    spanClass: "lg:col-span-4",
    skills: [
      "Spring Boot",
      "Hibernate",
      "RESTful APIs",
      "CRUD Operations",
      "Role-Based Authentication",
      "MVC Architecture",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Component-driven interfaces and semantic web markup",
    accent: "sky",
    spanClass: "lg:col-span-4",
    skills: ["React.js", "HTML", "CSS (Basic)"],
  },
  {
    id: "analytics",
    title: "Data Analytics & BI",
    subtitle: "Business reporting, KPI dashboards, and spreadsheet modeling",
    accent: "cyan",
    spanClass: "lg:col-span-6",
    skills: [
      "Microsoft Excel",
      "Google Sheets",
      "KPI Dashboards",
      "SQL Business Reporting",
      "Pandas",
      "Scikit-learn",
      "Streamlit",
      "Jupyter",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational modeling, persistence, and retrieval tuning",
    accent: "mint",
    spanClass: "lg:col-span-6",
    skills: ["MySQL", "Relational Databases (DBMS)", "SQL Query Optimization"],
  },
  {
    id: "tools",
    title: "Developer Tools",
    subtitle: "Version control, API testing, and notebook environments",
    accent: "sky",
    spanClass: "lg:col-span-6",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Jupyter"],
  },
  {
    id: "core-cs",
    title: "Core Computer Science",
    subtitle: "Foundational engineering theory and algorithmic problem-solving",
    accent: "cyan",
    spanClass: "lg:col-span-6",
    skills: [
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
      "Data Structures & Algorithms",
      "OS Fundamentals",
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "shiv-naresh-internship",
    role: "Data Analyst Intern",
    organization: "Shiv Naresh Sports Pvt. Ltd.",
    location: "Kirti Nagar, New Delhi",
    duration: "Currently Undergoing Internship Training",
    type: "Current Internship",
    isCurrent: true,
    description:
      "Currently undergoing internship training focused on Data Analytics and business reporting. Gaining practical exposure to inventory data, production reporting, dispatch tracking, Excel, Google Sheets, and KPI dashboards.",
    responsibilitiesLabel: "Focus & Learning Areas",
    responsibilities: [
      "Working with Excel and Google Sheets for structured business datasets.",
      "Analyzing inventory and stock data to monitor material availability.",
      "Tracking production and dispatch records across operational workflows.",
      "Creating dashboards and KPI reports for management visibility.",
      "Using formulas and data analysis techniques to identify discrepancies and prepare reports.",
    ],
    technologies: [
      "Microsoft Excel",
      "Google Sheets",
      "Data Analytics",
      "KPI Dashboards",
      "Inventory & Stock Analysis",
      "Production & Dispatch Reporting",
    ],
  },
  {
    id: "cu-training",
    role: "Web Development Trainee (In-House Training)",
    organization: "Chandigarh University",
    location: "Mohali, Punjab",
    duration: "2024",
    type: "Hands-On Training",
    responsibilities: [
      "Completed structured in-house full-stack web development training focused on connecting frontend interfaces with backend services.",
      "Designed and developed an Amazon Clone integrating responsive frontend views with backend workflows.",
      "Practiced clean application structuring, version control with Git/GitHub, and end-to-end feature integration.",
    ],
    technologies: ["React.js", "HTML", "CSS", "Full-Stack Integration", "Git"],
  },
  {
    id: "dsa-practice",
    role: "Software Engineering & Algorithmic Practice",
    organization: "LeetCode & GeeksforGeeks",
    location: "Independent Practice",
    duration: "2022 – Present",
    type: "Problem Solving",
    responsibilities: [
      "Solved 200+ Data Structures and Algorithms problems across arrays, strings, linked lists, trees, recursion, and dynamic programming.",
      "Applied OOP, DBMS, and MVC architecture principles across Java, C++, Spring Boot, Hibernate, React.js, and MySQL projects.",
      "Focused on SQL query optimization for generating business reports and structured data summaries.",
    ],
    technologies: ["Java", "C++", "DSA", "SQL", "OOP", "DBMS"],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "movie-recommender-system",
    title: "Movie Recommender System",
    category: "Machine Learning / Python Development",
    badgeText: "MOVIE RECOMMENDER",
    shortDescription:
      "A content-based movie recommendation application that recommends the top 5 similar movies based on genres, keywords, cast, director, and overview using CountVectorizer and Cosine Similarity.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    focusAreas: [
      "Content-based filtering with CountVectorizer",
      "Cosine Similarity top-5 recommendations",
      "Interactive Streamlit web interface",
    ],
    githubUrl: "https://github.com/AbhishekCodedies/Movie-Recommender-System",
    liveUrl:
      "https://abhishekcodedies-movie-recommender-system-app-ekgjia.streamlit.app/",
    liveLabel: "Live Demo",
    iconName: "film",
    accent: "cyan",
  },
  {
    id: "shiv-naresh-dashboard",
    title: "Shiv Naresh Sales & Production Dashboard",
    category: "Data Analytics & Business Intelligence",
    badgeText: "SALES & PRODUCTION KPI",
    shortDescription:
      "A business analytics and production management web application designed to monitor sales performance, production output, inventory status, dispatch operations, and business KPIs.",
    technologies: [
      "Google Sheets",
      "Excel",
      "Data Analytics",
      "KPI Reporting",
      "Dashboard Development",
    ],
    focusAreas: [
      "Sales performance & business KPI monitoring",
      "Production output & inventory tracking",
      "Dispatch operations reporting",
    ],
    liveUrl: "https://shiv-naresh-production-web.vercel.app/",
    liveLabel: "Live Website",
    showViewProject: true,
    iconName: "dashboard",
    accent: "mint",
  },
  {
    id: "online-voting-system",
    title: "Online Voting System",
    category: "Software Development",
    badgeText: "DIGITAL VOTING SYSTEM",
    shortDescription:
      "A console-based Digital Voting System developed in C++ that manages voter registration, candidate registration, voter and candidate data updates, poll creation, voting operations, vote counting, and election result generation.",
    technologies: ["C++"],
    focusAreas: [
      "Voter & candidate registration and updates",
      "Poll creation & voting operations",
      "Vote counting & election result generation",
    ],
    githubUrl: "https://github.com/AbhishekCodedies/Digital-Voting-System",
    iconName: "vote",
    accent: "sky",
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "cu-be",
    degree: "B.Tech in Computer Science Engineering",
    institution: "Chandigarh University",
    boardOrLocation: "Mohali, Punjab",
    duration: "Aug 2022 – June 2026",
    score: "CGPA: 7.34",
    statusLabel: "Graduated",
  },
  {
    id: "class-12",
    degree: "Class XII (Senior Secondary — CBSE)",
    institution: "Singhia College",
    boardOrLocation: "Samastipur, Bihar",
    duration: "April 2021 – June 2022",
    score: "Percentage: 68.2%",
  },
  {
    id: "class-10",
    degree: "Class X (Secondary — CBSE)",
    institution: "St. Stephen's School",
    boardOrLocation: "Samastipur, Bihar",
    duration: "April 2019 – June 2020",
    score: "Percentage: 67.17%",
  },
];

export const CERTIFICATION_ITEMS: CertificationItem[] = [
  {
    id: "coursera-sql-db-ds",
    title: "SQL, Introduction to Databases, and Data Structures",
    provider: "Coursera",
    description:
      "Verified coursework covering relational database concepts, practical SQL querying, and core data structures.",
    credentialUrl: "https://www.coursera.org/",
    credentialLabel: "Coursera Platform",
  },
  {
    id: "cu-web-dev",
    title: "In-House Web Development Training",
    provider: "Chandigarh University",
    year: "2024",
    description:
      "Hands-on full-stack training culminating in an Amazon Clone integrating frontend interfaces with backend services.",
  },
];

export const ACHIEVEMENT_ITEMS: AchievementItem[] = [
  {
    id: "dsa-200",
    title: "200+ DSA Problems Solved",
    context: "LeetCode & GeeksforGeeks",
    description:
      "Strengthened algorithmic problem-solving and time/space complexity analysis across core data structures.",
  },
  {
    id: "chess-runner-up",
    title: "Runner-up, Inter-Departmental Chess Competition",
    context: "Chandigarh University",
    description:
      "Demonstrated strategic planning, pattern recognition, and composure under competitive time pressure.",
  },
  {
    id: "hindustan-olympiad",
    title: "District Topper, Hindustan Olympiad",
    context: "Academic Excellence",
    description:
      "Ranked first at the district level in analytical and academic aptitude assessment.",
  },
];
