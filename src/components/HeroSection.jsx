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
import { useTheme } from "../context/ThemeContext";

const ease = [0.22, 1, 0.36, 1];
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};
const technologies = [
  "React",
  "Angular",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
];

const MagneticButton = ({ children, href, primary = false }) => {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 18 });
  const springY = useSpring(y, { stiffness: 200, damping: 18 });
  const handleMouseMove = (event) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.a
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      whileTap={{ scale: reduceMotion ? 1 : 0.97 }}
      className={`group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-xl px-6 py-4 text-sm font-semibold transition-colors duration-300 ${primary ? "bg-[var(--accent-secondary)] text-[color:var(--on-accent)] hover:bg-[var(--accent-primary)]" : "border border-[var(--border-color)] bg-[var(--glass-bg)] text-[color:var(--text-primary)] hover:border-violet-400/50"}`}
    >
      {children}
    </motion.a>
  );
};

const FloatingCard = ({ icon: Icon, label, className, delay = 0 }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: reduceMotion ? 0 : [0, -10, 0] }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay },
        y: {
          duration: 5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
      className={`pointer-events-none absolute z-20 flex items-center gap-2 rounded-xl border border-violet-400/20 bg-[var(--bg-card)] px-4 py-3 shadow-custom backdrop-blur-xl transition-colors duration-300 ${className}`}
    >
      <Icon size={17} className="text-[color:var(--accent-secondary)]" />
      <span className="whitespace-nowrap text-xs font-medium text-[color:var(--text-primary)]">
        {label}
      </span>
    </motion.div>
  );
};

const CodeEditor = () => {
  const reduceMotion = useReducedMotion();
  const { isDark } = useTheme();
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 120, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-8, 8]);
  const handleMouseMove = (event) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  const syntax = isDark
    ? {
        keyword: "#c084fc",
        variable: "#93c5fd",
        property: "#7dd3fc",
        string: "#6ee7b7",
        fn: "#fef08a",
      }
    : {
        keyword: "#9333ea",
        variable: "#1d4ed8",
        property: "#0369a1",
        string: "#047857",
        fn: "#a16207",
      };
  const lineNumber = "select-none text-[color:var(--text-muted)]";
  return (
    <div
      className="relative mx-auto w-full max-w-xl"
      style={{ perspective: 1200 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
    >
      <div className="pointer-events-none absolute -inset-8 rounded-full bg-violet-600/10 blur-[100px]" />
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
      <motion.div
        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
          boxShadow: isDark
            ? "0 30px 100px rgba(0,0,0,0.5)"
            : "0 25px 70px rgba(76,29,149,0.12)",
        }}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease }}
        className="relative overflow-hidden rounded-2xl border border-violet-400/20 bg-[var(--bg-secondary)] transition-colors duration-300"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--glass-bg)] px-5 py-4">
          <div className="flex gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-xs text-[color:var(--text-muted)]">
            developer.ts
          </span>
          <Terminal size={16} className="text-[color:var(--text-muted)]" />
        </div>
        <div className="flex border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
          <div className="flex items-center gap-2 border-b border-[var(--accent-primary)] bg-violet-400/5 px-5 py-3">
            <span
              className="rounded bg-blue-500/20 px-1 text-[10px] font-bold"
              style={{ color: syntax.variable }}
            >
              TS
            </span>
            <span className="font-mono text-xs text-[color:var(--text-secondary)]">
              developer.ts
            </span>
          </div>
        </div>
        <div className="overflow-x-auto px-4 py-8 font-mono text-[11px] leading-8 text-[color:var(--text-primary)] sm:px-6 sm:text-sm">
          <div className="flex gap-4">
            <span className={lineNumber}>01</span>
            <span className="text-[color:var(--text-muted)]">
              {"// Behind the screen"}
            </span>
          </div>
          <div className="flex gap-4">
            <span className={lineNumber}>02</span>
            <span>
              <span style={{ color: syntax.keyword }}>const</span>{" "}
              <span style={{ color: syntax.variable }}>developer</span>
              {" = {"}
            </span>
          </div>
          {[
            ["name", "Sereen"],
            ["role", "Full Stack Developer"],
            ["passion", "Building solutions"],
            ["mindset", "Never stop learning"],
          ].map(([key, value], index) => (
            <div key={key} className="flex gap-4 whitespace-nowrap">
              <span className={lineNumber}>0{index + 3}</span>
              <span className="pl-4">
                <span style={{ color: syntax.property }}>{key}</span>
                <span className="text-[color:var(--text-secondary)]">: </span>
                <span style={{ color: syntax.string }}>"{value}"</span>
                <span className="text-[color:var(--text-secondary)]">,</span>
              </span>
            </div>
          ))}
          <div className="flex gap-4">
            <span className={lineNumber}>07</span>
            <span>{"};"}</span>
          </div>
          <div className="flex gap-4">
            <span className={lineNumber}>08</span>
          </div>
          <div className="flex gap-4">
            <span className={lineNumber}>09</span>
            <span className="text-[color:var(--text-muted)]">
              {"// Always creating something new"}
            </span>
          </div>
          <div className="flex gap-4">
            <span className={lineNumber}>10</span>
            <span>
              <span style={{ color: syntax.variable }}>developer</span>.
              <span style={{ color: syntax.fn }}>build</span>();
              <motion.span
                animate={{ opacity: reduceMotion ? 1 : [1, 0, 1] }}
                transition={{
                  duration: 1,
                  repeat: reduceMotion ? 0 : Infinity,
                }}
                className="ml-1 inline-block h-4 w-1.5 bg-[var(--accent-secondary)] align-middle"
              />
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--border-color)] bg-[var(--glass-bg)] px-5 py-3 font-mono text-[10px] text-[color:var(--text-muted)]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Ready to create
          </div>
          <span>TypeScript • UTF-8</span>
        </div>
      </motion.div>
    </div>
  );
};

