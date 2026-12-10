
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorType, setCursorType] = useState("default");
  const [pressed, setPressed] = useState(false);

  const { isDark } = useTheme();
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, {
    stiffness: 350,
    damping: 30,
    mass: 0.5,
  });

  const ringY = useSpring(mouseY, {
    stiffness: 350,
    damping: 30,
    mass: 0.5,
  });

  // Enable only on supported devices

  useEffect(() => {
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const update = () => {
      setEnabled(media.matches && !reduceMotion);
    };

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, [reduceMotion]);

  // Mouse events

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      // Keep native cursor inside form fields

      if (
        target.closest(
          "input, textarea, select, [contenteditable], [data-cursor='native']"
        )
      ) {
        setVisible(false);
        setPressed(false);

        document.body.classList.remove(
          "custom-cursor-active"
        );

        return;
      }

      document.body.classList.add(
        "custom-cursor-active"
      );

      setVisible(true);

      if (
        target.closest('[data-cursor="project"]')
      ) {
        setCursorType("project");
      } else if (
        target.closest(
          "a, button, [role='button'], [data-cursor='hover']"
        )
      ) {
        setCursorType("hover");
      } else {
        setCursorType("default");
      }
    };

    const handleLeave = () => {
      setVisible(false);
      setPressed(false);

      document.body.classList.remove(
        "custom-cursor-active"
      );
    };

    const handleDown = () => {
      setPressed(true);
    };

    const handleUp = () => {
      setPressed(false);
    };

    window.addEventListener(
      "mousemove",
      handleMove
    );

    window.addEventListener(
      "mousedown",
      handleDown
    );

    window.addEventListener(
      "mouseup",
      handleUp
    );

    window.addEventListener(
      "blur",
      handleLeave
    );

    document.documentElement.addEventListener(
      "mouseleave",
      handleLeave
    );

    return () => {
      document.body.classList.remove(
        "custom-cursor-active"
      );

      window.removeEventListener(
        "mousemove",
        handleMove
      );

      window.removeEventListener(
        "mousedown",
        handleDown
      );

      window.removeEventListener(
        "mouseup",
        handleUp
      );

      window.removeEventListener(
        "blur",
        handleLeave
      );

      document.documentElement.removeEventListener(
        "mouseleave",
        handleLeave
      );
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  // Theme-aware cursor colors

  const accent = isDark
    ? "#a78bfa"
    : "#7c3aed";

  const highlight = isDark
    ? "#c4b5fd"
    : "#6d28d9";

  const transparent = isDark
    ? "rgba(167,139,250,0)"
    : "rgba(124,58,237,0)";

  // Cursor states

  const variants = {
    default: {
      width: 36,
      height: 36,
      backgroundColor: transparent,
      borderColor: accent,
    },

    hover: {
      width: 60,
      height: 60,
      backgroundColor: isDark
        ? "rgba(167,139,250,0.15)"
        : "rgba(124,58,237,0.15)",
      borderColor: highlight,
    },

    project: {
      width: 80,
      height: 80,
      backgroundColor: highlight,
      borderColor: highlight,
    },
  };

  return (
    <>
      {/* Outer cursor ring */}

      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
        }}
        className="
          pointer-events-none
          fixed left-0 top-0
          z-[9999]
        "
      >
        <div
          className="
            absolute flex
            -translate-x-1/2
            -translate-y-1/2
            items-center justify-center
          "
        >
          <motion.div
            initial={{
              ...variants.default,
              opacity: 0,
              scale: 1,
            }}
            animate={{
              ...variants[cursorType],
              opacity: visible ? 1 : 0,
              scale: pressed ? 0.8 : 1,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 25,
              opacity: {
                duration: 0.15,
              },
              backgroundColor: {
                duration: 0.2,
              },
              borderColor: {
                duration: 0.2,
              },
            }}
            className="
              flex items-center
              justify-center
              rounded-full border
            "
          >
            {cursorType === "project" && (
              <span
                className="
                  whitespace-nowrap
                  text-[10px] font-bold
                  text-[color:var(--on-accent)]
                "
              >
                VIEW ↗
              </span>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Inner cursor dot */}

      <motion.div
        aria-hidden="true"
        style={{
          x: mouseX,
          y: mouseY,
        }}
        className="
          pointer-events-none
          fixed left-0 top-0
          z-[9999]
        "
      >
        <div
          className="
            absolute
            -translate-x-1/2
            -translate-y-1/2
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 1,
            }}
            animate={{
              opacity:
                visible &&
                cursorType === "default"
                  ? 1
                  : 0,
              scale: pressed ? 0.7 : 1,
            }}
            transition={{
              duration: 0.15,
            }}
            className="
              h-1.5 w-1.5
              rounded-full
              bg-[var(--accent-secondary)]
            "
          />
        </div>
      </motion.div>
    </>
  );
};

export default CustomCursor;
