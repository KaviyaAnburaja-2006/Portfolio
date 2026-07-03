import {
  Award,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  GraduationCap,
  Laptop,
  MailCheck,
  ShieldCheck,
  Sparkles,
  Trophy
} from "lucide-react";

export const profile = {
  name: "Kaviya A",
  role: "Final-Year AI & Data Science Student | Java Developer",
  tagline: "AI & Data Science Student | Java Developer | Data Analyst",
  email: "kaviyaanburaja2006@gmail.com",
  phone: "9751841402",
  github: "https://github.com/KaviyaAnburaja-2006",
  githubUsername: "KaviyaAnburaja-2006",
  linkedin: "https://www.linkedin.com/in/kaviya-a-ab75a22a1",
  leetcode: "https://leetcode.com/u/Kaviya_2706/",
  summary:
    "Final-year Artificial Intelligence & Data Science student passionate about building intelligent software solutions using Java, AI, Machine Learning, NLP, Data Analytics, and Full Stack Development to solve real-world problems.",
  about:
    "Final-year AI & Data Science student with strong foundations in Core Java, SQL, OOP, Data Structures & Algorithms, Machine Learning, NLP, and Data Analytics. I enjoy translating ambiguous problems into clean software, measurable insights, and usable systems."
};

export const navItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Certifications",
  "Achievements",
  "Contact"
];

export const skills = [
  { title: "Programming", icon: Code2, items: ["Java", "Python", "C", "SQL"], level: 88 },
  { title: "Web Development", icon: Laptop, items: ["HTML", "CSS", "JavaScript", "React.js"], level: 80 },
  { title: "AI & Data Science", icon: BrainCircuit, items: ["Machine Learning", "Deep Learning", "NLP", "Data Analytics"], level: 84 },
  { title: "Core Concepts", icon: Database, items: ["OOP", "DSA", "DBMS", "MySQL"], level: 86 },
  { title: "Analytics Tools", icon: BarChart3, items: ["Power BI", "Pandas", "NumPy", "Matplotlib"], level: 78 },
  { title: "Developer Tools", icon: Sparkles, items: ["Git", "GitHub", "VS Code", "Streamlit"], level: 82 }
];

export const experience = [
  {
    title: "Data Analyst Intern",
    company: "I-Bacus Technology",
    period: "Internship",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "EDA"],
    impact:
      "Explored business datasets, cleaned inconsistencies, visualized patterns, and translated exploratory analysis into clearer business insights for decision-making.",
    bullets: [
      "Built reusable Python notebooks for exploratory data analysis and reporting.",
      "Used Pandas and NumPy to clean, transform, and validate structured data.",
      "Created Matplotlib visualizations to communicate trends, anomalies, and opportunities."
    ]
  }
];

