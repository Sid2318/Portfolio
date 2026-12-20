// Shared profile data (role-independent) — single source of truth.
// Source: Siddhi's latest resume ("Skills (1).pdf") + GitHub (github.com/Sid2318).

export const profile = {
  name: "Siddhi Mohol",
  email: "moholsiddhi18@gmail.com",
  phone: "+91 90224 81265",
  location: "Pune, India",
  links: {
    linkedin: "https://www.linkedin.com/in/siddhi-m-2763a3306/",
    github: "https://github.com/Sid2318",
    leetcode: "https://leetcode.com/u/kidm_04/",
    codeforces: "https://codeforces.com/profile/Sid1823",
  },

  education: {
    school: "Vishwakarma Institute of Technology, Pune",
    degree: "B.Tech, Information Technology",
    cgpa: "9.07",
    period: "2023 – 2027",
    scores: "MHT-CET 97.48%ile · JEE 92.48%ile · 12th 74.83% · 10th 82%",
  },

  // `order` controls where each role leads. Lower = higher on that role's resume.
  experience: [
    {
      company: "Roche",
      role: "ServiceNow Developer Intern",
      period: "Jun 2026 – Present",
      order: { web: 1, ai: 2 },
      bullets: [
        "Collaborated with senior ServiceNow developers on requirement discussions, solution implementation, debugging, and edge-case validation; translated business requirements into maintainable platform code following enterprise standards.",
        "Applied ServiceNow development capabilities — Business Rules, Flow Designer, Script Includes, GlideAjax, Client Scripts, UI Policies, UI Actions, Scoped Applications, and Update Sets.",
        "Built an automated Update Set Documentation Generator, reducing manual documentation effort by ~60–70%.",
        "Designed and developed DocuMate, a custom ServiceNow scoped application with reusable Word/HTML templates, dynamic field mapping, validation workflows, automated document generation, and email delivery.",
      ],
    },
    {
      company: "AlgoAnalytics",
      role: "Full Stack Intern",
      period: "Nov 2025 – Jul 2026",
      order: { web: 2, ai: 3 },
      bullets: [
        "Developed and enhanced application features using React.js and React Native, focusing on responsive interfaces and reusable components.",
        "Improved UI interactions through animations and optimized frontend workflows.",
        "Resolved state persistence issues using Zustand Persistence, improving reliability and user experience.",
        "Contributed to production-level code with an emphasis on maintainability, performance, and scalable development.",
      ],
    },
    {
      company: "Tech Mahindra",
      role: "Project Intern",
      period: "Sep 2025 – Nov 2025",
      order: { web: 3, ai: 1 },
      bullets: [
        "Working on Smart DNS Pattern Detection — capturing DNS traffic, extracting network features, and applying Machine Learning for anomaly detection.",
        "Exploring network traffic analysis and intelligent threat-detection techniques.",
      ],
    },
  ],

  publications: [
    {
      title:
        "The Future of Skin Cancer Detection: Machine Learning and Convolutional Neural Networks",
      venue: "IEEE Xplore · ICDICI 2024",
    },
    {
      title: "Smart Curve Guardian: Real-Time Vehicle Threat Detection",
      venue: "IET · ICRTCIS 2025",
    },
  ],

  achievements: [
    { icon: "🏆", title: "SIH'24 Finalist", note: "Smart India Hackathon" },
    { icon: "🚀", title: "Innovate & Inspire S13", note: "Winner" },
    { icon: "🎯", title: "ISIH'24", note: "Winner" },
    { icon: "🏅", title: "National RollBall Champion", note: "6th & 8th Nationals" },
  ],

  certificates: [
    { title: "Deep Learning Specialization — DeepLearning.AI", tags: ["ai"] },
    {
      title: "Career Essentials in Generative AI — Microsoft & LinkedIn",
      tags: ["ai", "web"],
    },
    {
      title: "ServiceNow Certified System Administrator (CSA)",
      tags: ["web"],
    },
    {
      title: "ServiceNow Certified Application Developer (CAD)",
      tags: ["web"],
    },
    { title: "Unity Essentials Pathway — Unity", tags: ["web"] },
    { title: "Unity Junior Programmer — Unity", tags: ["web"] },
    { title: "Python Crash Course: Hands-On Projects — Udemy", tags: ["ai", "web"] },
    { title: "Java OOP: Object-Oriented Programming — Udemy", tags: ["web"] },
    { title: "210+ Exercises: Python Standard Libraries — Udemy", tags: ["ai"] },
  ],
};
