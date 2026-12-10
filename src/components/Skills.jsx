/* eslint-disable react/prop-types */
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  Code2,
  Smartphone,
  Server,
  Database,
  Wrench,
  ArrowUpRight,
  Sparkles,
  Layers3,
  Globe,
  ShieldCheck,
  Cloud,
  Terminal,
} from "lucide-react";
import {
  SiJavascript,
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiFlutter,
  SiDart,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiPostgresql,
  SiSocketdotio,
  SiPostman,
  SiCloudinary,
  SiNetlify,
} from "react-icons/si";

import {
  FaHtml5 as SiHtml5,
  FaCss3Alt as SiCss3,
  FaReact as SiReact,
  FaAngular as SiAngular,
  FaNodeJs as SiNodedotjs,
  FaGitAlt as SiGit,
  FaGithub as SiGithub,
} from "react-icons/fa";
// ========================================
// Skills Data
// ========================================

const baseCategories = [
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Building digital experiences",
    icon: Code2,
    color: "#a78bfa",
    description:
      "Creating responsive, interactive and modern user interfaces with reusable components and thoughtful design.",

    skills: [
      {
        name: "HTML5",
        icon: SiHtml5,
        color: "#E34F26",
        description: "Semantic web structure",
        projects: ["Web Applications"],
      },
      {
        name: "CSS3",
        icon: SiCss3,
        color: "#1572B6",
        description: "Responsive layouts and styling",
        projects: ["Portfolio", "PayMaster"],
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        color: "#F7DF1E",
        description: "Interactive application logic",
        projects: ["Web Applications"],
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        color: "#3178C6",
        description: "Type-safe application development",
        projects: ["Adam Home", "Nabda"],
      },
      {
        name: "React.js",
        icon: SiReact,
        color: "#61DAFB",
        description: "Component-based user interfaces",
        projects: [
          "Portfolio",
          "PayMaster",
          "Social Media Platform",
          "Hospital Management System",
        ],
      },
      {
        name: "Angular",
        icon: SiAngular,
        color: "#F43F5E",
        description: "Structured frontend applications",
        projects: ["Adam Home", "Nabda"],
      },
      {
        name: "Redux",
        icon: SiRedux,
        color: "#A78BFA",
        description: "Centralized state management",
        projects: ["Social Media Platform"],
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "#38BDF8",
        description: "Utility-first interface styling",
        projects: ["Portfolio"],
      },
      {
        name: "Framer Motion",
        icon: Sparkles,
        color: "#C4B5FD",
        description: "Animations and transitions",
        projects: ["Portfolio"],
      },
    ],
  },

  {
    id: "mobile",
    title: "Mobile",
    subtitle: "Experiences beyond the browser",
    icon: Smartphone,
    color: "#38bdf8",
    description:
      "Developing mobile applications with intuitive interfaces, backend integration and practical functionality.",

    skills: [
      {
        name: "Flutter",
        icon: SiFlutter,
        color: "#54C5F8",
        description: "Cross-platform mobile development",
        projects: ["Home Stock"],
      },
      {
        name: "Dart",
        icon: SiDart,
        color: "#00B4AB",
        description: "Mobile application programming",
        projects: ["Home Stock"],
      },
    ],
  },

  {
    id: "backend",
    title: "Backend",
    subtitle: "Powering the experience",
    icon: Server,
    color: "#4ade80",
    description:
      "Developing server-side applications, RESTful APIs, authentication workflows and application business logic.",

    skills: [
      {
        name: "Node.js",
        icon: SiNodedotjs,
        color: "#68A063",
        description: "Server-side JavaScript",
        projects: [
          "Adam Home",
          "Home Stock",
          "PayMaster",
          "Social Media Platform",
        ],
      },
      {
        name: "Express.js",
        icon: SiExpress,
        color: "#E2E8F0",
        description: "API and backend development",
        projects: ["Adam Home", "PayMaster"],
      },
      {
        name: "REST API",
        icon: Globe,
        color: "#60A5FA",
        description: "Frontend and backend communication",
        projects: ["Adam Home", "Home Stock"],
      },
      {
        name: "JWT",
        icon: ShieldCheck,
        color: "#F472B6",
        description: "Token-based authentication",
        projects: ["Adam Home"],
      },
      {
        name: "Socket.IO",
        icon: SiSocketdotio,
        color: "#E2E8F0",
        description: "Real-time communication",
        projects: ["Social Media Platform"],
      },
      {
        name: "Nodemailer",
        icon: Server,
        color: "#22C55E",
        description: "Automated email functionality",
        projects: ["PayMaster"],
      },
    ],
  },

  {
    id: "database",
    title: "Database",
    subtitle: "Organizing information",
    icon: Database,
    color: "#fbbf24",
    description:
      "Designing and managing relational and document-based databases for full-stack applications.",

    skills: [
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        color: "#60A5FA",
        description: "Relational database management",
        projects: [
          "Adam Home",
          "Home Stock",
          "Social Media Platform",
        ],
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        color: "#47A248",
        description: "Document-based data storage",
        projects: [
          "PayMaster",
          "Hospital Management System",
        ],
      },
      {
        name: "Mongoose",
        icon: SiMongoose,
        color: "#F87171",
        description: "MongoDB object data modeling",
        projects: ["PayMaster"],
      },
      {
        name: "Neon",
        icon: Database,
        color: "#34D399",
        description: "Cloud PostgreSQL database",
        projects: ["Adam Home"],
      },
    ],
  },

  {
    id: "tools",
    title: "Tools & Cloud",
    subtitle: "From development to deployment",
    icon: Wrench,
    color: "#f472b6",
    description:
      "Using modern development tools, version control, cloud services and deployment platforms.",

    skills: [
      {
        name: "JSON",
        icon: Code2,
        color: "#a78bfa",
        description: "Structured data and mock backend data",
        projects: ["Nabda"],
      },
      {
        name: "Git",
        icon: SiGit,
        color: "#F05032",
        description: "Version control",
        projects: ["Development Workflow"],
      },
      {
        name: "GitHub",
        icon: SiGithub,
        color: "#F1F5F9",
        description: "Source code management",
        projects: ["Development Workflow"],
      },
      {
        name: "VS Code",
        icon: Terminal,
        color: "#38BDF8",
        description: "Development environment",
        projects: ["Development Workflow"],
      },
      {
        name: "Postman",
        icon: SiPostman,
        color: "#FF6C37",
        description: "API testing and debugging",
        projects: ["Backend Applications"],
      },
      {
        name: "Cloudinary",
        icon: SiCloudinary,
        color: "#60A5FA",
        description: "Cloud image and media management",
        projects: [
          "Adam Home",
          "Social Media Platform",
        ],
      },
      {
        name: "Netlify",
        icon: SiNetlify,
        color: "#00C7B7",
        description: "Frontend deployment",
        projects: [
          "Adam Home",
          "PayMaster",
          "Social Media Platform",
        ],
      },
      {
        name: "Render",
        icon: Cloud,
        color: "#C4B5FD",
        description: "Backend deployment platform",
        projects: ["Deployment Workflow"],
      },
    ],
  },
];

