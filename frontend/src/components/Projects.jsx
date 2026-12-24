import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import { useRoleContext } from "../roleContext";
import { featuredForRole, miniForRole } from "../content/selection";

// Mini Project Card Component
const MINI_PALETTE = [
  "purple",
  "green",
  "orange",
  "blue",
  "indigo",
  "pink",
  "teal",
  "red",
];

const MiniProjectCard = ({ project, index = 0 }) => {
  const color = project.color || MINI_PALETTE[index % MINI_PALETTE.length];
  const icon = project.icon || "🧩";
  const desc =
    project.short ||
    (Array.isArray(project.description)
      ? project.description[0]
      : project.description);
  const colorClasses = {
    purple: "from-purple-500/20 to-purple-600/20 border-purple-500/30",
    green: "from-green-500/20 to-green-600/20 border-green-500/30",
    orange: "from-orange-500/20 to-orange-600/20 border-orange-500/30",
    blue: "from-blue-500/20 to-blue-600/20 border-blue-500/30",
    indigo: "from-indigo-500/20 to-indigo-600/20 border-indigo-500/30",
    pink: "from-pink-500/20 to-pink-600/20 border-pink-500/30",
    teal: "from-teal-500/20 to-teal-600/20 border-teal-500/30",
    red: "from-red-500/20 to-red-600/20 border-red-500/30",
  };

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex-shrink-0 w-80 bg-gradient-to-br from-gray-800/20 to-gray-900/20 border border-gray-600/30 backdrop-blur-sm rounded-xl p-6 hover:bg-gradient-to-br hover:from-gray-700/30 hover:to-gray-800/30 hover:border-gray-500/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-gray-900/20 cursor-pointer block relative"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300`}
          >
            <span className="text-2xl">{icon}</span>
          </div>
          <div>
            <h4 className="text-white text-lg font-semibold group-hover:text-gray-100 transition-colors">
              {project.title}
            </h4>
            <p className="text-gray-400 text-sm">{project.year}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full bg-gradient-to-r ${
              colorClasses[color].split(" ")[0]
            } opacity-60 group-hover:opacity-100 transition-opacity`}
          ></div>
          <svg
            className="w-4 h-4 text-gray-400 group-hover:text-gray-300 transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed mb-4 group-hover:text-gray-200 transition-colors">
        {desc}
      </p>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className={`px-3 py-1.5 rounded-full text-xs font-medium bg-gray-700/40 border border-gray-600/40 text-gray-300 group-hover:bg-gray-600/50 group-hover:border-gray-500/50 transition-all duration-200`}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Hover effect overlay */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </a>
  );
};

export default function Projects() {
  const { role } = useRoleContext();

  const featured = featuredForRole(role);
  const minis = miniForRole(role);

  return (
    <div id="projects" className="w-full bg-black relative">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/5 via-gray-800/5 to-gray-700/5"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-gray-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-400/5 rounded-full blur-3xl"></div>

      {/* Section Title */}
      <div className="relative z-10 text-center pt-20 pb-12 px-4">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
          PROJECTS
        </h2>
        <div className="w-24 h-0.5 bg-gradient-to-r from-gray-400 to-white mx-auto rounded-full"></div>
        <p className="text-gray-300 text-lg sm:text-xl font-normal leading-relaxed mt-4 max-w-xl mx-auto">
          {role === "ai"
            ? "GenAI, multi-agent systems, and agentic RAG applications built end to end"
            : "Full-stack web applications and products built end to end"}
        </p>
      </div>

      {/* Projects Navigation Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 mb-8">
        <div className="bg-gray-800/20 border border-gray-600/30 backdrop-blur-sm rounded-xl p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-2 h-2 shrink-0 bg-green-400 rounded-full animate-pulse"></div>
              <h3 className="text-white text-lg sm:text-xl font-bold truncate">Featured Projects</h3>
              <span className="shrink-0 bg-gray-700/50 text-gray-300 px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap">
                {featured.length} Projects
              </span>
            </div>
            <div className="flex items-center gap-2 text-gray-300 text-xs sm:text-sm whitespace-nowrap">
              <span>Scroll to explore</span>
              <svg
                className="w-4 h-4 animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* ScrollStack Container */}
      <div className="relative z-10 max-w-8xl mx-auto px-4 mb-16">
        <ScrollStack
          useWindowScroll={true}
          itemDistance={90}
          itemStackDistance={26}
          stackPosition="20%"
          scaleEndPosition="10%"
          baseScale={0.9}
          itemScale={0.01}
        >
          {featured.map((project, index) => (
            <ScrollStackItem
              key={index}
              itemClassName="bg-gray-800/20 border border-gray-600/30 backdrop-blur-lg rounded-xl shadow-2xl min-h-[350px] lg:min-h-[400px]"
            >
              <div className="h-full flex flex-col lg:flex-row gap-4 sm:gap-6 p-4 sm:p-6">
                {/* Project Image */}
                <div className="flex-shrink-0 w-full lg:w-2/5 relative">
                  {project.image && (
                    <div className="relative overflow-hidden rounded-xl border border-gray-600/30 bg-gray-900/20 h-64 lg:h-full">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    </div>
                  )}
                </div>

                {/* Project Info */}
                <div className="flex-1 flex flex-col justify-between min-h-0">
                  {/* Header */}
                  <div className="mb-4">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 mb-3">
                      <div className="flex-1">
                        <h3 className="text-white text-xl lg:text-2xl font-bold mb-2 leading-tight">
                          {project.title}
                        </h3>
                        <div className="text-gray-300 text-sm font-medium">
                          Project #{(index + 1).toString().padStart(2, "0")} •{" "}
                          {project.year}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {project.badge && (
                          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1.5 rounded-full text-xs font-bold">
                            {project.badge}
                          </span>
                        )}
                        {project.link && project.link !== "#" && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-blue-500/20 border border-blue-500/40 text-blue-400 px-3 py-1.5 rounded-md text-xs font-medium hover:bg-blue-500/30 transition-colors duration-200"
                          >
                            View Project
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-3 mb-4 flex-1">
                    {project.description.map((desc, i) => (
                      <p
                        key={i}
                        className="text-gray-300 leading-relaxed text-sm font-normal"
                      >
                        • {desc}
                      </p>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-gray-300 text-sm font-semibold mb-2 uppercase tracking-wider">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-gray-700/40 border border-gray-600/40 text-gray-200 px-2 py-1 rounded-md text-xs font-medium hover:bg-gray-600/40 hover:border-gray-500/40 transition-all duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>

      {/* Mini Projects Section */}
      {minis.length > 0 && (
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 pb-16">
        <div className="text-center mb-8">
          <h3 className="text-white text-2xl sm:text-3xl font-bold mb-3">
            Mini Projects & Experiments
          </h3>
          <div className="w-16 h-0.5 bg-gradient-to-r from-gray-500 to-gray-400 mx-auto rounded-full"></div>
          <p className="text-gray-300 text-base font-normal leading-relaxed mt-3">
            Quick prototypes and learning experiments
          </p>
        </div>

        {/* Horizontal Scrolling Animation */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black to-transparent z-10"></div>

          <div className="flex animate-scroll gap-6 w-max">
            {minis.map((project, index) => (
              <MiniProjectCard key={index} project={project} index={index} />
            ))}
            {/* Duplicate for seamless loop */}
            {minis.map((project, index) => (
              <MiniProjectCard key={`dup-${index}`} project={project} index={index} />
            ))}
          </div>
        </div>

        <style>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            display: flex;
            animation: scroll 60s linear infinite;
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>
      </div>
      )}
    </div>
  );
}
