
import { useState, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
} from "framer-motion";

// Global Components
import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import CustomCursor from "./components/CustomCursor";

// Website Sections
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certificates from "./components/Certificate";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Styles
import "./index.css";


function App() {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem("sereen-intro");
    } catch {
      return true;
    }
  });

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);

    try {
      sessionStorage.setItem("sereen-intro", "true");
    } catch {
      // Storage may be unavailable
    }
  }, []);

  // Prevent scrolling during the intro

  useEffect(() => {
    if (!showIntro) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showIntro]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Cinematic Intro */}

      <AnimatePresence>
        {showIntro && (
          <Intro
            key="intro"
            onComplete={handleIntroComplete}
          />
        )}
      </AnimatePresence>

      {/* Main Website */}

      <div
        inert={showIntro ? "" : undefined}
        aria-hidden={showIntro ? true : undefined}
        className="relative min-h-screen w-full
          bg-[#090b13] text-white"
      >
        {/* Interactive Cursor */}

        {!showIntro && <CustomCursor />}

        {/* Global Navigation */}

        <Navbar />

        {/* Main Content */}

        <motion.main
          initial={false}
          animate={{
            opacity: showIntro ? 0 : 1,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <HeroSection />
          <About />
          <Projects />
          <Skills />
          <Certificates />
          <Contact />
        </motion.main>

        {/* Footer */}

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
