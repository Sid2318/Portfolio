import { FaDownload, FaTimes } from "react-icons/fa";
import { profile } from "../content/profile";
import { roles } from "../content/roles";
import { resumeForRole } from "../content/selection";

const byRole = (arr, role) => arr.filter((x) => !x.tags || x.tags.includes(role));

// A clean, print-to-PDF résumé tailored to the active role.
export default function Resume({ role, onClose }) {
  const cfg = roles[role];

  const projects = resumeForRole(role);
  // Fixed year-wise order: Roche → AlgoAnalytics → Tech Mahindra.
  const experience = profile.experience;
  const certs = byRole(profile.certificates, role).slice(0, 6);
  const skillGroups = cfg.skills;

  const handlePrint = () => window.print();

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-start justify-center overflow-auto p-4 resume-overlay">
      {/* Controls */}
      <div className="fixed top-4 right-4 z-[60] flex gap-3 resume-controls">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
        >
          <FaDownload size={14} /> Download PDF
        </button>
        <button
          onClick={onClose}
          className="bg-red-500 hover:bg-red-600 text-white rounded-lg w-11 h-11 flex items-center justify-center shadow-lg"
          aria-label="Close resume"
        >
          <FaTimes />
        </button>
      </div>

      {/* The printable sheet */}
      <div
        id="resume-sheet"
        className="resume-sheet bg-white text-gray-900 w-full max-w-[820px] my-10 shadow-2xl px-10 py-9 leading-relaxed"
      >
        {/* Header */}
        <header className="border-b-2 border-gray-900 pb-4 mb-5">
          <h1 className="text-3xl font-black tracking-tight">{profile.name}</h1>
          <p className="text-lg font-semibold text-gray-700 mt-0.5">
            {cfg.resumeTitle}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mt-2">
            <span>{profile.email}</span>
            <span>{profile.phone}</span>
            <a className="text-blue-700 underline" href={profile.links.linkedin}>
              LinkedIn
            </a>
            <a className="text-blue-700 underline" href={profile.links.github}>
              GitHub
            </a>
            <a className="text-blue-700 underline" href={profile.links.leetcode}>
              LeetCode
            </a>
            <a className="text-blue-700 underline" href={profile.links.codeforces}>
              Codeforces
            </a>
          </div>
        </header>

        {/* Summary */}
        <Section title="Summary">
          <p className="text-sm text-gray-800">{cfg.resumeSummary}</p>
        </Section>

        {/* Skills */}
        <Section title="Skills">
          <ul className="text-sm text-gray-800 space-y-1">
            {skillGroups.map((g) => (
              <li key={g.category}>
                <span className="font-bold">{g.category}: </span>
                {g.skills.join(", ")}
              </li>
            ))}
          </ul>
        </Section>

        {/* Experience */}
        <Section title="Experience">
          <div className="space-y-3">
            {experience.map((e) => (
              <div key={e.company} className="resume-item">
                <div className="flex justify-between items-baseline">
                  <p className="font-bold text-sm">
                    {e.company} — <span className="font-semibold">{e.role}</span>
                  </p>
                  <span className="text-xs text-gray-600">{e.period}</span>
                </div>
                <ul className="list-disc pl-4 text-sm text-gray-700 space-y-0.5 mt-0.5">
                  {e.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section title="Projects">
          <div className="space-y-3">
            {projects.map((p) => (
              <div key={p.title} className="resume-item">
                <div className="flex justify-between items-baseline">
                  <p className="font-bold text-sm">
                    {p.title}
                    {p.badge ? (
                      <span className="ml-2 text-xs font-semibold text-gray-600">
                        ({p.badge})
                      </span>
                    ) : null}
                  </p>
                  <span className="text-xs text-gray-600">{p.year}</span>
                </div>
                <ul className="list-disc pl-4 text-sm text-gray-700 space-y-0.5 mt-0.5">
                  {p.description.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
                <p className="text-xs text-gray-500 mt-0.5">
                  {p.technologies.slice(0, 7).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* Education */}
        <Section title="Education">
          <div className="flex justify-between items-baseline">
            <p className="font-bold text-sm">{profile.education.school}</p>
            <span className="text-xs text-gray-600">
              {profile.education.period}
            </span>
          </div>
          <p className="text-sm text-gray-700">
            {profile.education.degree} · CGPA {profile.education.cgpa}
          </p>
          <p className="text-xs text-gray-500">{profile.education.scores}</p>
        </Section>

        {/* Publications */}
        {profile.publications.length > 0 && (
          <Section title="Publications">
            <ul className="text-sm text-gray-800 space-y-1 list-disc pl-4">
              {profile.publications.map((pub) => (
                <li key={pub.title}>
                  <span className="font-semibold">{pub.title}</span> —{" "}
                  <span className="text-gray-600">{pub.venue}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* Two-column footer: achievements + certificates */}
        <div className="resume-two-col grid grid-cols-2 gap-6">
          <Section title="Achievements">
            <ul className="text-sm text-gray-800 space-y-0.5 list-disc pl-4">
              {profile.achievements.map((a) => (
                <li key={a.title}>
                  {a.title} — {a.note}
                </li>
              ))}
            </ul>
          </Section>
          <Section title="Certificates">
            <ul className="text-sm text-gray-800 space-y-0.5 list-disc pl-4">
              {certs.map((c) => (
                <li key={c.title}>{c.title}</li>
              ))}
            </ul>
          </Section>
        </div>
      </div>

      {/* Print styles — print only the sheet, compacted to fit A4 pages */}
      <style>{`
        @media print {
          /* A4 page with tight margins */
          @page { size: A4; margin: 10mm; }

          body { background: #fff !important; }
          body * { visibility: hidden !important; }
          #resume-sheet, #resume-sheet * { visibility: visible !important; }
          .resume-overlay { position: static !important; background: #fff !important; padding: 0 !important; overflow: visible !important; }
          .resume-controls { display: none !important; }

          /* Fill the A4 text area and shrink typography so content packs tighter */
          #resume-sheet {
            box-shadow: none !important;
            margin: 0 !important;
            max-width: 100% !important;
            width: 100% !important;
            padding: 0 !important;
            font-size: 10.5px !important;
            line-height: 1.3 !important;
          }

          /* Avoid splitting an entry/section heading across pages */
          .resume-item { break-inside: avoid; page-break-inside: avoid; }
          #resume-sheet h1, #resume-sheet h2 { break-after: avoid; page-break-after: avoid; }

          /* Tighten vertical rhythm: sections, headers, lists */
          #resume-sheet header { padding-bottom: 0.5rem !important; margin-bottom: 0.6rem !important; }
          #resume-sheet section { margin-bottom: 0.55rem !important; }
          #resume-sheet section h2 { margin-bottom: 0.3rem !important; padding-bottom: 0.15rem !important; }
          #resume-sheet .space-y-3 > * + * { margin-top: 0.4rem !important; }
          #resume-sheet ul { margin-top: 0.1rem !important; }
          #resume-sheet ul > li + li { margin-top: 0.05rem !important; }

          /* Single column in print for maximum ATS parseability */
          .resume-two-col { display: block !important; }
          .resume-two-col > section { margin-bottom: 0.55rem !important; }
        }
      `}</style>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-4">
      <h2 className="text-xs font-black uppercase tracking-widest text-gray-900 border-b border-gray-300 pb-1 mb-2">
        {title}
      </h2>
      {children}
    </section>
  );
}