// Darken light brand colors for legibility on light surfaces.
const readableColor = (hex) => {
  const rgb = hex.slice(1).match(/.{2}/g).map((value) => parseInt(value, 16));
  const luminance = (channels) => channels.map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  let result = rgb;
  while (luminance(result) > 0.14) result = result.map((v) => Math.floor(v * 0.9));
  return "#" + result.map((v) => v.toString(16).padStart(2, "0")).join("");
};

const ease = [0.22, 1, 0.36, 1];

const totalSkills = baseCategories.reduce(
  (total, category) =>
    total + category.skills.length,
  0
);

// ========================================
// Skill Card
// ========================================

const SkillCard = ({
  skill,
  selected,
  onSelect,
}) => {
  const reduceMotion = useReducedMotion();
  const Icon = skill.icon;

  return (
    <motion.button
      type="button"
      layout={!reduceMotion}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 18 }
      }
      animate={{ opacity: 1, y: 0 }}
      whileHover={
        reduceMotion ? {} : { y: -5 }
      }
      whileTap={
        reduceMotion ? {} : { scale: 0.97 }
      }
      transition={{ duration: 0.3, ease }}
      onClick={onSelect}
      aria-pressed={selected}
      style={{
        "--skill-color": skill.color,
        borderColor: selected
          ? `${skill.color}70`
          : undefined,
      }}
      className="group relative flex
        min-h-[155px] w-full flex-col
        items-start justify-between
        overflow-hidden rounded-2xl
        border border-[color:var(--border-color)]
        bg-[var(--bg-card)] p-4 text-left
        transition-colors duration-300
        hover:border-[color:var(--skill-color)]
        sm:p-5"
    >
      {/* Ambient Glow */}

      <div
        style={{
          background: skill.color,
        }}
        className="pointer-events-none
          absolute -right-8 -top-8
          h-24 w-24 rounded-full
          opacity-0 blur-[45px]
          transition-opacity duration-500
          group-hover:opacity-20"
      />

      <div className="relative flex
        w-full items-start justify-between"
      >
        <div
          style={{
            color: skill.color,
            background: `${skill.color}12`,
          }}
          className="flex h-12 w-12
            items-center justify-center
            rounded-xl"
        >
          <Icon size={27} />
        </div>

        <ArrowUpRight
          size={15}
          className="text-[color:var(--text-muted)]
            transition-all
            group-hover:-translate-y-1
            group-hover:translate-x-1
            group-hover:text-[color:var(--text-primary)]"
        />
      </div>

      <div className="relative mt-5">
        <h4 className="text-sm
          font-semibold text-[color:var(--text-primary)]
          sm:text-base"
        >
          {skill.name}
        </h4>

        <p className="mt-2 text-[11px]
          leading-relaxed text-[color:var(--text-secondary)]"
        >
          {skill.description}
        </p>
      </div>
    </motion.button>
  );
};

