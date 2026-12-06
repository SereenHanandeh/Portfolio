
import { useRef } from "react";

import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  Download,
  FileText,
  Code2,
  Layers3,
  Sparkles,
  BrainCircuit,
  Fingerprint,
  Terminal,
  Database,
  Eye,
} from "lucide-react";

import ProfileImage from "../assets/profile.jpg";
import Resume from "../assets/Resume.pdf";

// ========================================
// Animation Configuration
// ========================================

const ease = [0.22, 1, 0.36, 1];

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.75,
      ease,
    },
  },
};

// ========================================
// Interactive Bento Card
// ========================================

const BentoCard = ({
  children,
  className = "",
}) => {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  const background = useMotionTemplate`
    radial-gradient(
      350px circle at ${mouseX}px ${mouseY}px,
      rgba(167, 139, 250, 0.12),
      transparent 80%
    )
  `;

  const handleMouseMove = (event) => {
    if (reduceMotion) return;

    const rect =
      cardRef.current.getBoundingClientRect();

    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-500);
    mouseY.set(-500);
  };

  return (
    <motion.article
      ref={cardRef}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden
        rounded-[24px] border border-white/[0.08]
        bg-[#12131e] transition-colors
        duration-500 hover:border-violet-400/30
        ${className}`}
    >
      {/* Interactive Spotlight */}

      <motion.div
        aria-hidden="true"
        style={{ background }}
        className="pointer-events-none absolute
          inset-0 z-0"
      />

      {/* Card Content */}

      <div className="relative z-10 h-full">
        {children}
      </div>
    </motion.article>
  );
};

// ========================================
// Personal Strengths
// ========================================

const strengths = [
  {
    icon: Layers3,
    number: "01",
    title: "Full Stack Development",
    description:
      "Building complete web applications, from intuitive interfaces to reliable APIs and databases.",
  },
  {
    icon: BrainCircuit,
    number: "02",
    title: "Growth Mindset",
    description:
      "Constantly exploring new technologies, solving challenges, and improving my craft.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Creative Thinking",
    description:
      "Combining technical skills with thoughtful design to create experiences that stand out.",
  },
];

// ========================================
// Technology Configuration
// ========================================

const stack = [
  "React",
  "Angular",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "REST APIs",
];

// ========================================
// About Section
// ========================================

const About = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden
        bg-[#090b13] px-6 py-24
        text-white md:px-12 md:py-32"
    >
      {/* Background Decoration */}

      <div className="pointer-events-none absolute
        -left-48 top-40 h-[500px] w-[500px]
        rounded-full bg-violet-600/[0.06]
        blur-[150px]"
      />

      <div className="pointer-events-none absolute
        -right-40 bottom-0 h-[400px] w-[400px]
        rounded-full bg-indigo-500/[0.05]
        blur-[130px]"
      />

      <div className="relative z-10 mx-auto
        max-w-7xl"
      >
        {/* =================================
            Section Header
        ================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
          className="mb-14"
        >
          <div className="mb-6 flex items-center
            gap-4"
          >
            <span className="font-mono text-xs
              text-violet-400">
              02 / ABOUT
            </span>

            <span className="h-px w-12
              bg-violet-400/40"
            />

            <span className="text-[10px]
              uppercase tracking-[0.25em]
              text-slate-500">
              Get to know me
            </span>
          </div>

          <div className="flex flex-col gap-6
            lg:flex-row lg:items-end
            lg:justify-between"
          >
            <h2 className="text-4xl font-black
              leading-[1.05] tracking-[-0.05em]
              sm:text-6xl lg:text-7xl"
            >
              More than just

              <span className="gradient-text block">
                a developer.
              </span>
            </h2>

            <p className="max-w-sm text-sm
              leading-relaxed text-slate-400
              md:text-base"
            >
              A curious mind, a creative spirit,
              and a passion for building things
              that make a difference.
            </p>
          </div>
        </motion.div>

        {/* =================================
            Bento Grid
        ================================== */}

        <motion.div
          variants={gridVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-4
            md:grid-cols-2 lg:grid-cols-12"
        >
          {/* =============================
              01. Profile Card
          ============================== */}

          <BentoCard
            className="min-h-[380px]
              lg:col-span-4"
          >
            <div className="relative h-full
              min-h-[380px] overflow-hidden"
            >
              <motion.img
                src={ProfileImage}
                alt="Sereen"
                loading="lazy"
                whileHover={
                  reduceMotion
                    ? {}
                    : { scale: 1.05 }
                }
                transition={{ duration: 0.7 }}
                className="absolute inset-0
                  h-full w-full object-cover
                  object-center"
              />

              {/* Image Gradient */}

              <div className="pointer-events-none
                absolute inset-0 bg-gradient-to-t
                from-[#090b13] via-[#090b13]/20
                to-[#090b13]/10"
              />

              {/* Top Label */}

              <div className="absolute left-5 top-5
                rounded-full border border-white/20
                bg-black/30 px-3 py-2
                backdrop-blur-xl"
              >
                <span className="text-[10px]
                  uppercase tracking-widest
                  text-white">
                  Behind the screen
                </span>
              </div>

              {/* Profile Information */}

              <div className="pointer-events-none
                absolute inset-x-0 bottom-0 p-7"
              >
                <p className="mb-2 font-mono
                  text-xs text-violet-300">
                  Hello, I'm
                </p>

                <h3 className="text-4xl
                  font-black tracking-tight">
                  Sereen
                  <span className="text-violet-400">
                    .
                  </span>
                </h3>

                <p className="mt-2 text-sm
                  text-slate-300">
                  Full Stack Web Developer
                </p>
              </div>
            </div>
          </BentoCard>

          {/* =============================
              02. Personal Introduction
          ============================== */}

          <BentoCard
            className="lg:col-span-8"
          >
            <div className="flex h-full flex-col
              justify-between p-7 md:p-10"
            >
              <div>
                <div className="mb-7 flex
                  items-center justify-between"
                >
                  <div className="flex h-12 w-12
                    items-center justify-center
                    rounded-2xl border
                    border-violet-400/15
                    bg-violet-400/10"
                  >
                    <Fingerprint
                      size={24}
                      className="text-violet-300"
                    />
                  </div>

                  <span className="font-mono
                    text-[10px] uppercase
                    tracking-widest text-slate-600">
                    My story / 01
                  </span>
                </div>

                <h3 className="mb-6 text-3xl
                  font-bold tracking-tight
                  md:text-4xl"
                >
                  Curiosity meets

                  <span className="gradient-text">
                    {" "}creativity.
                  </span>
                </h3>

                <div className="space-y-4
                  text-sm leading-[1.9]
                  text-slate-400 md:text-base"
                >
                  <p>
                    I'm Sereen, a passionate web
                    developer who enjoys transforming
                    ideas into beautiful, functional,
                    and interactive digital experiences.
                  </p>

                  <p>
                    My approach combines modern
                    frontend technologies with backend
                    development, focusing on clean code,
                    intuitive interfaces, and practical
                    solutions to real-world problems.
                  </p>

                  <p>
                    I believe great software is not
                    only about how it works, but also
                    about how it makes people feel.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap
                items-center gap-3 border-t
                border-white/[0.07] pt-6"
              >
                {[
                  "Developer",
                  "Creator",
                  "Problem Solver",
                ].map((label) => (
                  <span
                    key={label}
                    className="rounded-full
                      border border-violet-400/10
                      bg-violet-400/5 px-4 py-2
                      text-xs text-violet-200"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* =============================
              03. Personal Strengths
          ============================== */}

          {strengths.map((strength) => {
            const Icon = strength.icon;

            return (
              <BentoCard
                key={strength.number}
                className="min-h-[245px]
                  lg:col-span-4"
              >
                <div className="flex h-full
                  flex-col justify-between p-7"
                >
                  <div className="mb-8 flex
                    items-center justify-between"
                  >
                    <div className="flex h-12
                      w-12 items-center
                      justify-center rounded-xl
                      border border-violet-400/15
                      bg-violet-400/10
                      transition-colors
                      group-hover:bg-violet-400/20"
                    >
                      <Icon
                        size={23}
                        className="text-violet-300"
                      />
                    </div>

                    <span className="font-mono
                      text-xs text-slate-600">
                      {strength.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="mb-3 text-xl
                      font-bold tracking-tight">
                      {strength.title}
                    </h3>

                    <p className="text-sm
                      leading-relaxed text-slate-400">
                      {strength.description}
                    </p>
                  </div>
                </div>
              </BentoCard>
            );
          })}

          {/* =============================
              04. Technology Stack
          ============================== */}

          <BentoCard
            className="lg:col-span-7"
          >
            <div className="p-7 md:p-9">
              <div className="mb-6 flex
                items-center gap-3"
              >
                <Terminal
                  size={22}
                  className="text-violet-300"
                />

                <span className="font-mono
                  text-xs uppercase
                  tracking-widest text-slate-500">
                  My digital toolbox
                </span>
              </div>

              <h3 className="mb-6 text-2xl
                font-bold tracking-tight">
                Technologies I work with.
              </h3>

              <div className="flex flex-wrap gap-3">
                {stack.map((technology) => (
                  <motion.span
                    key={technology}
                    whileHover={
                      reduceMotion
                        ? {}
                        : { y: -4 }
                    }
                    className="rounded-xl
                      border border-white/[0.08]
                      bg-white/[0.03]
                      px-4 py-3 text-sm
                      text-slate-300
                      transition-colors
                      hover:border-violet-400/30
                      hover:text-violet-200"
                  >
                    {technology}
                  </motion.span>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* =============================
              05. Developer Philosophy
          ============================== */}

          <BentoCard
            className="lg:col-span-5"
          >
            <div className="relative flex
              h-full min-h-[230px] flex-col
              justify-center p-7 md:p-9"
            >
              <Code2
                aria-hidden="true"
                size={160}
                strokeWidth={0.5}
                className="pointer-events-none
                  absolute -bottom-8 -right-5
                  text-violet-400/[0.07]"
              />

              <span className="mb-3 text-6xl
                leading-none text-violet-400/50">
                “
              </span>

              <blockquote className="relative
                text-2xl font-semibold
                leading-snug tracking-tight
                text-slate-200"
              >
                Great code solves problems.

                <span className="gradient-text block">
                  Great design connects people.
                </span>
              </blockquote>

              <span className="mt-5 font-mono
                text-[10px] uppercase
                tracking-widest text-slate-500">
                My development philosophy
              </span>
            </div>
          </BentoCard>

          {/* =============================
              06. Resume Card
          ============================== */}

          <motion.article
            variants={cardVariants}
            className="group relative
              overflow-hidden rounded-[24px]
              bg-[#c4b5fd] text-[#14101e]
              md:col-span-2 lg:col-span-12"
          >
            {/* Decorative Elements */}

            <div className="pointer-events-none
              absolute -right-20 -top-32
              h-80 w-80 rounded-full
              border-[50px] border-white/20"
            />

            <div className="pointer-events-none
              absolute -bottom-40 right-40
              h-72 w-72 rounded-full
              border-[40px] border-violet-500/10"
            />

            <div className="relative z-10 flex
              flex-col gap-8 p-7 md:p-10
              lg:flex-row lg:items-center
              lg:justify-between"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16
                  shrink-0 items-center
                  justify-center rounded-2xl
                  bg-[#14101e] text-violet-200"
                >
                  <FileText size={28} />
                </div>

                <div>
                  <p className="mb-2 text-[10px]
                    font-semibold uppercase
                    tracking-[0.2em]
                    text-[#51436c]">
                    Beyond this portfolio
                  </p>

                  <h3 className="text-2xl
                    font-black tracking-tight
                    md:text-3xl"
                  >
                    My professional journey.
                  </h3>

                  <p className="mt-2 max-w-md
                    text-sm leading-relaxed
                    text-[#51436c]">
                    Explore my resume to learn more
                    about my background, technical
                    skills, and professional journey.
                  </p>
                </div>
              </div>

              {/* Resume Actions */}

              <div className="flex flex-wrap gap-3">
                <motion.a
                  href={Resume}
                  download="Sereen-Resume.pdf"
                  whileHover={
                    reduceMotion
                      ? {}
                      : { y: -4 }
                  }
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex
                    items-center justify-center
                    gap-3 rounded-xl
                    bg-[#14101e] px-5 py-4
                    text-sm font-semibold
                    text-white hover:bg-[#292039]"
                >
                  <Download size={18} />
                  Download CV
                </motion.a>

                <motion.a
                  href={Resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={
                    reduceMotion
                      ? {}
                      : { y: -4 }
                  }
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex
                    items-center justify-center
                    gap-3 rounded-xl
                    border border-[#14101e]/20
                    px-5 py-4 text-sm
                    font-semibold text-[#14101e]
                    hover:bg-white/30"
                >
                  <Eye size={18} />
                  Preview
                  <ArrowUpRight size={15} />
                </motion.a>
              </div>
            </div>
          </motion.article>
        </motion.div>

        {/* =================================
            Section Ending
        ================================== */}

        <div className="mt-12 flex flex-wrap
          items-center justify-between gap-4
          border-t border-white/[0.07] pt-7"
        >
          <span className="flex items-center gap-2
            text-xs text-slate-500">
            <Database
              size={14}
              className="text-violet-400"
            />

            Built with curiosity and purpose.
          </span>

          <a
            href="#projects"
            className="group flex items-center
              gap-3 text-xs font-medium
              text-violet-300 hover:text-white"
          >
            Discover my work

            <ArrowUpRight
              size={16}
              className="transition-transform
                group-hover:-translate-y-1
                group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
