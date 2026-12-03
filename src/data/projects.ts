import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "hotel-management",
    title: "Hotel Management System",
    description:
      "Full-stack hotel operations platform with ASP.NET Core (.NET 10) Clean Architecture backend and React 19 dashboard.",
    longDescription:
      "End-to-end hotel management application separating Domain, Application, Infrastructure, and API layers with Entity Framework Core 9 and SQL Server. Supports complete booking lifecycles, role-based access control, and revenue analytics.",
    highlights: [
      "Clean Architecture across Domain, Application, Infrastructure, and Web API layers",
      "Booking state workflow: Pending -> Confirmed -> Checked In -> Checked Out",
      "JWT Bearer authentication with BCrypt hashing for Admin and Staff roles",
      "Real-time KPI dashboard covering occupancy, revenue, and payment tracking",
      "Automated xUnit test suite backed by EF Core InMemory provider",
    ],
    category: "fullstack",
    techStack: [
      "ASP.NET Core (.NET 10)",
      "C#",
      "React 19",
      "SQL Server",
      "EF Core 9",
      "JWT",
      "xUnit",
      "Swagger",
    ],
    githubUrl: "https://github.com/Marwanthe0/HotelManagement",
    featured: true,
    status: "completed",
    year: 2026,
  },
  {
    id: "smart-aquaculture-edge-ai",
    title: "Smart Aquaculture: Edge-AI & IoT",
    description:
      "Autonomous ESP-32 pond telemetry system running on-device TinyML inference and DSP signal filtering.",
    longDescription:
      "Standalone research extension to the JUST CSE undergraduate capstone project. Runs decision tree inference directly on the ESP-32 microcontroller with zero cloud dependency for critical aeration control.",
    highlights: [
      "On-device TinyML decision tree inference executed directly on ESP-32",
      "DSP exponential moving average low-pass filtering for noisy analog sensors",
      "Autonomous fail-safe emergency aeration routines at the hardware edge",
      "Real-time web telemetry dashboard and actuator scheduling",
    ],
    category: "ml",
    techStack: ["C++", "ESP-32", "TinyML", "DSP", "IoT", "JavaScript"],
    githubUrl: "https://github.com/Marwanthe0/smart-aquaculture-edge-ai",
    featured: true,
    status: "completed",
    year: 2026,
  },
  {
    id: "insurance-category-predictor",
    title: "Insurance Premium Predictor",
    description:
      "Full-stack machine learning web app classifying health and car insurance tiers via FastAPI and Streamlit.",
    longDescription:
      "Dual-domain insurance tier classifier predicting Low, Medium, and High premium brackets. Separates training pipelines, REST inference endpoints, and an interactive Streamlit analytics frontend deployed on HuggingFace Spaces.",
    highlights: [
      "Separate RandomForest models trained for health and automobile insurance",
      "FastAPI REST service exposing single and batch /predict endpoints",
      "Interactive Streamlit UI with factor breakdowns and reproducible notebooks",
    ],
    category: "ml",
    techStack: ["Python", "FastAPI", "Streamlit", "scikit-learn", "RandomForest", "pandas"],
    githubUrl: "https://github.com/Marwanthe0/Insurance_Category_Predictor",
    liveUrl: "https://huggingface.co/spaces/marwanthe0/Insurance_Category_predictor",
    featured: true,
    status: "completed",
    year: 2026,
  },
  {
    id: "personality-classifier",
    title: "Personality Classifier",
    description:
      "Introvert vs Extrovert machine learning classifier achieving 92.93% test accuracy across 7 behavioral features.",
    longDescription:
      "Supervised classification pipeline trained on 2,900 records using hyperparameter-tuned Random Forest models, served behind FastAPI and an interactive Gradio web interface.",
    highlights: [
      "92.93% test accuracy via tuned Random Forest on 2,900 behavioral records",
      "Exploratory analysis and feature selection using pandas, Matplotlib, and Seaborn",
      "Deployed live interactive inference interface on HuggingFace Spaces via Gradio",
    ],
    category: "ml",
    techStack: ["Python", "FastAPI", "Gradio", "scikit-learn", "pandas"],
    githubUrl: "https://github.com/Marwanthe0/Personality_Classifier",
    liveUrl: "https://huggingface.co/spaces/marwanthe0/Personality_Classifier",
    featured: true,
    status: "completed",
    year: 2026,
  },
  {
    id: "performance-tracker-anyos",
    title: "Performance Tracker (AnyOS)",
    description:
      "Cross-platform real-time hardware monitor tracking CPU, RAM, GPU, Disk I/O, and Network across Windows, Linux, and macOS.",
    longDescription:
      "System telemetry suite displaying live hardware metrics in the OS tray or top bar alongside an always-on floating HUD and desktop dashboard, packaged with native installers for Windows, Ubuntu/Linux, and macOS.",
    highlights: [
      "Real-time CPU, memory, GPU, network throughput, disk I/O, and battery telemetry",
      "Floating always-on HUD bar and native system tray integration",
      "Dedicated packaging pipelines for Windows (.exe/.zip), Linux (.deb/.run), and macOS",
    ],
    category: "systems",
    techStack: ["Python", "Windows", "Linux", "macOS", "System Telemetry"],
    githubUrl: "https://github.com/Marwanthe0/Performance-Tracker-AnyOS",
    featured: false,
    status: "completed",
    year: 2026,
  },
  {
    id: "deadline-reminder",
    title: "Deadline Reminder Extension",
    description:
      "Privacy-first Chromium Manifest V3 extension syncing Canvas, Moodle, and Google Classroom due dates to calendars.",
    longDescription:
      "Zero-telemetry browser extension that extracts coursework deadlines locally across five LMS platforms and generates Google Calendar links, Outlook events, Notion entries, and RFC 5545 .ics exports.",
    highlights: [
      "Automated extraction across Canvas, Moodle, Google Classroom, Blackboard, and Brightspace",
      "100% offline local storage via chrome.storage.local with zero third-party servers",
      "RFC 5545 .ics export plus one-click Google Calendar and Outlook creation",
    ],
    category: "frontend",
    techStack: ["JavaScript", "Manifest V3", "Chrome APIs", "RFC 5545 (.ics)"],
    githubUrl: "https://github.com/Marwanthe0/Deadline-Reminder",
    featured: false,
    status: "completed",
    year: 2026,
  },
  {
    id: "payroll-management-software",
    title: "Payroll Management Software",
    description:
      "University payroll system built with FastAPI, SQLAlchemy, SQLite, and Streamlit with automated receipt generation.",
    longDescription:
      "Client-server payroll application supporting multi-role staff profiles, soft-delete employee lifecycle, duplicate payroll cycle prevention, allowance/deduction rules, and filtered monthly expense reporting.",
    highlights: [
      "FastAPI REST backend with SQLAlchemy ORM, Pydantic schemas, and Swagger UI",
      "Duplicate payroll guard preventing double disbursement per month and year",
      "Automated salary receipt generation and Pytest TestClient integration suite",
    ],
    category: "fullstack",
    techStack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Streamlit", "Pytest"],
    githubUrl: "https://github.com/Marwanthe0/Payroll_Management_Software",
    featured: false,
    status: "completed",
    year: 2026,
  },
  {
    id: "problem-solving-archive",
    title: "Problem Solving & DSA Archive",
    description:
      "2,200+ C++17/C++20 algorithmic solutions covering Codeforces, CSES, AtCoder, CodeChef, and training sheets.",
    longDescription:
      "Curated repository documenting competitive programming solutions organized by judge, contest round, and algorithmic topic including dynamic programming, graph theory, trees, and number theory.",
    highlights: [
      "2,200+ documented C++17/C++20 solutions across major online judges",
      "Full CSES Problem Set coverage across DP, Graphs, Trees, and Math",
      "CP-31 training sheet solutions (1000 to 1700 Codeforces tiers) and XPSC Phitron tracks",
    ],
    category: "systems",
    techStack: ["C++17", "C++20", "Algorithms", "Data Structures"],
    githubUrl: "https://github.com/Marwanthe0/Problem-Solving",
    featured: false,
    status: "active",
    year: 2026,
  },
];
