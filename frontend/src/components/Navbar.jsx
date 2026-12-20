import { useState } from "react";
import { useRoleContext } from "../roleContext";
import { ROLE_KEYS, roles } from "../content/roles";

export default function Navbar() {
  const [activeButton, setActiveButton] = useState("");
  const { role, setRole } = useRoleContext();

  const navItems = [
    { href: "#", label: "Home", id: "nav-home" },
    { href: "#about", label: "About", id: "nav-about" },
    { href: "#skills", label: "Skills", id: "nav-skills" },
    { href: "#projects", label: "Projects", id: "nav-projects" },
    { href: "#contact", label: "Contact", id: "nav-contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-4 sm:p-6">
      <div className="flex justify-center items-center gap-3 flex-wrap">
        {/* Nav links */}
        <div className="flex space-x-1 sm:space-x-2 bg-black/20 backdrop-blur-md rounded-full px-4 sm:px-6 py-2 border border-white/10">
          {navItems.map((item) => {
            const isActive = activeButton === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`
                  relative px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-300
                  tracking-wide uppercase transition-all duration-300 ease-out
                  group focus:outline-none focus:ring-2 focus:ring-white/50
                  focus:ring-offset-2 focus:ring-offset-black/20 rounded-lg
                  ${isActive ? "text-white font-bold" : "hover:text-white hover:font-semibold"}
                `}
                onClick={() =>
                  setActiveButton(activeButton === item.id ? "" : item.id)
                }
              >
                <span className="relative z-10">{item.label}</span>
                <div
                  className={`
                    absolute inset-0 rounded-lg border transition-all duration-300 ease-out
                    ${isActive
                      ? "border-white/60 bg-white/10 shadow-lg shadow-white/20"
                      : "border-transparent group-hover:border-white/30 group-hover:bg-white/5"
                    }
                  `}
                />
              </a>
            );
          })}
        </div>

        {/* Role switcher */}
        <div className="flex items-center bg-black/20 backdrop-blur-md rounded-full p-1 border border-white/10">
          {ROLE_KEYS.map((key) => {
            const isCurrent = key === role;
            return (
              <button
                key={key}
                onClick={() => !isCurrent && setRole(key)}
                title={`Switch to ${roles[key].label}`}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "bg-white text-black shadow"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {roles[key].short}
              </button>
            );
          })}
          <button
            onClick={() => setRole(null)}
            title="Back to role chooser"
            className="px-2 py-1.5 text-xs text-gray-400 hover:text-white transition-colors"
          >
            ⌂
          </button>
        </div>
      </div>
    </nav>
  );
}
