
import { useRef } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  ArrowDown,
  Code2,
  Terminal,
  Layers3,
  Database,
  Sparkles,
} from "lucide-react";

// ========================================
// Animation Configuration
// ========================================

const ease = [0.22, 1, 0.36, 1];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease,
    },
  },
};

// ========================================
// Technologies
// ========================================

const technologies = [
  "React",
  "Angular",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
];

// ========================================
// Magnetic Button
// ========================================

const MagneticButton = ({
  children,
  href,
  primary = false,
}) => {
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 200,
    damping: 18,
  });

  const springY = useSpring(y, {
    stiffness: 200,
    damping: 18,
  });

  const handleMouseMove = (event) => {
    if (reduceMotion) return;

    const rect =
      event.currentTarget.getBoundingClientRect();

    x.set(
      (event.clientX - rect.left - rect.width / 2) *
        0.18
    );

    y.set(
      (event.clientY - rect.top - rect.height / 2) *
        0.18
    );
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      style={{
        x: springX,
        y: springY,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      whileTap={{ scale: 0.97 }}
      className={`group inline-flex min-h-[54px]
        items-center justify-center gap-3
        rounded-xl px-6 py-4 text-sm font-semibold
        transition-colors duration-300
        ${
          primary
            ? "bg-violet-300 text-[#090b13] hover:bg-white"
            : "border border-white/10 bg-white/5 text-white hover:border-violet-400/50"
        }`}
    >
      {children}
    </motion.a>
  );
};

// ========================================
// Floating Technology Card
// ========================================

const FloatingCard = ({
  icon: Icon,
  label,
  className,
  delay = 0,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.8,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: reduceMotion ? 0 : [0, -10, 0],
      }}
      transition={{
        opacity: {
          duration: 0.6,
          delay,
        },
        scale: {
          duration: 0.6,
          delay,
        },
        y: {
          duration: 5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
      className={`pointer-events-none absolute
        z-20 flex items-center gap-2 rounded-xl
        border border-violet-400/20
        bg-[#191827]/95 px-4 py-3
        shadow-2xl backdrop-blur-xl
        ${className}`}
    >
      <Icon
        size={17}
        className="text-violet-300"
      />

      <span className="whitespace-nowrap
        text-xs font-medium text-slate-200">
        {label}
      </span>
    </motion.div>
  );
};

// ========================================
// Interactive Code Editor
// ========================================

const CodeEditor = () => {
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, {
    stiffness: 120,
    damping: 20,
  });

  const mouseY = useSpring(y, {
    stiffness: 120,
    damping: 20,
  });

  const rotateX = useTransform(
    mouseY,
    [-0.5, 0.5],
    [8, -8]
  );

  const rotateY = useTransform(
    mouseX,
    [-0.5, 0.5],
    [-8, 8]
  );

  const handleMouseMove = (event) => {
    if (reduceMotion) return;

    const rect =
      event.currentTarget.getBoundingClientRect();

    x.set(
      (event.clientX - rect.left) / rect.width -
        0.5
    );

    y.set(
      (event.clientY - rect.top) / rect.height -
        0.5
    );
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-xl"
      style={{ perspective: 1200 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
    >
      {/* Ambient Glow */}

      <div className="pointer-events-none absolute
        -inset-8 rounded-full bg-violet-600/10
        blur-[100px]"
      />

      {/* Floating Cards */}

      <FloatingCard
        icon={Code2}
        label="Frontend"
        className="-left-3 -top-5 sm:-left-8"
        delay={0.5}
      />

      <FloatingCard
        icon={Database}
        label="PostgreSQL"
        className="-bottom-5 -right-2 sm:-right-8"
        delay={0.8}
      />

      <FloatingCard
        icon={Layers3}
        label="Full Stack"
        className="right-2 -top-10 hidden sm:flex"
        delay={1}
      />

      {/* Editor Window */}

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease }}
        className="relative overflow-hidden
          rounded-2xl border border-violet-400/20
          bg-[#10111b]
          shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
      >
        {/* Editor Header */}

        <div className="flex items-center
          justify-between border-b
          border-white/10 bg-white/[0.03]
          px-5 py-4"
        >
          <div className="flex gap-2">
            <span className="h-2.5 w-2.5
              rounded-full bg-rose-400"
            />

            <span className="h-2.5 w-2.5
              rounded-full bg-amber-400"
            />

            <span className="h-2.5 w-2.5
              rounded-full bg-emerald-400"
            />
          </div>

          <span className="font-mono
            text-xs text-slate-500">
            developer.ts
          </span>

          <Terminal
            size={16}
            className="text-slate-500"
          />
        </div>

        {/* Editor Tabs */}

        <div className="flex border-b
          border-white/5 bg-black/10"
        >
          <div className="flex items-center gap-2
            border-b border-violet-400
            bg-violet-400/5 px-5 py-3"
          >
            <span className="rounded bg-blue-500/20
              px-1 text-[10px] font-bold
              text-blue-400">
              TS
            </span>

            <span className="font-mono
              text-xs text-slate-300">
              developer.ts
            </span>
          </div>
        </div>

        {/* Code Content */}

        <div className="overflow-x-auto
          px-4 py-8 font-mono text-[11px]
          leading-8 sm:px-6 sm:text-sm"
        >
          <div className="flex gap-4">
            <span className="select-none text-slate-600">
              01
            </span>

            <span className="text-slate-500">
              {"// Behind the screen"}
            </span>
          </div>

          <div className="flex gap-4">
            <span className="select-none text-slate-600">
              02
            </span>

            <span>
              <span className="text-purple-400">
                const
              </span>{" "}
              <span className="text-blue-300">
                developer
              </span>{" "}
              <span className="text-white">
                = {"{"}
              </span>
            </span>
          </div>

          {[
            ["name", "Sereen"],
            ["role", "Full Stack Developer"],
            ["passion", "Building solutions"],
            ["mindset", "Never stop learning"],
          ].map(([key, value], index) => (
            <div
              key={key}
              className="flex gap-4 whitespace-nowrap"
            >
              <span className="select-none text-slate-600">
                0{index + 3}
              </span>

              <span className="pl-4">
                <span className="text-sky-300">
                  {key}
                </span>

                <span className="text-slate-400">
                  :{" "}
                </span>

                <span className="text-emerald-300">
                  "{value}"
                </span>

                <span className="text-slate-400">
                  ,
                </span>
              </span>
            </div>
          ))}

          <div className="flex gap-4">
            <span className="select-none text-slate-600">
              07
            </span>

            <span className="text-white">
              {"};"}
            </span>
          </div>

          <div className="flex gap-4">
            <span className="select-none text-slate-600">
              08
            </span>
          </div>

          <div className="flex gap-4">
            <span className="select-none text-slate-600">
              09
            </span>

            <span className="text-slate-500">
              {"// Always creating something new"}
            </span>
          </div>

          <div className="flex gap-4">
            <span className="select-none text-slate-600">
              10
            </span>

            <span>
              <span className="text-blue-300">
                developer
              </span>

              <span className="text-white">.</span>

              <span className="text-yellow-200">
                build
              </span>

              <span className="text-white">
                ();
              </span>

              <motion.span
                animate={{
                  opacity: reduceMotion
                    ? 1
                    : [1, 0, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: reduceMotion ? 0 : Infinity,
                }}
                className="ml-1 inline-block h-4
                  w-1.5 bg-violet-300 align-middle"
              />
            </span>
          </div>
        </div>

        {/* Status Bar */}

        <div className="flex items-center
          justify-between border-t
          border-white/5 bg-white/[0.02]
          px-5 py-3 font-mono text-[10px]
          text-slate-500"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2
              rounded-full bg-emerald-400"
            />

            Ready to create
          </div>

          <span>TypeScript • UTF-8</span>
        </div>
      </motion.div>
    </div>
  );
};

// ========================================
// Main Hero Section
// ========================================

const HeroSection = () => {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlight = useMotionTemplate`
    radial-gradient(
      650px circle at ${mouseX}px ${mouseY}px,
      rgba(139, 92, 246, 0.09),
      transparent 80%
    )
  `;

  const handleMouseMove = (event) => {
    if (reduceMotion) return;

    const rect =
      sectionRef.current.getBoundingClientRect();

    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen
        flex-col justify-center overflow-hidden
        bg-[#090b13] px-6 pb-12 pt-36
        text-white lg:px-12 lg:pt-40"
    >
      {/* Background Grid */}

      <div className="pointer-events-none absolute
        inset-0 grid-background opacity-60"
      />

      {/* Interactive Spotlight */}

      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Ambient Background */}

      <div className="pointer-events-none absolute
        -right-40 top-0 h-[600px] w-[600px]
        rounded-full bg-violet-600/[0.07]
        blur-[150px]"
      />

      <div className="pointer-events-none absolute
        -left-40 bottom-0 h-[400px] w-[400px]
        rounded-full bg-indigo-500/[0.05]
        blur-[120px]"
      />

      {/* Main Container */}

      <div className="relative z-10 mx-auto grid
        w-full max-w-7xl items-center
        gap-24 lg:grid-cols-2 lg:gap-16"
      >
        {/* Left Content */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
        >
          {/* Personal Label */}

          <motion.div
            variants={itemVariants}
            className="mb-8 inline-flex items-center
              gap-2 rounded-full border
              border-violet-400/15 bg-violet-400/5
              px-4 py-2"
          >
            <Sparkles
              size={14}
              className="text-violet-300"
            />

            <span className="text-[10px]
              font-medium uppercase
              tracking-[0.18em] text-violet-200">
              Design. Develop. Create.
            </span>
          </motion.div>

          {/* Introduction */}

          <motion.p
            variants={itemVariants}
            className="mb-5 text-sm font-medium
              uppercase tracking-[0.3em]
              text-violet-300"
          >
            Hello, I'm Sereen
          </motion.p>

          {/* Main Heading */}

          <motion.h1
            variants={itemVariants}
            className="text-[clamp(3rem,5.7vw,6rem)]
              font-black leading-[1.05]
              tracking-[-0.06em]"
          >
            Building

            <span className="gradient-text block">
              digital
            </span>

            <span className="block">
              futures.
            </span>
          </motion.h1>

          {/* Role */}

          <motion.div
            variants={itemVariants}
            className="mt-7 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-violet-400" />

            <span className="text-sm font-medium
              tracking-wide text-slate-300"
            >
              Full Stack Web Developer
            </span>
          </motion.div>

          {/* Description */}

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-lg text-base
              leading-relaxed text-slate-400
              sm:text-lg"
          >
            I turn complex ideas into elegant,
            functional, and meaningful digital
            experiences — combining clean code,
            thoughtful design, and modern technology.
          </motion.p>

          {/* Actions */}

          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap gap-4"
          >
            <MagneticButton
              href="#projects"
              primary
            >
              Explore my work

              <ArrowUpRight
                size={19}
                className="transition-transform
                  group-hover:-translate-y-1
                  group-hover:translate-x-1"
              />
            </MagneticButton>

            <MagneticButton href="#about">
              About me

              <ArrowDown size={17} />
            </MagneticButton>
          </motion.div>

          {/* Technology Stack */}

          <motion.div
            variants={itemVariants}
            className="mt-12"
          >
            <p className="mb-4 text-[10px]
              uppercase tracking-[0.25em]
              text-slate-500"
            >
              My technology stack
            </p>

            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border
                    border-white/[0.07]
                    bg-white/[0.025] px-3 py-2
                    text-xs text-slate-400
                    transition-colors
                    hover:border-violet-400/30
                    hover:text-violet-200"
                >
                  {technology}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Content */}

        <div className="relative py-8">
          <CodeEditor />
        </div>
      </div>

      {/* Bottom Bar */}

      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 mx-auto mt-20
          flex w-full max-w-7xl flex-wrap
          items-center justify-between gap-5
          border-t border-white/[0.07] pt-7"
      >
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex
              h-full w-full animate-ping
              rounded-full bg-violet-400 opacity-50"
            />

            <span className="relative inline-flex
              h-2.5 w-2.5 rounded-full bg-violet-400"
            />
          </span>

          <span className="text-xs
            tracking-wide text-slate-400"
          >
            Always learning. Always building.
          </span>
        </div>

        <a
          href="#about"
          className="group flex items-center gap-3
            text-[10px] uppercase tracking-[0.2em]
            text-slate-500 hover:text-violet-300"
        >
          Scroll to explore

          <motion.span
            animate={{
              y: reduceMotion ? 0 : [0, 5, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: reduceMotion ? 0 : Infinity,
            }}
          >
            <ArrowDown size={16} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