export const projects = [
  {
    title: "Email Validation",
    category: "Data App",
    accent: "from-sky-300 to-cornflower",
    icon: MailCheck,
    tech: ["Python", "Tkinter", "Email Validation", "Analytics Dashboard"],
    summary:
      "Desktop validation tool that checks email structure and supports lightweight analytics for cleaned contact lists.",
    problem: "Manual email checking is slow and inconsistent when contact data comes from forms or spreadsheets.",
    solution:
      "Designed a Python Tkinter workflow that validates user input, flags invalid patterns, and presents simple quality metrics.",
    architecture: "Tkinter UI, validation logic layer, local analytics summary, export-ready result model.",
    features: ["Real-time validation", "Clear error states", "Analytics summary", "Beginner-friendly UI"],
    challenges: "Balancing strict validation with practical email formats and readable UI feedback.",
    future: "Add bulk CSV import, duplicate detection, and domain reputation scoring."
  },
  {
    title: "Spam Detection System",
    category: "NLP",
    accent: "from-lavender to-sky-300",
    icon: ShieldCheck,
    tech: ["Python", "NLP", "TF-IDF", "Naive Bayes", "Streamlit"],
    summary:
      "NLP classifier that identifies spam text using TF-IDF features and a Naive Bayes model with a Streamlit interface.",
    problem: "Users need quick automated detection for suspicious messages before they become security or productivity issues.",
    solution:
      "Preprocessed text, converted messages into TF-IDF vectors, trained Naive Bayes, and exposed predictions in Streamlit.",
    architecture: "Text preprocessing pipeline, feature extraction, trained classifier, Streamlit inference layer.",
    features: ["Message classification", "Confidence-style output", "Interactive UI", "Explainable feature pipeline"],
    challenges: "Improving accuracy on short or ambiguous text without overfitting to common spam keywords.",
    future: "Add model comparison, dataset expansion, and phishing-intent labels."
  },
  {
    title: "Skill Sync Analyzer",
    category: "AI Hiring",
    accent: "from-cornflower to-lavender",
    icon: BrainCircuit,
    tech: ["Python", "React.js", "Flask", "Scikit-learn", "NLP", "Resume Screening"],
    summary:
      "Resume screening assistant that compares candidate skills with role requirements and highlights alignment gaps.",
    problem: "Students and recruiters need a faster way to understand whether a resume matches a job description.",
    solution:
      "Built an NLP-backed analyzer with React and Flask that extracts skills, scores relevance, and suggests improvement areas.",
    architecture: "React client, Flask API, NLP extraction service, Scikit-learn scoring utilities.",
    features: ["Resume parsing", "Skill gap analysis", "Match scoring", "Actionable recommendations"],
    challenges: "Handling varied resume formats and normalizing skills across synonyms.",
    future: "Add PDF parsing, semantic embeddings, and recruiter dashboard views."
  },
  {
    title: "Synthetic Biometric Voting System",
    category: "Secure Systems",
    accent: "from-sky-200 to-cornflower",
    icon: Database,
    tech: ["Java", "React.js", "MySQL", "Fingerprint Authentication", "Real-time Monitoring"],
    summary:
      "Secure voting concept using biometric-style authentication, Java services, React views, and MySQL-backed records.",
    problem: "Digital voting systems need strong authentication, transparent monitoring, and tamper-aware record keeping.",
    solution:
      "Designed a full-stack concept that validates voter identity, records votes, and supports live administrative visibility.",
    architecture: "React interface, Java backend services, MySQL persistence, authentication and monitoring modules.",
    features: ["Fingerprint authentication flow", "Voting dashboard", "Real-time monitoring", "MySQL records"],
    challenges: "Designing trust boundaries and keeping authentication flow clear for users.",
    future: "Add audit logs, role-based access control, and cryptographic verification."
  }
];

export const education = [
  {
    school: "Dr. N.G.P Institute of Technology",
    degree: "B.Tech Artificial Intelligence & Data Science",
    period: "2023-2027",
    metric: "CGPA: 8.00"
  },
  {
    school: "Victory Higher Secondary School",
    degree: "Higher Secondary",
    period: "2023",
    metric: "85.3%"
  },
  {
    school: "St. Theresa's Girls Higher Secondary School",
    degree: "SSLC",
    period: "2021",
    metric: "Completed"
  }
];

export const certifications = [
  "NPTEL - Design & Implementation of Human-Computer Interface (Elite)",
  "NPTEL - Privacy & Security in Online Social Media",
  "Deloitte - Data Analytics Job Simulation"
];

export const achievements = [
  { title: "DevSpark'25 - 24-Hour Hackathon", context: "KPR Institute of Engineering & Technology", icon: Trophy },
  { title: "CRYPTERA 2026 - Final Round", context: "Coimbatore Institute of Technology", icon: Award },
  { title: "Skill Sync Analyzer Hackathon Participant", context: "AI hiring and resume intelligence project", icon: BrainCircuit },
  { title: "VANET Workshop", context: "CIT Pinnacle 2K24", icon: GraduationCap }
];