// ========================================
// Interactive Technology Orbit
// ========================================

const TechnologyOrbit = ({
  activeCategory,
  onSelect,
  categories,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex
      min-h-[350px] items-center
      justify-center overflow-hidden
      rounded-[28px] border
      border-[color:var(--border-color)]
      bg-[var(--bg-secondary)] sm:min-h-[430px]"
    >
      <div className="pointer-events-none
        absolute inset-0 grid-background
        opacity-30"
      />

      <div className="pointer-events-none
        absolute h-48 w-48 rounded-full
        bg-violet-500/10 blur-[80px]"
      />

      <div className="absolute left-5 top-5
        flex items-center gap-2"
      >
        <span className="h-2 w-2
          rounded-full bg-emerald-400"
        />

        <span className="font-mono
          text-[10px] uppercase
          tracking-widest text-[color:var(--text-secondary)]"
        >
          Tech ecosystem
        </span>
      </div>

      <div className="relative aspect-square
        w-[90%] max-w-[350px]"
      >
        {/* Orbit Rings */}

        {[34, 58, 82].map((size, index) => (
          <div
            key={size}
            style={{
              width: `${size}%`,
              height: `${size}%`,
            }}
            className={`pointer-events-none
              absolute left-1/2 top-1/2
              -translate-x-1/2
              -translate-y-1/2
              rounded-full border
              border-[color:var(--border-color)]
              ${index !== 1 ? "border-dashed" : ""}`}
          />
        ))}

        {/* Rotating Orbit */}

        <motion.div
          animate={
            reduceMotion
              ? {}
              : { rotate: 360 }
          }
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none
            absolute left-[9%] top-[9%]
            h-[82%] w-[82%]"
        >
          <div className="absolute left-1/2
            top-0 h-2 w-2
            -translate-x-1/2
            -translate-y-1/2
            rounded-full bg-[var(--accent-secondary)]
            shadow-[0_0_15px_#a78bfa]"
          />
        </motion.div>

        {/* Connection Lines */}

        <svg
          viewBox="0 0 340 340"
          className="pointer-events-none
            absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {categories.map(
            (category, index) => {
              const angle =
                -Math.PI / 2 +
                (index * 2 * Math.PI) /
                  categories.length;

              return (
                <motion.line
                  key={category.id}
                  x1="170"
                  y1="170"
                  x2={
                    170 +
                    Math.cos(angle) * 125
                  }
                  y2={
                    170 +
                    Math.sin(angle) * 125
                  }
                  stroke={category.color}
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                  style={{ opacity: 0.15 }}
                  initial={false}
                  transition={{ duration: reduceMotion ? 0 : 0.3 }}
                  animate={{
                    opacity:
                      activeCategory ===
                      category.id
                        ? 0.9
                        : 0.15,
                  }}
                />
              );
            }
          )}
        </svg>

        {/* Central Developer Node */}

        <div className="absolute left-1/2
          top-1/2 z-10 flex
          h-20 w-20 -translate-x-1/2
          -translate-y-1/2 flex-col
          items-center justify-center
          rounded-full border
          border-violet-400/40
          bg-[var(--bg-card)]
          shadow-[0_0_45px_rgba(167,139,250,0.15)]
          sm:h-24 sm:w-24"
        >
          <span className="text-3xl
            font-black text-[color:var(--accent-secondary)]"
          >
            S.
          </span>

          <span className="font-mono
            text-[7px] uppercase
            tracking-widest text-[color:var(--text-secondary)]"
          >
            Developer
          </span>
        </div>

        {/* Interactive Category Nodes */}

        {categories.map(
          (category, index) => {
            const angle =
              -Math.PI / 2 +
              (index * 2 * Math.PI) /
                categories.length;

            const x =
              50 + Math.cos(angle) * 36.76;

            const y =
              50 + Math.sin(angle) * 36.76;

            const Icon = category.icon;

            const isActive =
              activeCategory === category.id;

            return (
              <div
                key={category.id}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                }}
                className="absolute z-20
                  -translate-x-1/2
                  -translate-y-1/2"
              >
                <motion.button
                  type="button"
                  aria-label={
                    `Show ${category.title} skills`
                  }
                  aria-pressed={isActive}
                  onClick={() =>
                    onSelect(category.id)
                  }
                  whileHover={
                    reduceMotion
                      ? {}
                      : { scale: 1.12 }
                  }
                  whileTap={
                    reduceMotion
                      ? {}
                      : { scale: 0.95 }
                  }
                  style={{
                    color: category.color,
                    background: isActive
                      ? `${category.color}25`
                      : "var(--bg-card)",
                    borderColor: isActive
                      ? category.color
                      : `${category.color}40`,
                    boxShadow: isActive
                      ? `0 0 30px ${category.color}25`
                      : "none",
                  }}
                  className="relative flex
                    h-12 w-12 items-center
                    justify-center rounded-full
                    border transition-colors
                    sm:h-16 sm:w-16"
                >
                  <Icon size={23} />
                </motion.button>

                <span
                  style={{
                    color: isActive
                      ? category.color
                      : "var(--text-secondary)",
                  }}
                  className="pointer-events-none
                    absolute left-1/2
                    top-full mt-2
                    -translate-x-1/2
                    whitespace-nowrap
                    text-[9px] font-medium
                    sm:text-[10px]"
                >
                  {category.title}
                </span>
              </div>
            );
          }
        )}
      </div>

      <p className="absolute bottom-4
        font-mono text-[9px]
        text-[color:var(--text-muted)]"
      >
        SELECT A NODE TO EXPLORE
      </p>
    </div>
  );
};

