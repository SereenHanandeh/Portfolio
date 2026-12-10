import { useState, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
} from "framer-motion";

// Theme
import { ThemeProvider } from "./context/ThemeContext";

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

function Portfolio() {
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
      <AnimatePresence>
        {showIntro && (
          <Intro
            key="intro"
            onComplete={handleIntroComplete}
          />
        )}
      </AnimatePresence>

      <div
        inert={showIntro ? "" : undefined}
        aria-hidden={showIntro ? true : undefined}
        className="portfolio-app relative min-h-screen w-full"
      >
        {!showIntro && <CustomCursor />}

        <Navbar />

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

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Portfolio />
    </ThemeProvider>
  );
}