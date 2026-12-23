// Role definitions. Each key is a valid ?role= value.
// Drives Hero, About, Skills, Resume and the landing chooser.

export const ROLE_KEYS = ["web", "ai"];
export const DEFAULT_ROLE = "web";

export const roles = {
  web: {
    key: "web",
    label: "Full-Stack Web Developer",
    short: "Web Dev",
    tagline: "Full-Stack Web Developer",

    // Hero
    heroKicker: "SOFTWARE",
    heroWord: "DEVELOPER",
    heroWordClass:
      "text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[12rem] 2xl:text-[15rem] break-words",
    heroLead: "Turning ideas into elegant, production-ready web apps",
    heroRest:
      "by blending clean design, solid engineering, and problem-solving to build fast, scalable products with great user experiences.",

    // About
    aboutSummary:
      "Final-year B.Tech IT student at VIT, Pune, focused on full-stack web development. I build end-to-end products with the MERN stack, React / React Native, FastAPI and the ServiceNow platform — from UI to API to deployment.",

    // Skills — ordered for this role
    skillsHeading: "WEB DEVELOPMENT",
    skillsBlurb:
      "Full-stack expertise across modern web frameworks, platforms, and tooling.",
    skills: [
      {
        category: "Frontend",
        skills: ["React.js", "React Native", "Next.js", "Tailwind"],
      },
      {
        category: "Backend",
        skills: ["Node.js", "Express.js", "FastAPI", "Flask"],
      },
      {
        category: "Languages",
        skills: ["JavaScript", "TypeScript", "C++", "Python", "HTML5", "CSS"],
      },
      {
        category: "Databases",
        skills: ["MongoDB", "MySQL", "SQLite", "ChromaDB"],
      },
      {
        category: "ServiceNow",
        skills: [
          "Business Rules",
          "Flow Designer",
          "Script Includes",
          "GlideAjax",
          "Scoped Apps",
          "Update Sets",
        ],
      },
      {
        category: "Tools",
        skills: ["Git", "Docker", "REST APIs", "Power BI"],
      },
    ],

    // Resume
    resumeTitle: "Full-Stack Web Developer",
    resumeSummary:
      "Final-year B.Tech IT student at VIT, Pune specializing in full-stack web development. Experienced building MERN & React Native applications, REST APIs, and ServiceNow platform solutions end to end, with a focus on maintainable, scalable code.",
    maxFeatured: 6,
    maxMini: 6,
    resumeMaxProjects: 7,
  },

  ai: {
    key: "ai",
    label: "AI Engineer",
    short: "AI",
    tagline: "AI Engineer",

    // Hero
    heroKicker: "ARTIFICIAL INTELLIGENCE",
    heroWord: "AI ENGINEER",
    heroWordClass:
      "text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] 2xl:text-[11rem] break-words lg:whitespace-nowrap",
    heroLead: "Building intelligent, agentic systems from research to production",
    heroRest:
      "by combining machine learning, deep learning and GenAI to turn data into insight and autonomous, real-world impact.",

    // About
    aboutSummary:
      "Final-year B.Tech IT student at VIT, Pune, focused on GenAI and Agentic AI. I build multi-agent systems, agentic RAG applications, and deep-learning models — with two published research papers in applied AI.",

    // Skills — ordered for this role
    skillsHeading: "GENAI / AGENTIC AI",
    skillsBlurb:
      "From classical ML and deep learning to GenAI, multi-agent systems, and RAG.",
    skills: [
      {
        category: "GenAI / Agentic AI",
        skills: [
          "Machine Learning",
          "Data Science",
          "Generative AI",
          "RAG",
          "Multi-Agent Systems",
        ],
      },
      {
        category: "GenAI & Agents",
        skills: [
          "LangChain",
          "LangGraph",
          "LangSmith",
          "HuggingFace",
          "Google Gemini",
          "Claude API",
        ],
      },
      {
        category: "Libraries",
        skills: ["Scikit-learn", "TensorFlow", "Pandas", "NumPy", "Pydantic"],
      },
      {
        category: "Languages",
        skills: ["Python", "C++", "SQL", "JavaScript"],
      },
      {
        category: "Databases",
        skills: ["ChromaDB", "MongoDB", "MySQL", "SQLite"],
      },
      {
        category: "Tools",
        skills: ["Git", "Docker", "FastAPI", "REST APIs"],
      },
    ],

    // Resume
    resumeTitle: "AI Engineer",
    resumeSummary:
      "Final-year B.Tech IT student at VIT, Pune specializing in GenAI and Agentic AI. Experienced building multi-agent systems, agentic RAG applications, and deep-learning models, with two published research papers in applied AI.",
    maxFeatured: 6,
    maxMini: 6,
    resumeMaxProjects: 8,
  },
};

export const isValidRole = (r) => ROLE_KEYS.includes(r);
