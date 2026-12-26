// "Let's Connect" — accounts on the left, a message box on the right.
// Send opens the visitor's own mail app, pre-addressed to Siddhi (mailto).

import { useState } from "react";
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";
import { SiLeetcode, SiCodeforces } from "react-icons/si";
import { profile } from "../content/profile";

const accounts = [
  {
    label: "LinkedIn",
    value: "siddhi-m",
    href: profile.links.linkedin,
    icon: <FaLinkedin className="w-6 h-6" />,
    color: "text-blue-500",
    external: true,
  },
  {
    label: "GitHub",
    value: "Sid2318",
    href: profile.links.github,
    icon: <FaGithub className="w-6 h-6" />,
    color: "text-gray-200",
    external: true,
  },
  {
    label: "LeetCode",
    value: "kidm_04",
    href: profile.links.leetcode,
    icon: <SiLeetcode className="w-6 h-6" />,
    color: "text-orange-500",
    external: true,
  },
  {
    label: "Codeforces",
    value: "Sid1823",
    href: profile.links.codeforces,
    icon: <SiCodeforces className="w-6 h-6" />,
    color: "text-sky-400",
    external: true,
  },
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: <FaEnvelope className="w-6 h-6" />,
    color: "text-red-500",
    external: false,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    icon: <FaPhoneAlt className="w-5 h-5" />,
    color: "text-green-400",
    external: false,
  },
  {
    label: "Location",
    value: profile.location,
    href: "https://www.google.com/maps/place/Pune,+Maharashtra",
    icon: <FaMapMarkerAlt className="w-5 h-5" />,
    color: "text-purple-400",
    external: true,
  },
];

export default function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedEmail || !trimmedMsg) {
      setError("Please add your email and a short message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("That email doesn't look right — please check it.");
      return;
    }

    setError("");
    const subject = encodeURIComponent(`Portfolio message from ${trimmedEmail}`);
    const body = encodeURIComponent(
      `${trimmedMsg}\n\n— Sent from ${trimmedEmail}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div id="contact" className="w-full bg-black relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/5 via-gray-800/5 to-gray-700/5"></div>
      <div className="hidden sm:block absolute top-20 left-4 sm:left-10 w-56 h-56 sm:w-72 sm:h-72 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="hidden sm:block absolute bottom-20 right-4 sm:right-10 w-72 h-72 sm:w-96 sm:h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-white">Let&apos;s </span>
            <span className="bg-gradient-to-r from-gray-200 via-gray-300 to-gray-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-gray-400 to-white mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* LEFT — accounts */}
          <div className="space-y-6">
            <div>
              <h3 className="text-white text-2xl sm:text-3xl font-bold mb-3">
                Find me online
              </h3>
              <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
                Reach out on any of these — I&apos;m always happy to chat about
                projects, roles, or ideas.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              {accounts.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center gap-2.5 sm:gap-4 p-3 sm:p-4 rounded-xl bg-gray-800/20 border border-gray-700/30 backdrop-blur-sm hover:bg-gray-700/30 hover:border-gray-600/50 transition-all duration-300"
                >
                  <div
                    className={`shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-lg bg-gray-900/40 border border-gray-700/40 flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform duration-300`}
                  >
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm sm:text-base leading-tight">
                      {item.label}
                    </p>
                    <p className="text-gray-400 text-xs sm:text-sm truncate group-hover:text-gray-300 transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — message box */}
          <div className="w-full rounded-2xl bg-gray-800/20 border border-gray-700/40 backdrop-blur-sm p-6 sm:p-8">
            <h3 className="text-white text-2xl sm:text-3xl font-bold mb-2">
              Drop me a message
            </h3>
            <p className="text-gray-400 text-base sm:text-lg mb-6">
              Just drop your email and a message — I&apos;ll connect with you.
            </p>

            <form onSubmit={handleSend} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-gray-300 text-sm font-medium mb-2"
                >
                  Your email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg bg-black/40 border border-gray-700/50 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-gray-300 text-sm font-medium mb-2"
                >
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Siddhi, I'd love to connect about…"
                  className="w-full rounded-lg bg-black/40 border border-gray-700/50 px-4 py-3 text-white placeholder-gray-500 resize-y focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400 transition-colors"
                />
              </div>

              {error && (
                <p className="text-red-400 text-sm" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-black px-8 py-3.5 rounded-lg font-semibold transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl"
              >
                <FaPaperPlane className="w-4 h-4" />
                <span>Send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
