import { Icons } from "@/components/icons";
import { BarChart3, BookOpen, HomeIcon, Layers3 } from "lucide-react";
import type { ReactNode } from "react";

type WorkExperience = {
  company: string;
  href: string;
  badges: string[];
  location: string;
  title: string;
  logoUrl: string;
  start?: string;
  end?: string;
  period?: string;
  description: string;
};

type Education = {
  school: string;
  href: string;
  degree: string;
  cgpa?: string;
  logoUrl: string;
  start: string;
  end: string;
};

type Project = {
  title: string;
  href: string;
  dates: string;
  active: boolean;
  description: string;
  technologies: string[];
  links: { type: string; href: string; icon: ReactNode }[];
  image: string;
  video: string;
};

export const DATA = {
  name: "Prashant Lodhi",
  initials: "PL",
  url: "https://prashant-lodhi-portfolio.vercel.app",
  location: "Gurgaon, India (Open to Relocation)",
  locationLink: "https://www.google.com/maps/place/Gurgaon",
  description:
    "Data & Analytics Engineer (M.Sc. Biotechnology) building cloud ETL pipelines on AWS, statistical models on 289K+ clinical records, and tested Python/BI decision systems.",
  summary:
    "With an **M.Sc. in Biotechnology**, I bring a research-first, hypothesis-driven approach to **data engineering, clinical/business analytics, and BI systems.** I build end-to-end production-style pipelines using **Python, SQL, AWS (S3, Lambda, Glue/PySpark, Redshift Serverless, Athena), and Power BI (DAX & star-schema modeling)**.\n\nMy work focuses on **verifiable engineering and real-world scale** — from modeling **289,595 ClinicalTrials.gov records** with multivariable logistic regression to automating event-driven AWS ETL pipelines and shipping **CI-tested forecasting applications (132 automated tests, 4.13% WAPE)**.",
  availability: "Open to Data Analyst, Clinical/RWE Analyst & Analytics Engineer roles",
  highlights:
    "289K+ clinical records modeled · Event-driven AWS ETL (PySpark/Redshift) · 132 CI-tested analytics checks · M.Sc. Biotechnology",
  resumeUrl: "/Prashant_Lodhi_Resume.pdf",
  workHeading: "Experience",
  avatarUrl: "/avatar.avif",
  skills: {
    "Programming Languages": ["Python", "SQL"],
    "Analytical & BI Tools": [
      "Power BI",
      "Advanced Excel",
      "Power Query",
      "DAX",
      "Streamlit",
      "Dashboard Building",
      "Data Visualization",
      "Data Modeling",
    ],
    "Data & Statistics": [
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Statsmodels",
      "Logistic Regression",
      "Time-Series Forecasting",
      "Hypothesis Testing",
      "Data Cleaning",
      "Exploratory Data Analysis",
    ],
    "Cloud & Data Engineering": [
      "AWS (S3, Lambda, Glue, Redshift, Athena)",
      "PySpark",
      "ETL Pipelines",
      "Parquet",
      "Star Schema",
      "REST APIs",
      "dbt",
      "FastAPI",
    ],
    "Database, Testing & Version Control": [
      "MySQL",
      "Amazon Redshift",
      "SQLite",
      "Pytest",
      "Git",
      "GitHub",
      "GitHub Actions (CI)",
    ],
  },
  navbar: [
    { href: "/#hero", icon: HomeIcon, label: "Home" },
    { href: "/#projects", icon: BarChart3, label: "Projects" },
    { href: "/#skills", icon: Layers3, label: "Skills" },
    { href: "/resources", icon: BookOpen, label: "Resources" },
  ],
  contact: {
    email: "prashantlodhi1920@gmail.com",
    tel: "+91 8171851402",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/PrashantDes",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/itsprashantlodhi",
        icon: Icons.linkedin,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/pra_zent/",
        icon: Icons.instagram,
        navbar: true,
      },
      X: {
        name: "X",
        url: "",
        icon: Icons.x,
        navbar: false,
      },
      WhatsApp: {
        name: "WhatsApp",
        url: "https://wa.me/918171851402",
        icon: Icons.whatsapp,
        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "",
        icon: Icons.youtube,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:prashantlodhi1920@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "AtliQ Technologies",
      href: "https://www.atliq.com/",
      badges: ["Virtual Project Simulation"],
      location: "Remote",
      title: "Data Analyst Intern",
      logoUrl: "",
      period: "Sep 2026 – Oct 2026 (4 weeks)",
      description:
        "Built a 3-page Power BI executive dashboard for an insurance portfolio (INR 989M total revenue, 27K+ customers) on a validated 5-table star schema with handoff documentation.\nSurfaced an 85% month-over-month revenue surge and 82.3% customer growth tied to India's fiscal year-end tax-saving window across cities, channels, and age segments.",
    },
  ] as WorkExperience[],
  education: [
    {
      school: "Dr. Bhim Rao Ambedkar University, Agra",
      href: "https://dbrau.ac.in/",
      degree: "M.Sc. in Biotechnology",
      cgpa: "7.12/10",
      logoUrl: "",
      start: "2022",
      end: "2024",
    },
  ] as Education[],
  projects: [
    {
      title: "CarePlus Ticket Insights",
      href: "https://github.com/PrashantDes/careplus-ticket-insights",
      dates: "Oct 2026",
      active: true,
      description:
        "End-to-end event-driven AWS ETL pipeline orchestrating S3, Lambda, and Glue (PySpark) to transform support tickets and application logs into curated Parquet datasets. Loaded into a 4-table Amazon Redshift Serverless star schema via IAM roles, queried with Athena/SQL, and visualized across 2 Power BI dashboards.",
      technologies: [
        "AWS S3",
        "AWS Lambda",
        "AWS Glue (PySpark)",
        "Amazon Redshift",
        "Athena",
        "Power BI",
        "DAX",
      ],
      links: [
        {
          type: "Live Dashboard",
          href: "https://app.powerbi.com/view?r=eyJrIjoiOTFkODE1MDAtZTEwMS00OTliLTgzZGEtNmZhNGQ5NzY2YWUxIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/PrashantDes/careplus-ticket-insights",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/careplus-ticket-insights.png",
      video: "",
    },
    {
      title: "Clinical Trial Termination Analysis",
      href: "https://github.com/PrashantDes/clinical_trial_termination_analysis",
      dates: "Oct 2026",
      active: true,
      description:
        "Statistical analysis and 6-page Power BI dashboard examining 289,595 ClinicalTrials.gov records (filtered from 606,820 AACT records across 200+ countries) in a 5-table star schema. Used Python ETL, 10-category regex stop-reason classification, and multivariable logistic regression showing Phase 1/2 trials carry 85% higher termination odds than Phase 3 (OR 1.85, 95% CI 1.73–1.98).",
      technologies: [
        "Python",
        "Power BI",
        "DAX",
        "Logistic Regression",
        "Statistics",
        "Pandas",
        "Star Schema",
      ],
      links: [
        {
          type: "Live Dashboard",
          href: "https://app.powerbi.com/view?r=eyJrIjoiMzUyZTljOTYtYTA5ZS00M2Q3LWJmY2ItMjUyMGUyNzEzZTFhIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/PrashantDes/clinical_trial_termination_analysis",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/clinical-trial-termination-analysis.png",
      video: "",
    },
    {
      title: "Sales Intelligence Dashboard",
      href: "https://github.com/PrashantDes/Sales-Intelligence-Dashboard",
      dates: "Nov 2026",
      active: true,
      description:
        "Deployed Streamlit sales analytics and forecasting app cutting forecast error (WAPE) from 18.68% to 4.13% with Holt-Winters on a chronological holdout. Features Isolation Forest anomaly screening, reconciled SQLite/Python checks, opt-in AI narrative adapters (Groq, Gemini, Anthropic) with deterministic fallbacks, and 132 automated tests with GitHub Actions CI.",
      technologies: [
        "Python",
        "Streamlit",
        "Statsmodels",
        "scikit-learn",
        "SQL",
        "Pytest",
        "GitHub Actions",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://ai-sales-dashboard221.streamlit.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/PrashantDes/Sales-Intelligence-Dashboard",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/sales-intelligence-dashboard.png",
      video: "",
    },
    {
      title: "Shield Insurance Performance Analysis",
      href: "https://github.com/PrashantDes/Insurance-Performance-Analysis",
      dates: "Oct 2026",
      active: true,
      description:
        "3-page Power BI dashboard built on a 5-table star schema for an insurance portfolio (INR 989M total revenue, 27K+ customers). Surfaced an 85% month-over-month revenue surge and 82.3% customer growth tied to India's fiscal year-end tax-saving window across cities, channels, and age segments.",
      technologies: [
        "Power BI",
        "DAX",
        "Power Query",
        "Star Schema",
        "Insurance Analytics",
        "KPI Analysis",
      ],
      links: [
        {
          type: "Live Dashboard",
          href: "https://app.powerbi.com/view?r=eyJrIjoiODhhZDNkYmItNDRkNy00ZmJiLTk1MDYtMzgwMjc3YTJlYjBhIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/PrashantDes/Insurance-Performance-Analysis",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/insurance-performance-analysis.png",
      video: "",
    },
    {
      title: "Expense Tracking System",
      href: "https://github.com/PrashantDes/expense-tracking-system",
      dates: "Sep 2026",
      active: true,
      description:
        "A full-stack personal-finance application for recording, updating, and categorizing expenses, filtering spending by date, and reviewing monthly summaries through an interactive Streamlit interface and high-performance FastAPI REST backend.",
      technologies: [
        "Python",
        "FastAPI",
        "Streamlit",
        "MySQL",
        "REST API",
        "Pytest",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/PrashantDes/expense-tracking-system",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/expense-tracking-system.png",
      video: "",
    },
    {
      title: "Business Insight 360",
      href: "https://github.com/PrashantDes/business-insight-360",
      dates: "Sep 2026",
      active: true,
      description:
        "An interactive Power BI dashboard that unifies finance, sales, marketing, supply-chain, and executive reporting. Supports KPI monitoring, customer/product contribution matrix, regional performance analysis, and forecast accuracy tracking.",
      technologies: [
        "Power BI",
        "Power Query",
        "DAX",
        "Data Modeling",
        "Data Visualization",
        "Business Intelligence",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/PrashantDes/business-insight-360",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/business-insight-360.png",
      video: "",
    },
  ] as Project[],
} as const;
