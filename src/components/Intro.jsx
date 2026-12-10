
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { ArrowUpRight } from "lucide-react";

const Intro = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();

  const completed = useRef(false);
  const frameRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Complete intro only once

  const finishIntro = () => {
    if (completed.current) return;

    completed.current = true;

    cancelAnimationFrame(frameRef.current);

    onCompleteRef.current();
  };

  // Loading progress

  useEffect(() => {
    if (completed.current) return;

    if (reduceMotion) {
      completed.current = true;
      onCompleteRef.current();
      return;
    }

    const duration = 2000;
    const start = performance.now();

    const update = (now) => {
      if (completed.current) return;

      const value = Math.min(
        ((now - start) / duration) * 100,
        100
      );

      setProgress(Math.floor(value));

      if (value < 100) {
        frameRef.current =
          requestAnimationFrame(update);
      } else {
        completed.current = true;
        onCompleteRef.current();
      }
    };

    frameRef.current =
      requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(frameRef.current);
    };
  }, [reduceMotion]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{
        duration: reduceMotion ? 0 : 0.9,
        ease: [0.76, 0, 0.24, 1],
      }}
      className="
        fixed inset-0 z-[200]
        flex items-center justify-center
        overflow-hidden
        bg-[var(--bg-primary)]
        text-[color:var(--text-primary)]
      "
    >
      {/* Background */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0
          grid-background opacity-50
          pointer-events-none
        "
      />

      {/* Ambient Glow */}

      <div
        aria-hidden="true"
        className="
          absolute h-[500px] w-[500px]
          rounded-full
          bg-violet-500/10
          blur-[150px]
          pointer-events-none
        "
      />

      {/* Top Labels */}

      <div
        className="
          absolute inset-x-0 top-8
          flex justify-between
          px-6 md:px-12
          text-[10px] uppercase
          tracking-[0.2em]
          text-[color:var(--text-muted)]
        "
      >
        <span>Independent Developer</span>

        <span>
          Portfolio / {new Date().getFullYear()}
        </span>
      </div>

      {/* Main Content */}

      <div
        className="
          relative z-10 flex w-full
          flex-col items-center px-6
        "
      >
        {/* Animated Logo */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.5,
                  rotate: -90,
                }
          }
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="
            mb-8 flex h-16 w-16
            items-center justify-center
            rounded-2xl
            border border-violet-400/30
            bg-violet-400/10
            text-3xl font-black
            text-[color:var(--accent-secondary)]
          "
        >
          S.
        </motion.div>

        {/* Animated Name */}

        <div
          aria-label="Sereen"
          className="
            flex overflow-hidden
            text-6xl font-black
            tracking-tighter
            sm:text-8xl md:text-9xl
          "
        >
          {"SEREEN.".split("").map(
            (letter, index) => (
              <motion.span
                key={index}
                aria-hidden="true"
                initial={
                  reduceMotion
                    ? false
                    : {
                        y: "110%",
                        opacity: 0,
                      }
                }
                animate={{
                  y: 0,
                  opacity: 1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion
                    ? 0
                    : index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  letter === "."
                    ? "text-[color:var(--accent-primary)]"
                    : "text-[color:var(--text-primary)]"
                }
              >
                {letter}
              </motion.span>
            )
          )}
        </div>

        {/* Subtitle */}

        <motion.p
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 15 }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: reduceMotion ? 0 : 0.5,
            duration: reduceMotion ? 0 : 0.4,
          }}
          className="
            mt-5 text-[10px]
            uppercase tracking-[0.5em]
            text-[color:var(--text-secondary)]
            md:text-xs
          "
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
          className="
            mt-12 h-[2px] w-52
            overflow-hidden rounded-full
            bg-[var(--border-color)]
          "
        >
          <div
            style={{
              width: `${progress}%`,
              background: "var(--gradient-primary)",
            }}
            className="h-full rounded-full"
          />
        </div>

        {/* Progress Percentage */}

        <span
          className="
            mt-4 font-mono
            text-xs tabular-nums
            text-[color:var(--accent-secondary)]
          "
        >
          {String(progress).padStart(2, "0")}%
        </span>
      </div>

      {/* Bottom Labels */}

      <div
        className="
          absolute inset-x-0 bottom-8
          flex items-center justify-between
          px-6 md:px-12
        "
      >
        <span
          className="
            text-[9px] uppercase
            tracking-widest
            text-[color:var(--text-muted)]
          "
        >
          Initializing experience
        </span>

        <button
          type="button"
          onClick={finishIntro}
          className="
            group flex items-center gap-2
            text-xs
            text-[color:var(--text-secondary)]
            transition-colors
            hover:text-[color:var(--accent-primary)]
          "
        >
          Skip intro

          <ArrowUpRight
            size={14}
            className="
              transition-transform
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
            "
          />
        </button>
      </div>
    </motion.div>
  );
};

Intro.propTypes = {
  onComplete: PropTypes.func.isRequired,
};

export default Intro;
