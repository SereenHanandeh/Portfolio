
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import { useEffect, useState } from "react";

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorType, setCursorType] = useState("default");
  const [pressed, setPressed] = useState(false);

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

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("custom-cursor-active");

    const handleMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      const target = event.target;

      if (!(target instanceof Element)) return;

      if (
        target.closest(
          "input, textarea, select, [contenteditable]"
        )
      ) {
        setVisible(false);
        return;
      }

      setVisible(true);

      if (target.closest('[data-cursor="project"]')) {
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
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    window.addEventListener("blur", handleLeave);

    document.documentElement.addEventListener(
      "mouseleave",
      handleLeave
    );

    return () => {
      document.body.classList.remove(
        "custom-cursor-active"
      );

      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("blur", handleLeave);

      document.documentElement.removeEventListener(
        "mouseleave",
        handleLeave
      );
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const variants = {
    default: {
      width: 36,
      height: 36,
      backgroundColor: "rgba(167,139,250,0)",
      borderColor: "#a78bfa",
    },

    hover: {
      width: 60,
      height: 60,
      backgroundColor: "rgba(167,139,250,0.15)",
      borderColor: "#c4b5fd",
    },

    project: {
      width: 80,
      height: 80,
      backgroundColor: "#c4b5fd",
      borderColor: "#c4b5fd",
    },
  };

  return (
    <>
      {/* Cursor Ring */}

      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed
          left-0 top-0 z-[9999]"
      >
        <motion.div
          variants={variants}
          animate={{
            ...variants[cursorType],
            opacity: visible ? 1 : 0,
            scale: pressed ? 0.8 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 25,
          }}
          className="flex -translate-x-1/2
            -translate-y-1/2 items-center
            justify-center rounded-full border"
        >
          {cursorType === "project" && (
            <span className="text-[10px]
              font-bold text-[#090b13]"
            >
              VIEW ↗
            </span>
          )}
        </motion.div>
      </motion.div>

      {/* Cursor Dot */}

      <motion.div
        aria-hidden="true"
        style={{ x: mouseX, y: mouseY }}
        className="pointer-events-none fixed
          left-0 top-0 z-[9999]"
      >
        <motion.div
          animate={{
            opacity:
              visible && cursorType === "default"
                ? 1
                : 0,
          }}
          className="h-1.5 w-1.5
            -translate-x-1/2 -translate-y-1/2
            rounded-full bg-violet-200"
        />
      </motion.div>
    </>
  );
};

export default CustomCursor;
