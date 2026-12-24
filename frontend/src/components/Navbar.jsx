import { useState } from "react";

export default function Navbar() {
  const [activeButton, setActiveButton] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#", label: "Home", id: "nav-home" },
    { href: "#about", label: "About", id: "nav-about" },
    { href: "#skills", label: "Skills", id: "nav-skills" },
    { href: "#projects", label: "Projects", id: "nav-projects" },
    { href: "#contact", label: "Contact", id: "nav-contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-3 sm:p-6">
      {/* Desktop / tablet: pill nav */}
      <div className="hidden sm:flex justify-center items-center">
        <div className="flex items-center space-x-2 bg-black/20 backdrop-blur-md rounded-full px-6 py-2 border border-white/10">
          {navItems.map((item) => {
            const isActive = activeButton === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`
                  relative whitespace-nowrap px-4 py-2 text-sm font-medium text-gray-300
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
      </div>

      {/* Mobile: hamburger */}
      <div className="sm:hidden flex justify-end">
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
        >
          <div className="relative h-4 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-white rounded-full transition-all duration-300 ${
                menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 -translate-y-1/2 h-0.5 w-5 bg-white rounded-full transition-all duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-white rounded-full transition-all duration-300 ${
                menuOpen ? "bottom-1/2 translate-y-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`sm:hidden absolute right-3 top-16 w-52 origin-top-right transition-all duration-300 ${
          menuOpen
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-1 bg-black/40 backdrop-blur-md rounded-2xl p-2 border border-white/10 shadow-xl shadow-black/30">
          {navItems.map((item) => {
            const isActive = activeButton === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActiveButton(item.id);
                  setMenuOpen(false);
                }}
                className={`
                  px-4 py-2.5 rounded-xl text-sm font-medium tracking-wide uppercase
                  transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50
                  ${isActive
                    ? "text-white font-bold bg-white/10 border border-white/30"
                    : "text-gray-300 border border-transparent hover:text-white hover:bg-white/5"
                  }
                `}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
