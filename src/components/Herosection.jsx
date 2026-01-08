import React from "react";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import { GoArrowDown, GoArrowRight } from "react-icons/go";
import AimQuestLogo from "../assets/AimQuest-Logo.png";

const Herosection = () => {
  return (
    <>
      <Navbar />
      <section
        id="Home"
        className="min-h-screen w-full flex items-center justify-center relative overflow-hidden pt-20"
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
            <img src={AimQuestLogo} alt="Background" className="w-[80vw] md:w-[60vw] lg:w-[40vw] animate-pulse-glow grayscale" />
        </div>

        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--primary)]/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--secondary)]/20 rounded-full blur-[120px] animate-float" />

        <div className="relative z-10 container mx-auto px-6 text-center flex flex-col items-center gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-2xl">
              AIMQUEST
              <br />
              <span className="text-gradient">2026</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-gray-400 text-lg md:text-2xl max-w-2xl font-light leading-relaxed"
          >
            Ready to showcase your  <span className="text-white font-semibold">talent</span>, <span className="text-white font-semibold">creativity</span> and <span className="text-white font-semibold">innovative ideas?</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col md:flex-row gap-6 mt-8"
          >
            <a
              href="#Events"
              className="group relative px-8 py-4 bg-[var(--primary)] text-white font-bold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,0,85,0.5)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-[var(--primary)]" />
              <div className="relative flex items-center gap-2">
                EXPLORE EVENTS <GoArrowRight className="text-xl group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
            
            
          </motion.div>
        </div>

        <motion.div
           className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
           animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
        >
       <div className="absolute   bottom-6 flex items-center gap-2">
  <span className="text-xs uppercase tracking-[0.2em]">
    Scroll Down
  </span>
  <GoArrowDown className="text-xl" />
</div>

        </motion.div>
      </section>
    </>
  );
};

export default Herosection;
