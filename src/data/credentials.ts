import type { Credential } from "@/types";

export const credentials: Credential[] = [
  {
    id: "just-bsc",
    title: "B.Sc. in Computer Science and Engineering",
    organization: "Jashore University of Science and Technology (JUST)",
    period: "Undergraduate",
    metric: "CGPA 3.67 / 4.00",
    detail:
      "Core coursework across Data Structures, Algorithms, Operating Systems, DBMS, Software Engineering, Computer Architecture, and Machine Learning.",
    category: "education",
  },
  {
    id: "phitron-cse",
    title: "CSE Fundamentals Track",
    organization: "Phitron",
    period: "9 months",
    metric: "99.69% Score",
    detail:
      "Intensive training in C/C++, Object-Oriented Programming, Data Structures, Algorithms, Database Management, and XPSC competitive programming.",
    category: "certification",
  },
  {
    id: "phitron-ml",
    title: "Data Science & Machine Learning",
    organization: "Phitron",
    period: "6 months",
    metric: "90.63% Score",
    detail:
      "Applied machine learning covering supervised learning, feature engineering, scikit-learn, PyTorch, TensorFlow, and model deployment.",
    category: "certification",
  },
  {
    id: "just-iupc-2025",
    title: "JUST Intra-University Programming Contest",
    organization: "Jashore University of Science and Technology",
    period: "2025",
    metric: "Champion",
    detail: "1st place finish in university-wide competitive programming contest.",
    category: "award",
  },
  {
    id: "just-ieee-cs-2026",
    title: "IEEE Computer Society Programming Contest",
    organization: "Jashore University of Science and Technology",
    period: "2026",
    metric: "Champion",
    detail: "1st place finish in the IEEE Computer Society Programming Contest at JUST.",
    category: "award",
  },
];