// ========================================
// Selected Skill Details
// ========================================

const SkillDetails = ({ skill }) => {
  const reduceMotion = useReducedMotion();

  if (!skill) return null;

  const Icon = skill.icon;

  return (
    <motion.div
      key={skill.name}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 12 }
      }
      animate={{ opacity: 1, y: 0 }}
      className="mt-5 rounded-2xl
        border border-[color:var(--border-color)]
        bg-[var(--bg-card)] p-5 sm:p-6"
    >
      <div className="flex items-center
        gap-4"
      >
        <div
          style={{
            color: skill.color,
            background: `${skill.color}15`,
          }}
          className="flex h-12 w-12
            shrink-0 items-center
            justify-center rounded-xl"
        >
          <Icon size={26} />
        </div>

        <div>
          <h4 className="font-bold
            text-[color:var(--text-primary)]"
          >
            {skill.name}
          </h4>

          <p className="mt-1 text-xs
            text-[color:var(--text-secondary)]"
          >
            {skill.description}
          </p>
        </div>
      </div>

      <div className="mt-5 border-t
        border-[color:var(--border-color)] pt-5"
      >
        <p className="mb-3 font-mono
          text-[10px] uppercase
          tracking-widest text-[color:var(--accent-secondary)]"
        >
          Practical experience
        </p>

        <div className="flex flex-wrap gap-2">
          {skill.projects.map((project) => (
            <span
              key={project}
              className="rounded-lg
                border border-[color:var(--border-color)]
                bg-[var(--glass-bg)]
                px-3 py-2 text-xs
                text-[color:var(--text-secondary)]"
            >
              {project}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// ========================================
// Main Skills Section
// ========================================

const Skills = () => {
  const reduceMotion = useReducedMotion();
  const { isDark } = useTheme();
  const categories = baseCategories.map((category) => ({
    ...category,
    color: isDark ? category.color : readableColor(category.color),
    skills: category.skills.map((skill) => ({
      ...skill,
      color: isDark ? skill.color : readableColor(skill.color),
    })),
  }));

  const [activeCategory, setActiveCategory] =
    useState("frontend");

  const [selectedSkill, setSelectedSkill] =
    useState(null);

  const currentCategory = categories.find(
    (category) =>
      category.id === activeCategory
  );

  const handleCategoryChange = (id) => {
    if (id === activeCategory) return;

    setActiveCategory(id);
    setSelectedSkill(null);
  };

  const CategoryIcon = currentCategory.icon;

  return (
    <section
      id="skills"
      className="relative overflow-hidden
        bg-[var(--bg-primary)] px-6 py-24
        text-[color:var(--text-primary)] md:px-12 md:py-32"
    >
      {/* Background */}

      <div className="pointer-events-none
        absolute -left-40 top-10
        h-[450px] w-[450px] rounded-full
        bg-violet-500/[0.05]
        blur-[140px]"
      />

      <div className="pointer-events-none
        absolute -right-40 bottom-10
        h-[400px] w-[400px] rounded-full
        bg-indigo-500/[0.05]
        blur-[140px]"
      />

      <div className="relative z-10
        mx-auto max-w-7xl"
      >
        {/* Section Header */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            ease,
          }}
        >
          <div className="mb-6 flex
            items-center gap-4"
          >
            <span className="font-mono
              text-xs text-[color:var(--accent-primary)]"
            >
              04 / TECH STACK
            </span>

            <span className="h-px w-12
              bg-violet-400/40"
            />

            <span className="text-[10px]
              uppercase tracking-[0.2em]
              text-[color:var(--text-secondary)]"
            >
              My digital toolkit
            </span>
          </div>

          <div className="flex flex-col
            gap-6 lg:flex-row
            lg:items-end
            lg:justify-between"
          >
            <h2 className="text-4xl
              font-black leading-[1.05]
              tracking-[-0.05em]
              sm:text-6xl lg:text-7xl"
            >
              Technology meets

              <span className="gradient-text
                block"
              >
                creativity.
              </span>
            </h2>

            <p className="max-w-sm
              text-sm leading-relaxed
              text-[color:var(--text-secondary)] md:text-base"
            >
              A growing ecosystem of
              technologies that enables me
              to turn ideas into meaningful
              digital experiences.
            </p>
          </div>
        </motion.div>

        {/* Technology Statistics */}

        <div className="mb-8 mt-12 grid
          grid-cols-2 gap-3
          sm:grid-cols-3"
        >
          {[
            {
              value: `${totalSkills}`,
              label: "Technologies",
              icon: Layers3,
            },
            {
              value: `${categories.length}`,
              label: "Technology domains",
              icon: Code2,
            },
            {
              value: "Web + Mobile",
              label: "Development focus",
              icon: Smartphone,
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`rounded-2xl
                  border border-[color:var(--border-color)]
                  bg-[var(--bg-card)] p-5
                  ${
                    index === 2
                      ? "col-span-2 sm:col-span-1"
                      : ""
                  }`}
              >
                <Icon
                  size={19}
                  className="mb-4
                    text-[color:var(--accent-secondary)]"
                />

                <p className="text-xl
                  font-bold tracking-tight
                  sm:text-2xl"
                >
                  {item.value}
                </p>

                <p className="mt-1
                  text-xs text-[color:var(--text-secondary)]"
                >
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive Workspace */}

        <div className="grid items-start
          gap-6 lg:grid-cols-[0.85fr_1.15fr]"
        >
          {/* Left Column */}

          <div className="space-y-5">
            <TechnologyOrbit
              activeCategory={activeCategory}
              categories={categories}
              onSelect={handleCategoryChange}
            />

            {/* Category Navigation */}

            <div
              role="group"
              aria-label="Skill categories"
              className="grid grid-cols-1 gap-2"
            >
              {categories.map((category) => {
                const Icon = category.icon;

                const isActive =
                  activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() =>
                      handleCategoryChange(
                        category.id
                      )
                    }
                    aria-pressed={isActive}
                    style={{
                      borderColor: isActive
                        ? `${category.color}50`
                        : undefined,
                    }}
                    className="group flex
                      w-full items-center
                      gap-4 rounded-xl
                      border border-[color:var(--border-color)]
                      bg-[var(--bg-card)] p-4
                      text-left transition-all
                      hover:bg-[var(--bg-secondary)]"
                  >
                    <div
                      style={{
                        color: category.color,
                        background:
                          `${category.color}12`,
                      }}
                      className="flex h-10 w-10
                        shrink-0 items-center
                        justify-center rounded-lg"
                    >
                      <Icon size={19} />
                    </div>

                    <div className="flex-1">
                      <p className="text-sm
                        font-semibold text-[color:var(--text-primary)]"
                      >
                        {category.title}
                      </p>

                      <p className="mt-1
                        text-[10px]
                        text-[color:var(--text-secondary)]"
                      >
                        {category.subtitle}
                      </p>
                    </div>

                    <span
                      style={{
                        color: isActive
                          ? category.color
                          : "var(--text-muted)",
                      }}
                      className="font-mono
                        text-xs"
                    >
                      {String(
                        category.skills.length
                      ).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column */}

          <div className="rounded-[28px]
            border border-[color:var(--border-color)]
            bg-[var(--bg-secondary)] p-5 sm:p-7"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: 12 }
                }
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: reduceMotion ? 0 : -12,
                }}
                transition={{
                  duration: reduceMotion
                    ? 0
                    : 0.25,
                }}
              >
                {/* Category Header */}

                <div className="mb-7">
                  <div className="flex
                    items-center gap-3"
                  >
                    <div
                      style={{
                        color:
                          currentCategory.color,
                        background:
                          `${currentCategory.color}15`,
                      }}
                      className="flex h-12 w-12
                        items-center
                        justify-center
                        rounded-xl"
                    >
                      <CategoryIcon size={24} />
                    </div>

                    <div>
                      <h3 className="text-2xl
                        font-bold tracking-tight"
                      >
                        {currentCategory.title}
                      </h3>

                      <p
                        style={{
                          color:
                            currentCategory.color,
                        }}
                        className="mt-1
                          font-mono text-[10px]
                          uppercase
                          tracking-widest"
                      >
                        {
                          currentCategory
                            .skills.length
                        }{" "}
                        technologies
                      </p>
                    </div>
                  </div>

                  <p className="mt-5
                    text-sm leading-relaxed
                    text-[color:var(--text-secondary)]"
                  >
                    {currentCategory.description}
                  </p>
                </div>

                {/* Skills Grid */}

                <div className="grid
                  grid-cols-2 gap-3
                  xl:grid-cols-3"
                >
                  {currentCategory.skills.map(
                    (skill) => (
                      <SkillCard
                        key={skill.name}
                        skill={skill}
                        selected={
                          selectedSkill?.name ===
                          skill.name
                        }
                        onSelect={() =>
                          setSelectedSkill(
                            selectedSkill?.name ===
                              skill.name
                              ? null
                              : skill
                          )
                        }
                      />
                    )
                  )}
                </div>

                {/* Skill Details */}

                {selectedSkill ? (
                  <SkillDetails
                    skill={currentCategory.skills.find((skill) => skill.name === selectedSkill.name)}
                  />
                ) : (
                  <div className="mt-5 flex
                    items-center gap-3
                    rounded-xl border
                    border-dashed
                    border-[color:var(--border-color)] p-4"
                  >
                    <Sparkles
                      size={17}
                      className="shrink-0
                        text-[color:var(--accent-secondary)]"
                    />

                    <p className="text-xs
                      text-[color:var(--text-secondary)]"
                    >
                      Select a technology to
                      explore how I use it
                      in my projects.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Statement */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="mt-8 flex flex-col
            justify-between gap-6
            rounded-2xl border
            border-violet-400/10
            bg-violet-400/[0.035] p-6
            sm:flex-row sm:items-center"
        >
          <div className="flex
            items-center gap-4"
          >
            <div className="flex h-12 w-12
              shrink-0 items-center
              justify-center rounded-xl
              bg-violet-400/10
              text-[color:var(--accent-secondary)]"
            >
              <Sparkles size={24} />
            </div>

            <div>
              <h3 className="font-semibold">
                Always learning.
                Always evolving.
              </h3>

              <p className="mt-2 text-xs
                leading-relaxed
                text-[color:var(--text-secondary)]"
              >
                Technology never stops
                evolving, and neither do I.
              </p>
            </div>
          </div>

          <a
            href="#projects"
            className="group inline-flex
              items-center gap-2
              text-sm font-semibold
              text-[color:var(--accent-secondary)]
              hover:text-[color:var(--text-primary)]"
          >
            Explore my work

            <ArrowUpRight
              size={18}
              className="transition-transform
                group-hover:-translate-y-1
                group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
};


export default Skills;
