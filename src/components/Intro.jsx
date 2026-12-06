
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const Intro = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      onComplete();
      return;
    }

    const duration = 2000;
    const start = performance.now();
    let frame;

    const update = (now) => {
      const value = Math.min(
        ((now - start) / duration) * 100,
        100
      );

      setProgress(Math.floor(value));

      if (value < 100) {
        frame = requestAnimationFrame(update);
      } else {
        onComplete();
      }
    };

    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, [onComplete, reduceMotion]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{
        duration: reduceMotion ? 0 : 0.9,
        ease: [0.76, 0, 0.24, 1],
      }}
      className="fixed inset-0 z-[200] flex
        items-center justify-center overflow-hidden
        bg-[#090b13] text-white"
    >
      {/* Background */}

      <div className="absolute inset-0 grid-background
        opacity-50 pointer-events-none"
      />

      <div className="absolute h-[500px] w-[500px]
        rounded-full bg-violet-600/10
        blur-[150px] pointer-events-none"
      />

      {/* Top Labels */}

      <div className="absolute inset-x-0 top-8
        flex justify-between px-6 md:px-12
        text-[10px] uppercase tracking-[0.2em]
        text-slate-500"
      >
        <span>Independent Developer</span>
        <span>Portfolio / 2026</span>
      </div>

      {/* Main Content */}

      <div className="relative z-10 flex w-full
        flex-col items-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex h-16 w-16
            items-center justify-center rounded-2xl
            border border-violet-400/30
            bg-violet-400/10 text-3xl
            font-black text-violet-300"
        >
          S.
        </motion.div>

        {/* Animated Name */}

        <div
          aria-label="Sereen"
          className="flex overflow-hidden
            text-6xl font-black tracking-tighter
            sm:text-8xl md:text-9xl"
        >
          {"SEREEN.".split("").map((letter, index) => (
            <motion.span
              key={index}
              aria-hidden="true"
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.7,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={
                letter === "."
                  ? "text-violet-400"
                  : "text-white"
              }
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-5 text-[10px] uppercase
            tracking-[0.5em] text-slate-400
            md:text-xs"
        >
          Beyond the code
        </motion.p>

        {/* Progress Bar */}

        <div
          role="progressbar"
          aria-label="Intro progress"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-12 h-[2px] w-52
            overflow-hidden bg-white/10"
        >
          <div
            style={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r
              from-violet-400 to-indigo-400"
          />
        </div>

        <span className="mt-4 font-mono
          text-xs text-violet-300"
        >
          {String(progress).padStart(2, "0")}%
        </span>
      </div>

      {/* Bottom Labels */}

      <div className="absolute inset-x-0 bottom-8
        flex items-center justify-between
        px-6 md:px-12"
      >
        <span className="text-[9px] uppercase
          tracking-widest text-slate-500"
        >
          Initializing experience
        </span>

        <button
          onClick={onComplete}
          className="flex items-center gap-2
            text-xs text-slate-400 hover:text-white"
        >
          Skip intro
          <ArrowUpRight size={14} />
        </button>
      </div>
    </motion.div>
  );
};

export default Intro;
