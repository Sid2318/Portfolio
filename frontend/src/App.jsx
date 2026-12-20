import { useEffect, useState } from "react";
import Lenis from "lenis";
import { LenisContext } from "./lenisContext";
import { RoleContext } from "./roleContext";
import { useRole } from "./useRole";
import { roles } from "./content/roles";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  const { role, setRole } = useRole();
  const [lenis, setLenis] = useState(null);

  // Global smooth scrolling — guarded so a Lenis failure never blanks the page.
  useEffect(() => {
    if (!role) return;

    let lenis;
    try {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Lenis init failed; falling back to native scroll.", err);
      return;
    }
    setLenis(lenis);

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href) return;
      if (href === "#") {
        e.preventDefault();
        lenis.scrollTo(0);
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80 });
      }
    };
    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenis(null);
    };
  }, [role]);

  const roleConfig = roles[role];

  return (
    <RoleContext.Provider value={{ role, roleConfig, setRole }}>
      <LenisContext.Provider value={lenis}>
        <div className="bg-black min-h-screen">
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
          <div className="w-full bg-black py-6 text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Siddhi Mohol. All rights reserved.
          </div>
        </div>
      </LenisContext.Provider>
    </RoleContext.Provider>
  );
}