const HeroSection = () => {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0),
    mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(650px circle at ${mouseX}px ${mouseY}px, rgba(139, 92, 246, 0.09), transparent 80%)`;
  const handleMouseMove = (event) => {
    if (reduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };
  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[var(--bg-primary)] px-6 pb-12 pt-36 text-[color:var(--text-primary)] transition-colors duration-300 lg:px-12 lg:pt-40"
    >
      <div className="pointer-events-none absolute inset-0 grid-background opacity-60" />
      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0"
      />
      <div className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-violet-600/[0.07] blur-[150px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-indigo-500/[0.05] blur-[120px]" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-24 lg:grid-cols-2 lg:gap-16">
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/15 bg-violet-400/5 px-4 py-2"
          >
            <Sparkles
              size={14}
              className="text-[color:var(--accent-secondary)]"
            />
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[color:var(--accent-secondary)]">
              Design. Develop. Create.
            </span>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-[color:var(--accent-secondary)]"
          >
            Hello, I'm Sereen
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="text-[clamp(3rem,5.7vw,6rem)] font-black leading-[1.05] tracking-[-0.06em]"
          >
            Building<span className="gradient-text block">digital</span>
            <span className="block">futures.</span>
          </motion.h1>
          <motion.div
            variants={itemVariants}
            className="mt-7 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[var(--accent-primary)]" />
            <span className="text-sm font-medium tracking-wide text-[color:var(--text-secondary)]">
              Full Stack Web Developer
            </span>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-lg text-base leading-relaxed text-[color:var(--text-secondary)] sm:text-lg"
          >
            I turn complex ideas into elegant, functional, and meaningful
            digital experiences — combining clean code, thoughtful design, and
            modern technology.
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap gap-4"
          >
            <MagneticButton href="#projects" primary>
              Explore my work
              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </MagneticButton>
            <MagneticButton href="#about">
              About me
              <ArrowDown size={17} />
            </MagneticButton>
          </motion.div>
          <motion.div variants={itemVariants} className="mt-12">
            <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-[color:var(--text-muted)]">
              My technology stack
            </p>
            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-[var(--border-color)] bg-[var(--glass-bg)] px-3 py-2 text-xs text-[color:var(--text-secondary)] transition-colors hover:border-violet-400/30 hover:text-[color:var(--accent-secondary)]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
        <div className="relative min-w-0 py-8">
          <CodeEditor />
        </div>
      </div>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 mx-auto mt-20 flex w-full max-w-7xl flex-wrap items-center justify-between gap-5 border-t border-[var(--border-color)] pt-7"
      >
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-primary)] opacity-50" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]" />
          </span>
          <span className="text-xs tracking-wide text-[color:var(--text-secondary)]">
            Always learning. Always building.
          </span>
        </div>
        <a
          href="#about"
          className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[color:var(--text-muted)] hover:text-[color:var(--accent-secondary)]"
        >
          Scroll to explore
          <motion.span
            animate={{ y: reduceMotion ? 0 : [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: reduceMotion ? 0 : Infinity }}
          >
            <ArrowDown size={16} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
};
export default HeroSection;
