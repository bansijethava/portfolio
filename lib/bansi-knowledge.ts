/**
 * Bansi Jethava's Verified Portfolio Knowledge Base
 * 
 * IMPORTANT:
 * This file contains strictly verified information about Bansi Jethava.
 * Do not invent projects, achievements, marks, certifications, or experience.
 * If details are not available yet, mark them clearly as not added.
 */

export interface BansiProfile {
  name: string;
  role: string;
  education: {
    degree: string;
    college: string;
    city: string;
    state: string;
    currentSemester: string;
  };
  skills: {
    programming: string[];
    currentLevel: string;
    focus: string;
  };
  interests: {
    primary: string;
    description: string;
  };
  contact: {
    email: string;
    linkedin: string;
    location: string;
  };
  status: {
    projectsNote: string;
    experienceNote: string;
    certificationsNote: string;
  };
}

export const BANSI_KNOWLEDGE: BansiProfile = {
  name: "Bansi Jethava",
  role: "Diploma Computer Engineering Student",
  education: {
    degree: "Diploma in Computer Engineering",
    college: "AVPTI GTU College, Rajkot",
    city: "Rajkot",
    state: "Gujarat",
    currentSemester: "3rd semester",
  },
  skills: {
    programming: ["C programming"],
    currentLevel: "Beginner in technology",
    focus: "Building a strong programming foundation",
  },
  interests: {
    primary: "Web development",
    description: "Exploring the world of building websites and modern web applications.",
  },
  contact: {
    email: "bansijethava143@gmail.com",
    linkedin: "https://www.linkedin.com/in/bansi-jethava-b529973a8/",
    location: "Rajkot, Gujarat, India",
  },
  status: {
    projectsNote:
      "Her projects section is still growing. New projects will be added here as she builds and completes them. Stay tuned! 🚀",
    experienceNote:
      "Bansi was selected as a Google Student Ambassador for Semester 2 of 2026 at AVPTI GTU College, Rajkot, supporting campus developer community learning and collaboration.",
    certificationsNote:
      "Bansi is selected as a Google Student Ambassador (2026 Semester 2) and holds verified credentials including the SCOPE E-Quiz on English Skill Enhancement (90% passing score, Govt. of Gujarat), Code-2-Web at Technoplanet 2025, Google Developer Groups Build with AI 2026, and Web Frontier Technical Hackathon.",
  },
};

export const GOOGLE_STUDENT_AMBASSADOR_INFO = {
  title: "Google Student Ambassador",
  cohort: "2026 — Semester 2",
  institution: "AVPTI GTU College, Rajkot, Gujarat",
  summary:
    "Bansi Jethava was selected as a Google Student Ambassador for Semester 2 of 2026, representing AVPTI GTU College, Rajkot to mentor peers and foster a collaborative developer community.",
};

export const DEVELOPER_INFO = {
  name: "Kaushal Garsaniya",
  role: "Lead Developer & Portfolio Architect",
  description:
    "Kaushal Garsaniya is the talented software developer and collaborator who designed and engineered this entire portfolio website for Bansi Jethava, integrating modern web technologies and AI.",
};

export const SUGGESTED_QUESTIONS = [
  "Who is Bansi?",
  "What does she study?",
  "What are her skills?",
  "What is her interest?",
  "Does she have projects?",
  "How can I contact her?",
] as const;

