import { useRoleContext } from "../roleContext";
import { profile } from "../content/profile";

const achievements = [
  {
    emoji: "🏆",
    title: "SIH'24 Finalist",
    result: "Runner Up",
    glow: "from-yellow-500/20 to-orange-500/10",
    border: "border-yellow-500/20",
    borderHover: "group-hover:border-yellow-500/40",
    iconColor: "text-yellow-400",
    iconBg: "bg-yellow-400/10",
    subColor: "text-yellow-300/80",
  },
  {
    emoji: "🚀",
    title: "Innovate & Inspire S13",
    result: "Winner",
    glow: "from-purple-500/20 to-blue-500/10",
    border: "border-purple-500/20",
    borderHover: "group-hover:border-purple-500/40",
    iconColor: "text-purple-400",
    iconBg: "bg-purple-400/10",
    subColor: "text-purple-300/80",
  },
  {
    emoji: "🎯",
    title: "ISIH'24 Winner",
    result: "Winner",
    glow: "from-green-500/20 to-teal-500/10",
    border: "border-green-500/20",
    borderHover: "group-hover:border-green-500/40",
    iconColor: "text-green-400",
    iconBg: "bg-green-400/10",
    subColor: "text-green-300/80",
  },
  {
    emoji: "🏅",
    title: "National RollBall Champion",
    result: "2nd Place",
    glow: "from-red-500/20 to-pink-500/10",
    border: "border-red-500/20",
    borderHover: "group-hover:border-red-500/40",
    iconColor: "text-red-400",
    iconBg: "bg-red-400/10",
    subColor: "text-red-300/80",
  },
];

const About = () => {
  const { roleConfig } = useRoleContext();
  // Fixed year-wise order (most recent first): Roche → AlgoAnalytics → Tech Mahindra.
  const experience = profile.experience;
  return (
    <div
      id="about"
      className="w-full bg-black min-h-screen py-16 sm:py-20 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/5 via-gray-800/5 to-gray-700/5"></div>
      <div className="hidden sm:block absolute top-20 left-10 w-72 h-72 bg-gray-500/5 rounded-full blur-3xl"></div>
      <div className="hidden sm:block absolute bottom-20 right-10 w-96 h-96 bg-gray-400/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-10 sm:mb-4 mt-1.5">
          <h2 className="text-white text-4xl sm:text-5xl lg:text-8xl font-black bg-gradient-to-r from-gray-200 via-gray-300 to-gray-400 bg-clip-text text-transparent animate-fadeIn">
            ABOUT ME
          </h2>
        </div>

        {/* Bio Section */}
        <div className="mb-8">
          <p className="text-gray-200 text-lg leading-relaxed text-center max-w-4xl mx-auto">
            {roleConfig.aboutSummary}
          </p>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Side - Image */}
          <div className="w-full lg:w-1/3 relative animate-slideInLeft group">
            {/* Image with glass effect */}
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-tr from-gray-800/30 to-gray-700/30 p-1 backdrop-blur-sm border border-gray-600/20">
              <div className="absolute -inset-0.5 bg-gradient-to-tr from-gray-500/20 to-gray-300/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src="/images/profile.jpg"
                  alt="Siddhi Mohol"
                  className="w-full h-auto object-cover rounded-xl shadow-xl transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="w-full lg:w-2/3 space-y-8 animate-slideInRight">
            {/* Experience Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-0.5 w-8 bg-gradient-to-r from-blue-400 to-blue-300"></div>
                <h3 className="text-xl font-bold text-white">Experience</h3>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:gap-4">
                {experience.map((exp) => (
                  <div
                    key={exp.company}
                    className="bg-gradient-to-br from-gray-900/40 to-gray-800/40 backdrop-blur-sm border border-gray-700/30 rounded-xl p-3 sm:p-5 hover:border-blue-500/40 transition-all duration-300 group hover:shadow-lg hover:shadow-blue-500/10 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative z-10">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 sm:mb-3 gap-1.5 sm:gap-2">
                        <h4 className="text-base sm:text-xl font-semibold text-white group-hover:text-blue-400 transition-colors leading-tight">
                          {exp.company}
                        </h4>
                        <span className="self-start px-2.5 py-1 bg-blue-500/20 text-blue-300 rounded-full text-[11px] sm:text-xs whitespace-nowrap">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-blue-300/90 font-medium text-sm sm:text-base mb-1.5 sm:mb-2">
                        {exp.role}
                      </p>
                      <p className="text-gray-400 text-xs sm:text-sm">{exp.bullets[0]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-0.5 w-8 bg-gradient-to-r from-yellow-400 to-yellow-300"></div>
                <h3 className="text-xl font-bold text-white">Achievements</h3>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                {achievements.map((ach) => (
                  <div
                    key={ach.title}
                    className="bg-gradient-to-br from-gray-900/40 to-gray-800/40 backdrop-blur-sm rounded-xl overflow-hidden group relative"
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-tr ${ach.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    ></div>
                    <div
                      className={`border ${ach.border} ${ach.borderHover} p-3 sm:p-4 transition-colors duration-300 relative z-10 h-full`}
                    >
                      <div className="flex items-center gap-2 sm:gap-3 mb-2">
                        <span
                          className={`${ach.iconColor} text-lg sm:text-xl ${ach.iconBg} p-1.5 sm:p-2 rounded-full shrink-0`}
                        >
                          {ach.emoji}
                        </span>
                        <h4 className="text-white font-bold text-sm sm:text-lg leading-tight">
                          {ach.title}
                        </h4>
                      </div>
                      <p className={`${ach.subColor} text-xs sm:text-sm`}>
                        {ach.result}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Publications Section - Modern Design */}
        <div className="mt-16 pt-8 border-t border-gray-800/50">
          <div className="flex items-center gap-3 mb-6 justify-center">
            <div className="h-0.5 w-8 bg-gradient-to-r from-gray-400 to-white"></div>
            <h3 className="text-2xl font-bold text-white text-center">
              Publications
            </h3>
            <div className="h-0.5 w-8 bg-gradient-to-r from-white to-gray-400"></div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            <div className="bg-gradient-to-br from-gray-900/40 to-gray-800/40 backdrop-blur-sm border border-gray-700/30 rounded-xl p-4 sm:p-6 hover:border-orange-500/40 transition-all duration-300 group hover:shadow-lg hover:shadow-orange-500/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <h4 className="text-base sm:text-xl font-semibold text-white group-hover:text-orange-400 transition-colors mb-3">
                  The Future of Skin Cancer Detection: ML & CNNs
                </h4>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 sm:px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-xs sm:text-sm">
                    IEEE ICDICI 2024
                  </span>
                </div>
                <p className="text-gray-400 text-xs sm:text-sm">
                  Research paper on innovative machine learning applications for
                  early skin cancer detection.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-900/40 to-gray-800/40 backdrop-blur-sm border border-gray-700/30 rounded-xl p-4 sm:p-6 hover:border-orange-500/40 transition-all duration-300 group hover:shadow-lg hover:shadow-orange-500/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <h4 className="text-base sm:text-xl font-semibold text-white group-hover:text-orange-400 transition-colors mb-3">
                  Smart Curve Guardian: Real-Time Vehicle Threat Detection
                </h4>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 sm:px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-xs sm:text-sm">
                    IET ICRTCIS 2025
                  </span>
                </div>
                <p className="text-gray-400 text-xs sm:text-sm">
                  Research on real-time computer vision systems for vehicle
                  threat detection on curved roads.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out 0.2s forwards;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out 0.4s forwards;
        }
      `}</style>
    </div>
  );
};

export default About;
