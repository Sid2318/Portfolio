import { useState } from "react";
import { FaLinkedin, FaGithub, FaEnvelope, FaEye } from "react-icons/fa";
import { SiLeetcode, SiCodeforces } from "react-icons/si";
import LightRays from "./LightRays";
import Resume from "./Resume";
import ErrorBoundary from "./ErrorBoundary";
import { useRoleContext } from "../roleContext";

export default function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { role, roleConfig } = useRoleContext();

  const openResume = () => setIsResumeOpen(true);
  const closeResume = () => setIsResumeOpen(false);
  return (
    <section className="relative w-full min-h-screen bg-black text-white overflow-hidden">
      {/* Light Rays Background — isolated so a WebGL failure can't blank the page */}
      <div className="absolute inset-0">
        <ErrorBoundary fallback={null}>
          <LightRays
            raysOrigin="top-center"
            raysColor="#FFFFFF"
            raysSpeed={0}
            lightSpread={1.2}
            rayLength={2.3}
            followMouse={true}
            mouseInfluence={0.3}
            noiseAmount={0.0}
            distortion={0.0}
            className="custom-rays"
          />
        </ErrorBoundary>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center min-h-screen px-4 sm:px-6 md:px-10 lg:px-16 xl:px-18">
        {/* Top Labels */}
        <div className="flex flex-row justify-between items-center gap-3 mb-0">
          <div className="text-xs sm:text-lg md:text-xl font-light tracking-wider">
            {roleConfig.heroKicker}
          </div>
          <div className="text-xs sm:text-lg md:text-xl font-light tracking-wider whitespace-nowrap">
            SCROLL TO EXPLORE
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-10">
          {/* Left Side - Main Text */}
          <div className="flex-1 w-full lg:w-auto">
            {/* Large DEVELOPER Text */}
            <h1
              className={`${roleConfig.heroWordClass} font-black leading-none tracking-tight font-mono mb-4`}
            >
              <b> {roleConfig.heroWord}</b>
            </h1>

            {/* Location */}
            {/* <div className="text-base sm:text-lg font-light tracking-wide mb-8 md:mb-9">
              Based in Madhya Pradesh, India
            </div> */}

            <div className="flex flex-col lg:flex-row w-full lg:w-auto">
              {/* Description */}
              <div className=" lg:max-w-5xl">
                <p className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-light leading-relaxed text-white px-5">
                  <span className="text-gray-500">{roleConfig.heroLead}</span>{" "}
                  {roleConfig.heroRest}
                </p>

                {/* Social Media Links and CV Download */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full mt-8 px-5 gap-6">
                  {/* Social Media Icons */}
                  <div className="flex space-x-4 sm:space-x-6">
                    <a
                      href="https://www.linkedin.com/in/siddhi-m-2763a3306/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-400 transition-colors duration-300 hover:scale-110 transform"
                    >
                      <FaLinkedin size={40} />
                    </a>
                    <a
                      href="https://github.com/Sid2318"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-white transition-colors duration-300 hover:scale-110 transform"
                    >
                      <FaGithub size={40} />
                    </a>
                    <a
                      href="https://leetcode.com/u/kidm_04/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-500 hover:text-orange-400 transition-colors duration-300 hover:scale-110 transform"
                    >
                      <SiLeetcode size={40} />
                    </a>
                    <a
                      href="https://codeforces.com/profile/Sid1823"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-400 hover:text-sky-300 transition-colors duration-300 hover:scale-110 transform"
                    >
                      <SiCodeforces size={38} />
                    </a>
                    <a
                      href="mailto:moholsiddhi18@gmail.com"
                      className="text-red-500 hover:text-red-400 transition-colors duration-300 hover:scale-110 transform group relative"
                      title="moholsiddhi18@gmail.com"
                    >
                      <FaEnvelope size={40} />
                      <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900/90 text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                        moholsiddhi18@gmail.com
                      </span>
                    </a>
                  </div>

                  {/* View Resume Button */}
                  <button
                    onClick={openResume}
                    className="flex items-center space-x-2 bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-base mb-10 sm:mr-4 lg:mr-16"
                  >
                    <FaEye size={18} />
                    <span>View Resume</span>
                  </button>
                </div>
              </div>

              {/* Right Side - Video */}
              <div className="flex-shrink-0 w-full lg:w-auto flex justify-center lg:justify-end mt-8 lg:mt-0 mx-3">
                <div className="w-full max-w-md sm:max-w-lg lg:max-w-xl lg:w-96 xl:w-[450px] h-48 sm:h-56 lg:h-64 xl:h-72 rounded-lg overflow-hidden">
                  <video
                    className="w-full h-full object-cover rounded-lg"
                    autoPlay
                    muted
                    loop
                    playsInline
                  >
                    <source src="/images/video-1.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Role-specific Resume */}
      {isResumeOpen && <Resume role={role} onClose={closeResume} />}
    </section>
  );
}
