import { FaCode, FaBrain, FaArrowRight } from "react-icons/fa";
import { profile } from "../content/profile";
import { roles } from "../content/roles";

const cards = [
  {
    key: "web",
    icon: FaCode,
    title: roles.web.label,
    desc: "MERN apps, REST APIs, React UIs and AI-integrated web products — built end to end.",
    accent: "from-blue-500/20 to-cyan-500/10",
    border: "hover:border-blue-400/60",
    glow: "group-hover:shadow-blue-500/20",
    iconColor: "text-blue-400",
  },
  {
    key: "ai",
    icon: FaBrain,
    title: roles.ai.label,
    desc: "Multi-agent systems, agentic RAG apps and deep-learning models — backed by published research.",
    accent: "from-purple-500/20 to-fuchsia-500/10",
    border: "hover:border-purple-400/60",
    glow: "group-hover:shadow-purple-500/20",
    iconColor: "text-purple-400",
  },
];

export default function RoleLanding({ onChoose }) {
  return (
    <div className="relative min-h-screen w-full bg-black text-white flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-5xl">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-gray-400 tracking-[0.3em] uppercase text-sm mb-4">
            {profile.name}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent mb-4">
            Which role are you hiring for?
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Pick a track and I'll show you the portfolio tailored for it — the
            right projects, skills, and résumé.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.key}
                onClick={() => onChoose(c.key)}
                className={`group text-left relative overflow-hidden rounded-2xl border border-gray-700/50 ${c.border} bg-gradient-to-br from-gray-900/60 to-gray-800/40 backdrop-blur-sm p-8 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl ${c.glow} focus:outline-none focus:ring-2 focus:ring-white/40`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${c.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                <div className="relative z-10">
                  <div
                    className={`w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 ${c.iconColor} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={30} />
                  </div>
                  <h2 className="text-2xl font-bold mb-3">{c.title}</h2>
                  <p className="text-gray-400 leading-relaxed mb-6">{c.desc}</p>
                  <span className="inline-flex items-center gap-2 text-white font-semibold">
                    View portfolio
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-center text-gray-600 text-sm mt-12">
          You can switch roles anytime from the navbar.
        </p>
      </div>
    </div>
  );
}
