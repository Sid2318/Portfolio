// ───────────────────────────────────────────────────────────────────────────
// PROJECT SELECTION — this is the only place you edit to choose which projects
// appear, in what order, per role. Numbers match the project catalogue below.
// • featured = big cards in the Projects section (order = #01, #02, …)
// • resume   = projects listed on that role's résumé (in order)
// • mini     = any résumé project not in featured (shown in the mini carousel)
// ───────────────────────────────────────────────────────────────────────────

import { allProjects } from "./projects";

// Catalogue — number → exact project title (keep in sync with projects.js)
export const CATALOG = {
  1: "DataPilot — AutoML Assistant",
  2: "AssistNow — Multi-Agent AI Incident Resolver",
  3: "DataOven — Auto Context Generation Platform",
  4: "DocuMate — Agentic RAG Document Assistant",
  5: "NexStay — AI-Powered Property Rental Platform",
  6: "CrispCast — Intelligent News Summarization Agent",
  7: "DealBasket — Price Aggregation Platform",
  8: "Real-Time DDoS Attack Detection",
  9: "Skin Cancer Detection — ML & CNNs",
  10: "Gram Nirman Mitra",
  11: "Edufy — AI-Powered Learning Platform",
  12: "CodeSolve AI — Coding Assistant",
  13: "Smart Curve Guardian",
  14: "ServiceNow DocuMate",
};

// ⬇️  EDIT THESE LISTS to change what shows where.
export const selection = {
  web: {
    featured: [7, 11, 5, 14, 3, 10],
    resume: [7, 13, 2],
  },
  ai: {
    featured: [2, 13, 3, 4, 1, 14],
    resume: [2, 13, 7],
  },
};

const byTitle = Object.fromEntries(allProjects.map((p) => [p.title, p]));
const pick = (nums) => nums.map((n) => byTitle[CATALOG[n]]).filter(Boolean);

export const featuredForRole = (role) => pick(selection[role].featured);
export const resumeForRole = (role) => pick(selection[role].resume);

// Mini carousel = every project NOT in this role's featured list.
export const miniForRole = (role) => {
  const feat = new Set(selection[role].featured);
  const allNums = Object.keys(CATALOG).map(Number);
  return pick(allNums.filter((n) => !feat.has(n)));
};
