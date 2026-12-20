// Master project list — descriptions match the latest resume ("Skills (1).pdf").
// `roles` = which role(s) a project appears under. `featured` = big scroll-stack
// card on the site (and leads the résumé). `mini` = carousel card.

const GH = "https://github.com/Sid2318";

export const allProjects = [
  {
    title: "DataPilot — AutoML Assistant",
    year: "2025",
    link: `${GH}/DataPilot-AutoML-Assistant`,
    image: "/images/Data-Pilot.png",
    roles: ["ai"],
    featured: true,
    description: [
      "Built an interactive Streamlit-based AutoML platform automating data cleaning, EDA, preprocessing, hyperparameter tuning using Optuna, ensemble modeling, and deployment-ready outputs.",
      "Integrated Scikit-learn, XGBoost, LightGBM, SMOTE, and Google Gemini AI to automate classification and regression workflows, visualize model performance, and generate AI-powered insights.",
    ],
    technologies: [
      "Streamlit",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "SMOTE",
      "Google Gemini AI",
      "Optuna",
    ],
  },
  {
    title: "AssistNow — Multi-Agent AI Incident Resolver",
    year: "2026",
    link: `${GH}/AssistNow`,
    roles: ["ai"],
    featured: true,
    badge: "Multi-Agent",
    description: [
      "Built an AI-powered ServiceNow incident-resolution assistant that identifies faulty server-side scripts, reproduces issues in a sandbox, generates minimal fixes, and packages Update Sets for human review.",
      "Designed a five-agent architecture (Lead, Scout, Tester, Solver, Reviewer) with an independent reviewer as a quality gate and a knowledge base storing instance code, call graphs, and change history.",
      "Engineered a security-first workflow where deterministic code controls verdicts, approval gates, and write actions while LLMs provide reasoning only.",
    ],
    technologies: [
      "Multi-Agent AI",
      "LLM",
      "ServiceNow",
      "RAG",
      "Python",
    ],
  },
  {
    title: "DataOven — Auto Context Generation Platform",
    year: "2026",
    link: GH,
    roles: ["ai"],
    featured: true,
    description: [
      "Engineered an enterprise-grade Auto Context Generation platform that transforms heterogeneous datasets into AI-ready Context Cards with business semantics, quality metrics, and usage guardrails.",
      "Built a source-agnostic ingestion pipeline for CSV, Excel, Google Sheets, Snowflake, and RDBMS, with an LLM-powered enrichment engine for column labeling, PII detection, and quality analysis.",
      "Implemented AI-readiness scoring (0–100), portable YAML Context Cards, multi-table relationship detection, and Graphviz schema visualization.",
    ],
    technologies: [
      "Python",
      "Pandas",
      "Streamlit",
      "Claude API",
      "SQLAlchemy",
      "Snowflake",
      "Graphviz",
    ],
  },
  {
    title: "DocuMate — Agentic RAG Document Assistant",
    year: "2025",
    link: `${GH}/DocuMate`,
    image: "/images/docuMate.png",
    roles: ["ai", "web"],
    featured: true,
    description: [
      "Developed an agentic RAG system that autonomously ingests PDF and PPTX documents, generates vector embeddings, and answers contextual user queries.",
      "Engineered a full-stack application using FastAPI, React, and ChromaDB, incorporating persistent vector memory and model caching for efficient document retrieval.",
    ],
    technologies: [
      "FastAPI",
      "React",
      "ChromaDB",
      "RAG",
      "Vector Embeddings",
      "Python",
    ],
  },
  {
    title: "NexStay — AI-Powered Property Rental Platform",
    year: "2025",
    link: `${GH}/NexStay`,
    image: "/images/Nexstay.png",
    roles: ["web", "ai"],
    featured: true,
    description: [
      "Developed a full-stack MERN application enabling guests and hosts to manage property rentals, inspired by Airbnb.",
      "Integrated an AI chatbot using Groq Llama-3.1-8B-Instant and LangGraph for booking assistance, recommendations, and intelligent query handling.",
      "Implemented property listings, booking management, PDF downloads, and multi-role authentication for guests, hosts, and administrators.",
    ],
    technologies: [
      "MERN Stack",
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Groq",
      "LangGraph",
    ],
  },
  {
    title: "CrispCast — Intelligent News Summarization Agent",
    year: "2025",
    link: `${GH}/CrispCast`,
    image: "/images/CrispCast.png",
    roles: ["ai", "web"],
    featured: true,
    description: [
      "Developed an intelligent news summarization agent that autonomously fetches, scrapes, and summarizes articles using HuggingFace NLP models.",
      "Designed a retrieval and summarization pipeline using FastAPI and React, enabling date-based news discovery through a responsive interface.",
    ],
    technologies: ["FastAPI", "React", "HuggingFace", "NLP", "Python"],
  },
  {
    title: "DealBasket — Price Aggregation Platform",
    year: "2026",
    link: `${GH}/DealBasket`,
    roles: ["web"],
    featured: true,
    description: [
      "Built and architected a scalable MERN-based price aggregation platform with automated product-scraping pipelines using Puppeteer and Cheerio.",
      "Engineered secure JWT and bcrypt role authentication, protected routes, optimized REST APIs, and rate limiting.",
      "Implemented real-time price tracking using WebSockets, plus Redis caching and database indexing to reduce API latency.",
    ],
    technologies: [
      "MERN Stack",
      "Puppeteer",
      "Cheerio",
      "JWT",
      "WebSockets",
      "Redis",
      "REST API",
    ],
  },
  {
    title: "Real-Time DDoS Attack Detection",
    year: "2024",
    link: `${GH}/RealTime-DDOS-Attack-Detection`,
    image: "images/ddos.png",
    roles: ["ai"],
    featured: true,
    description: [
      "Captured network traffic using Scapy and processed network features through a trained machine learning model for anomaly detection.",
      "Demonstrated detection on a live web server under a controlled DoS attack simulation using hping3 on Kali Linux.",
    ],
    technologies: [
      "Scapy",
      "Python",
      "Machine Learning",
      "Kali Linux",
      "Network Security",
    ],
  },
  {
    title: "Skin Cancer Detection — ML & CNNs",
    year: "2024",
    link: `${GH}/DerMyON`,
    image: "/images/skinCancer.png",
    roles: ["ai"],
    featured: true,
    badge: "IEEE Published",
    description: [
      "Engineered a deep learning-based skin cancer detection system using a Hybrid CNN-Autoencoder Model to improve feature extraction and classification.",
      "Developed a web-based platform using HTML, CSS, and Machine Learning, enabling users to upload skin lesion images for analysis with continuous model improvement through medical feedback.",
    ],
    technologies: [
      "CNN",
      "Autoencoder",
      "Deep Learning",
      "Medical AI",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Gram Nirman Mitra",
    year: "2024",
    link: `${GH}/Gram-Nirman-Mitra`,
    image: "/images/GramMitra.png",
    roles: ["web"],
    featured: true,
    badge: "SIH Finalist",
    description: [
      "Developed an immersive, multiplayer, multilingual Unity-based game for rural planning, integrating Mapbox for real-world GIS data and Photon Engine for real-time multiplayer interactions.",
      "Designed interactive features including markets, panchayats, and infrastructure planning to promote sustainability awareness, financial literacy, and strategic decision-making.",
    ],
    technologies: [
      "Unity",
      "C#",
      "Mapbox SDK",
      "Photon Engine",
      "GIS",
      "Multiplayer Networking",
    ],
  },

  // ---- Mini projects / experiments ----
  {
    title: "Edufy — AI-Powered Learning Platform",
    year: "2025",
    link: `${GH}/Edufy`,
    roles: ["ai", "web"],
    mini: true,
    icon: "🎓",
    color: "purple",
    description: [
      "Built a full-stack AI learning platform that turns documents into structured study sessions with contextual Q&A, flashcards, and automated question generation.",
      "Implemented an end-to-end RAG pipeline using FastAPI, LangChain, ChromaDB, and HuggingFace embeddings, with a React and Tailwind frontend.",
    ],
    technologies: ["FastAPI", "LangChain", "ChromaDB", "HuggingFace", "React"],
  },
  {
    title: "CodeSolve AI — Coding Assistant",
    year: "2025",
    link: `${GH}/CodeSolve-AI`,
    roles: ["ai", "web"],
    mini: true,
    icon: "⚡",
    color: "green",
    badge: "Technov8 Top 10",
    description: [
      "Developed an AI-powered coding assistant integrating Google Gemini API with a Flask backend and responsive UI.",
      "Addressed context preservation, incomplete responses, and real-time code debugging. Top 10 finalist at Technov8 Hackathon.",
    ],
    technologies: ["Flask", "Google Gemini API", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Smart Curve Guardian",
    year: "2025",
    link: `${GH}/Smart-Curve-Guardian`,
    roles: ["ai"],
    mini: true,
    icon: "🚗",
    color: "orange",
    badge: "IET Published",
    description: [
      "Designed an ML-based road safety system to detect approaching vehicles in blind spots using IoT and AI.",
      "Presented at ICRTCIS 2025 (6th International Conference on Recent Trends in Communication & Intelligent Systems).",
    ],
    technologies: ["Machine Learning", "IoT", "Computer Vision", "Python"],
  },
  {
    title: "ML Notebooks",
    year: "2024",
    link: `${GH}/Machine-Learning`,
    roles: ["ai"],
    mini: true,
    icon: "🤖",
    color: "pink",
    description: [
      "Jupyter notebooks for data analysis, model training, and ML experiments.",
    ],
    technologies: ["Python", "Jupyter", "Pandas"],
  },
  {
    title: "DeepLearning",
    year: "2024",
    link: `${GH}/DeepLeaning`,
    roles: ["ai"],
    mini: true,
    icon: "🧮",
    color: "red",
    description: [
      "Deep learning models for image classification and object detection.",
    ],
    technologies: ["Python", "TensorFlow", "Keras"],
  },
  {
    title: "Chat Application",
    year: "2024",
    link: `${GH}/Chat-Application`,
    roles: ["web"],
    mini: true,
    icon: "💬",
    color: "blue",
    description: ["Real-time chat application with live messaging and a modern UI."],
    technologies: ["JavaScript", "Node.js", "WebSockets"],
  },
  {
    title: "QuizAPP",
    year: "2024",
    link: `${GH}/QuizAPP--AppDev`,
    roles: ["web"],
    mini: true,
    icon: "📝",
    color: "indigo",
    description: [
      "Quiz application with multiple-choice questions and user authentication.",
    ],
    technologies: ["Java", "Android Studio"],
  },
  {
    title: "GlassME",
    year: "2024",
    link: `${GH}/Mini-Projects/tree/main/GlassME`,
    roles: ["web", "ai"],
    mini: true,
    icon: "🕶️",
    color: "teal",
    description: ["Apply Snapchat-style glasses filters in the browser."],
    technologies: ["React", "CSS", "FastAPI"],
  },
];

// ---- Derived views the UI consumes ----
export const featuredProjects = allProjects.filter((p) => p.featured);
export const miniProjects = allProjects
  .filter((p) => p.mini)
  .map((p) => ({ ...p, description: p.description.join(" ") }));

export const projectsForRole = (list, role) =>
  list.filter((p) => !p.roles || p.roles.includes(role));

// Résumé uses the full set (featured first) for a role.
export const resumeProjectsForRole = (role) =>
  allProjects.filter((p) => p.roles.includes(role));
