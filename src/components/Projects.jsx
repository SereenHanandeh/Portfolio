import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import { useState, useEffect, useRef } from "react";

import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Globe,
  X,
  Layers3,
  Code2,
  CheckCircle2,
  Play,
  FolderOpen,
  ExternalLink,
} from "lucide-react";

import { FaGithub as Github } from "react-icons/fa";

import payMaster from "../assets/payMaster.png";
import fffImage from "../assets/fff.png";
import social from "../assets/p2.png";
import adamHome from "../assets/adamHome.png";
import homeStockHome from "../assets/HomeStock/home.png";
import homeStockInventory from "../assets/HomeStock/inventory.png";
import homeStockAdd from "../assets/HomeStock/addProduct.png";
import homeStockAlerts from "../assets/HomeStock/alerts.png";

// Optional screenshots: add these files to assets/homeStock when available.
const optionalHomeStockImages = import.meta.glob(
  "../assets/homeStock/{login,register,admin,user}.png",
  { eager: true, query: "?url", import: "default" },
);
const optionalHomeStockScreens = [
  ["login", "Login"],
  ["register", "Create Account"],
  ["admin", "Administrator Interface"],
  ["user", "Regular User Interface"],
].flatMap(([file, title]) => {
  const image = optionalHomeStockImages[`../assets/homeStock/${file}.png`];
  return image ? [{ image, title }] : [];
});

// ========================================
// Project Data
// ========================================

const projects = [
  {
    id: "paymaster",
    name: "PayMaster",
    subtitle: "Email & Payment Form Application",
    category: "Web Applications",
    type: "Full Stack Application",
    featured: false,

    description:
      "A standalone MERN stack application that simplifies user information collection, payment method selection, and automated email confirmations.",

    overview:
      "PayMaster provides a streamlined experience for collecting user information through a web form. Users can select their preferred payment method and receive an automated confirmation email.",

    challenge:
      "Creating a smooth workflow that connects frontend form handling, backend processing, database operations, and email notifications.",

    solution:
      "A full-stack MERN architecture that connects the user interface to backend services and automated email confirmation functionality.",

    features: [
      "User information collection",
      "Payment method selection",
      "Automated email confirmations",
      "Frontend and backend integration",
      "MongoDB data management",
    ],

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Nodemailer",
      "Axios",
      "CSS",
    ],

    interfaceImage: payMaster,

    demoLink: "https://stunning-clafoutis-dacade.netlify.app/",

    githubLink: "https://github.com/SereenHanandeh/Email-Form",

    gradient: "linear-gradient(135deg, #302345, #191b35)",
  },

  {
    id: "adam-home",
    name: "Adam Home",
    subtitle: "E-commerce & Product Management Platform",
    category: "E-commerce",
    type: "Full Stack Application",
    featured: true,
    status: "In Development",

    description:
      "A modern full-stack e-commerce platform for showcasing home essentials, featuring a product catalog and a dedicated administration dashboard.",

    overview:
      "Adam Home is a full-stack web application developed for a retail business specializing in household products, stationery, and home accessories. The platform provides a customer-facing storefront and a dedicated administration dashboard for managing products, categories, and product images.",

    challenge:
      "Building a scalable and maintainable platform that separates the customer experience from administrative operations while ensuring secure authentication, efficient product management, and reliable database integration.",

    solution:
      "A modular architecture using Angular for the frontend, Node.js and Express.js for the REST API, PostgreSQL for relational data management, and Cloudinary for product image storage. JWT-based authentication protects administrative operations.",

    features: [
      "Responsive customer-facing storefront",
      "Product catalog and category management",
      "Featured products",
      "Dedicated administration dashboard",
      "JWT-based authentication",
      "Role-based access control",
      "Product creation, editing and deletion",
      "Product restoration",
      "Multiple product image uploads",
      "Cloudinary image integration",
      "Dashboard statistics",
      "RESTful API architecture",
      "PostgreSQL cloud database",
    ],

    technologies: [
      "Angular",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Neon Database",
      "Cloudinary",
      "JWT",
      "REST API",
      "Netlify",
    ],

    interfaceImage: adamHome,

    demoLink: "https://6b10ae28264270edfbb1d59e--adamhome.netlify.app/",

    githubLink: "https://github.com/SereenHanandeh/adamHomeF",

    backendLink: "https://github.com/SereenHanandeh/adamHomeB",

    gradient: "linear-gradient(135deg, #3b3025, #201d2e)",
  },

  {
    id: "home-stock",
    name: "Home Stock",
    subtitle: "Smart Household Inventory & Expiry Tracking",
    category: "Mobile Applications",
    type: "Full Stack Mobile Application",
    platform: "mobile",
    featured: false,
    status: "Completed",
    publication: "Not yet published",
    description:
      "A full-stack mobile application for managing household inventory, tracking quantities and expiration dates, and receiving timely alerts, with account registration, login, and separate administrator and user interfaces.",
    overview:
      "Home Stock helps households organize their products, monitor remaining quantities, and track expiration dates. Users can create an account and sign in to access the application. Separate interfaces are provided for administrators and regular users. Proactive alerts help users avoid expired products and unexpected shortages.",
    challenge:
      "Combining account access, distinct user interfaces, inventory tracking, and timely reminders in one mobile application.",
    solution:
      "A Flutter and Dart mobile frontend connected to a Node.js backend and PostgreSQL database, bringing account access, inventory management, quantity monitoring, expiration tracking, and alerts into a single application.",
    features: [
      "New account registration",
      "User login",
      "Dedicated administrator interface",
      "Dedicated regular user interface",
      "Household inventory management",
      "Add and organize household products",
      "Product quantity tracking",
      "Expiration date management",
      "Upcoming expiration alerts",
      "Low-stock alerts",
      "Frontend and backend integration",
    ],
    roles: [
      { title: "Administrator", description: "A dedicated interface for administrator accounts." },
      { title: "Regular User", description: "A dedicated interface for managing household products, quantities, expiration dates, and alerts." },
    ],
    technologies: ["Flutter", "Dart", "Node.js", "PostgreSQL", "REST API"],
    interfaceImage: homeStockHome,
    screenshots: [
      { image: homeStockHome, title: "Home Dashboard" },
      { image: homeStockInventory, title: "Inventory Management" },
      { image: homeStockAdd, title: "Add Product" },
      { image: homeStockAlerts, title: "Smart Alerts" },
      ...optionalHomeStockScreens,
    ],
    demoLink: null,
    githubLink: null,
    backendLink: null,
    videoUrl: null,
    gradient: "linear-gradient(135deg, #173b35, #24203e)",
  },

  {
    id: "social-media",
    name: "Social Media Platform",
    subtitle: "Connecting people digitally",
    category: "Social Media",
    type: "Full Stack Application",

    description:
      "A social networking platform designed to connect people through content sharing, posts, comments, and messaging.",

    overview:
      "A full-stack social media application focused on creating an engaging environment where users can communicate, share ideas, and interact with content.",

    challenge:
      "Combining social interactions, media handling, messaging, and application state into a cohesive user experience.",

    solution:
      "A React frontend connected to Node.js services, PostgreSQL, Redux, Socket.IO, and Cloudinary.",

    features: [
      "Social posts and content sharing",
      "Comments and user engagement",
      "Messaging functionality",
      "Media management",
      "Application state management",
    ],

    technologies: [
      "React",
      "Redux",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Socket.IO",
      "Cloudinary",
    ],

    interfaceImage: social,

    demoLink: "https://moltaqajo.netlify.app/",

    videoUrl: "https://www.youtube.com/embed/Qc7_vmHbi3Y",

    // Add your real repository URL here.
    githubLink: "https://github.com/SereenHanandeh/MERAKI_Academy_Project_5.SereenForked",

    gradient: "linear-gradient(135deg, #252d4c, #171927)",
  },

  {
    id: "hospital",
    name: "Hospital Management System",
    subtitle: "Simplifying healthcare operations",
    category: "Management Systems",
    type: "Full Stack Application",

    description:
      "A web-based management system designed to organize hospital departments, doctors, and patient records.",

    overview:
      "A full-stack web application designed to streamline hospital operations and provide a centralized interface for managing healthcare-related information.",

    challenge:
      "Organizing multiple types of hospital information within a single, accessible management system.",

    solution:
      "A React-based interface integrated with Node.js and MongoDB to manage hospital-related data.",

    features: [
      "Department management",
      "Doctor management",
      "Patient record management",
      "Frontend and backend integration",
      "Centralized data management",
    ],

    technologies: ["React", "Axios", "Node.js", "MongoDB"],

    interfaceImage: fffImage,

    githubLink:
      "https://github.com/C12-SereenHanandeh/MERAKI_Academy_Project_4",

    gradient: "linear-gradient(135deg, #193b3d, #172329)",
  },
];

// ========================================
// Categories
// ========================================

const categories = [
  "All Projects",
  "E-commerce",
  "Mobile Applications",
  "Web Applications",
  "Social Media",
  "Management Systems",
];

const ease = [0.22, 1, 0.36, 1];

// ========================================
// Technology Tags
// ========================================

const TechnologyTags = ({ technologies, limit }) => {
  const visible = limit ? technologies.slice(0, limit) : technologies;

  return (
    <div className="flex flex-wrap gap-2">
      {visible.map((technology) => (
        <span
          key={technology}
          className="rounded-lg border
            border-white/[0.08]
            bg-white/[0.035]
            px-3 py-2 text-xs
            text-slate-300"
        >
          {technology}
        </span>
      ))}

      {limit && technologies.length > limit && (
        <span
          className="rounded-lg
          bg-violet-400/10 px-3 py-2
          text-xs text-violet-300"
        >
          +{technologies.length - limit}
        </span>
      )}
    </div>
  );
};

// ========================================
// Project External Links
// ========================================

const ProjectLinks = ({ project, large = false }) => {
  const links = [
    {
      href: project.demoLink,
      icon: Globe,
      label: "Live Demo",
    },
    {
      href: project.githubLink,
      icon: Github,
      label: project.backendLink ? "Frontend" : "GitHub",
    },
    {
      href: project.backendLink,
      icon: Code2,
      label: "Backend",
    },
  ].filter((link) => link.href);

  return (
    <div className="flex flex-wrap gap-3">
      {links.map((link) => {
        const Icon = link.icon;

        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label}: ${project.name}`}
            title={link.label}
            className={`group inline-flex
              items-center justify-center
              gap-2 rounded-xl border
              border-white/10 bg-white/5
              text-slate-300 transition-all
              duration-300
              hover:border-violet-400/40
              hover:bg-violet-400/10
              hover:text-violet-200
              ${large ? "px-5 py-3 text-sm" : "p-3"}`}
          >
            <Icon size={18} />

            {large && (
              <>
                {link.label}
                <ExternalLink size={13} />
              </>
            )}
          </a>
        );
      })}
    </div>
  );
};

const MobilePreview = ({ project, onOpen }) => {
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      data-cursor="project"
      onClick={onOpen}
      aria-label={`Explore ${project.name}`}
      style={{ background: project.gradient }}
      className="group relative flex w-full
        min-h-[330px] items-center
        justify-center overflow-hidden
        rounded-2xl px-5 py-10
        sm:min-h-[400px]"
    >
      {/* Background */}

      <div
        className="pointer-events-none
        absolute inset-0 grid-background
        opacity-30"
      />

      <div
        className="pointer-events-none
        absolute left-1/2 top-1/2
        h-64 w-64 -translate-x-1/2
        -translate-y-1/2 rounded-full
        bg-violet-400/15 blur-[90px]"
      />

      {/* Mobile Screens */}

      <div
        className="relative flex
        w-full items-center
        justify-center"
      >
        {project.screenshots.slice(0, 3).map((screen, index) => {
          const isCenter = index === 1;

          return (
            <motion.div
              key={screen.title}
              initial={false}
              animate={{
                rotate: (index - 1) * 8,
                y: isCenter ? -12 : 12,
              }}
              whileHover={
                reduceMotion
                  ? {}
                  : {
                      y: -22,
                      rotate: 0,
                      scale: 1.06,
                    }
              }
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 20,
              }}
              className={`relative
                  w-[34%] max-w-[155px]
                  shrink-0 rounded-[22px]
                  border-[4px]
                  border-[#252630]
                  bg-[#090b13] p-[3px]
                  shadow-2xl
                  ${isCenter ? "z-20" : "z-10"}
                  ${index !== 0 ? "-ml-3" : ""}`}
            >
              {/* Phone Screen */}

              <div
                className="relative
                  aspect-[9/19]
                  overflow-hidden
                  rounded-[15px]
                  bg-[#10111b]"
              >
                <img
                  src={screen.image}
                  alt={screen.title}
                  loading="lazy"
                  className="h-full w-full
                      object-contain"
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Hover Action */}

      <div
        className="pointer-events-none
        absolute inset-0 z-30 flex
        items-center justify-center
        bg-black/20 opacity-0
        transition-opacity duration-300
        group-hover:opacity-100
        group-focus-visible:opacity-100"
      >
        <span
          className="flex items-center
          gap-2 rounded-full
          border border-white/20
          bg-[#090b13]/85 px-5 py-3
          text-sm font-medium text-white
          backdrop-blur-xl"
        >
          Explore application
          <ArrowUpRight size={18} />
        </span>
      </div>
    </button>
  );
};

// ========================================
// Project Preview
// ========================================

const ProjectPreview = ({ project, onOpen }) => {
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      data-cursor="project"
      onClick={onOpen}
      aria-label={`View ${project.name} case study`}
      style={{ background: project.gradient }}
      className="group/preview relative flex
        aspect-[16/10] w-full items-center
        justify-center overflow-hidden
        rounded-2xl p-5 sm:p-8"
    >
      {/* Background Grid */}

      <div
        className="pointer-events-none
        absolute inset-0 grid-background
        opacity-50"
      />

      {/* Browser Mockup */}

      <motion.div
        whileHover={reduceMotion ? {} : { scale: 1.045, y: -5 }}
        transition={{ duration: 0.45, ease }}
        className="relative z-10 w-full
          overflow-hidden rounded-xl
          border border-white/15
          bg-[#11121c]
          shadow-[0_25px_60px_rgba(0,0,0,0.4)]"
      >
        {/* Browser Header */}

        <div
          className="flex items-center
          justify-between border-b
          border-white/10 px-4 py-3"
        >
          <div className="flex gap-1.5">
            <span
              className="h-2 w-2
              rounded-full bg-rose-400"
            />

            <span
              className="h-2 w-2
              rounded-full bg-amber-400"
            />

            <span
              className="h-2 w-2
              rounded-full bg-emerald-400"
            />
          </div>

          <span
            className="truncate
            font-mono text-[9px]
            text-slate-500"
          >
            Project Preview
          </span>

          <Code2 size={13} className="text-slate-500" />
        </div>

        {/* Project Screenshot */}

        <div
          className="flex aspect-video
          items-center justify-center
          overflow-hidden bg-[#0c0d16]"
        >
          <img
            src={project.interfaceImage}
            alt={`${project.name} interface`}
            loading="lazy"
            className="h-full w-full
              object-contain"
          />
        </div>
      </motion.div>

      {/* Hover Overlay */}

      <div
        className="pointer-events-none
        absolute inset-0 z-20 flex
        items-center justify-center
        bg-black/20 opacity-0
        transition-opacity duration-300
        group-hover/preview:opacity-100
        group-focus-visible/preview:opacity-100"
      >
        <span
          className="flex items-center
          gap-2 rounded-full border
          border-white/20 bg-[#090b13]/80
          px-5 py-3 text-sm font-medium
          text-white backdrop-blur-xl"
        >
          View project
          <ArrowUpRight size={17} />
        </span>
      </div>
    </button>
  );
};

// ========================================
// Project Card
// ========================================

const ProjectCard = ({ project, index, featured, onOpen }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{
        opacity: 0,
        scale: reduceMotion ? 1 : 0.96,
      }}
      transition={{ duration: 0.45, ease }}
      className={`group relative
        overflow-hidden rounded-[26px]
        border border-white/[0.08]
        bg-[#12131e] p-4
        transition-colors duration-300
        hover:border-violet-400/30
        ${featured ? "md:col-span-2" : ""}`}
    >
      <div
        className={`grid h-full gap-6
          ${
            featured
              ? "lg:grid-cols-[1.2fr_1fr] lg:items-center"
              : "grid-cols-1"
          }`}
      >
        {/* Visual */}

        <div className="relative">
          {project.platform === "mobile" ? (
            <MobilePreview project={project} onOpen={onOpen} />
          ) : (
            <ProjectPreview project={project} onOpen={onOpen} />
          )}

          <span
            className="absolute
            left-3 top-3 z-30
            rounded-lg bg-[#090b13]/85
            px-3 py-2 font-mono
            text-xs text-violet-200
            backdrop-blur-xl"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Project Information */}

        <div
          className={`flex h-full
          flex-col justify-between
          ${featured ? "p-4 lg:p-7" : "p-3"}`}
        >
          <div>
            <div
              className="mb-4 flex
              flex-wrap items-center gap-3"
            >
              <span
                className="font-mono
                text-[10px] uppercase
                tracking-[0.18em]
                text-violet-300"
              >
                {project.type}
              </span>

          {project.status && (
  <span
    className={`inline-flex items-center
      gap-2 rounded-full border
      px-3 py-1 text-[10px] font-medium
      ${
        project.status === "Completed"
          ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
          : "border-amber-400/20 bg-amber-400/10 text-amber-300"
      }`}
  >
    <span
      className={`h-2 w-2 rounded-full
        ${
          project.status === "Completed"
            ? "bg-emerald-400"
            : "bg-amber-400 animate-pulse"
        }`}
    />

    {project.status}
  </span>
)}

              {project.publication && (
                <span className="text-xs text-slate-400">{project.publication}</span>
              )}

              {featured && (
                <span
                  className="rounded-full
                  border border-violet-400/20
                  bg-violet-400/10
                  px-3 py-1 text-[10px]
                  text-violet-200"
                >
                  Featured Project
                </span>
              )}
            </div>

            <h3
              className={`font-black
                leading-tight tracking-tight
                ${featured ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}
            >
              {project.name}
            </h3>

            <p
              className="mt-2 text-sm
              text-violet-300/80"
            >
              {project.subtitle}
            </p>

            <p
              className="mb-6 mt-5
              text-sm leading-relaxed
              text-slate-400"
            >
              {project.description}
            </p>

            <TechnologyTags
              technologies={project.technologies}
              limit={featured ? 6 : 4}
            />
          </div>

          {/* Card Footer */}

          <div
            className="mt-8 flex flex-wrap
            items-center justify-between
            gap-4 border-t
            border-white/[0.07] pt-5"
          >
            <button
              onClick={onOpen}
              className="group/link inline-flex
                items-center gap-2 text-sm
                font-semibold text-violet-300
                hover:text-white"
            >
              Explore case study
              <ArrowUpRight
                size={18}
                className="transition-transform
                  group-hover/link:-translate-y-1
                  group-hover/link:translate-x-1"
              />
            </button>

            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const MobileGallery = ({ screenshots }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % screenshots.length);
  };

  const previous = () => {
    setActiveIndex(
      (prev) => (prev - 1 + screenshots.length) % screenshots.length,
    );
  };

  return (
    <div
      className="relative overflow-hidden
      rounded-2xl border border-white/10
      bg-gradient-to-br from-[#173b35]
      to-[#24203e] p-5 sm:p-10"
    >
      <div className="mb-8 text-center">
        <p
          className="font-mono text-xs
          uppercase tracking-widest
          text-violet-300"
        >
          Application screenshots
        </p>
      </div>

      <div
        className="flex items-center
        justify-center gap-3 sm:gap-12"
      >
        <button
          type="button"
          onClick={previous}
          aria-label="Previous screenshot"
          className="flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-full border border-white/15
            bg-black/20 text-xl
            hover:bg-violet-400/20"
        >
          ←
        </button>

        <div
          className="relative w-full
          max-w-[260px] overflow-hidden
          rounded-[32px] border-[6px]
          border-[#292a35] bg-[#090b13]
          p-1 shadow-2xl"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeIndex}
              src={screenshots[activeIndex].image}
              alt={screenshots[activeIndex].title}
              initial={reduceMotion ? false : { opacity: 0, x: 20 }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: reduceMotion ? 0 : -20,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
              className="aspect-[9/19]
                w-full rounded-[23px]
                object-contain"
            />
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next screenshot"
          className="flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-full border border-white/15
            bg-black/20 text-xl
            hover:bg-violet-400/20"
        >
          →
        </button>
      </div>

      <div className="mt-7 text-center">
        <h4 className="text-lg font-semibold">
          {screenshots[activeIndex].title}
        </h4>

        <div
          className="mt-5 flex
          justify-center gap-2"
        >
          {screenshots.map((screen, index) => (
            <button
              key={screen.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={screen.title}
              aria-pressed={index === activeIndex}
              className={`h-2.5 rounded-full
                transition-all duration-300
                ${
                  index === activeIndex
                    ? "w-8 bg-violet-300"
                    : "w-2.5 bg-white/25"
                }`}
            />
          ))}
        </div>

        <p
          aria-live="polite"
          className="mt-4 font-mono
            text-xs text-slate-400"
        >
          {activeIndex + 1} / {screenshots.length}
        </p>
      </div>
    </div>
  );
};

// ========================================
// Case Study Modal
// ========================================

const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const [showVideo, setShowVideo] = useState(false);

  // Lock scroll and manage focus.

  useEffect(() => {
    const previousFocus = document.activeElement;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "Tab") {
        const elements = dialogRef.current?.querySelectorAll(
          'button:not([disabled]), a[href], iframe, [tabindex="0"]',
        );

        if (!elements?.length) return;

        const first = elements[0];

        const last = elements[elements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);

      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[150]
        flex items-center justify-center
        bg-black/75 p-3
        backdrop-blur-xl sm:p-6"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={reduceMotion ? false : { opacity: 0, y: 60, scale: 0.97 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          y: reduceMotion ? 0 : 40,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.4,
          ease,
        }}
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90dvh]
          w-full max-w-5xl overflow-y-auto
          overscroll-contain rounded-[26px]
          border border-white/10
          bg-[#10111b] text-white
          shadow-2xl"
      >
        {/* Sticky Modal Navigation */}

        <div
          className="sticky top-0 z-40
          flex items-center justify-between
          gap-4 border-b border-white/10
          bg-[#10111b]/95 px-5 py-4
          backdrop-blur-2xl sm:px-8"
        >
          <div
            className="flex items-center
            gap-3"
          >
            <FolderOpen size={19} className="text-violet-300" />

            <span
              className="font-mono
              text-[10px] uppercase
              tracking-widest text-slate-400"
            >
              Project Case Study
            </span>
          </div>

          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-full border
              border-white/10 bg-white/5
              p-3 text-white
              hover:bg-violet-400/15"
          >
            <X size={21} />
          </button>
        </div>

        {/* Modal Body */}

        <div className="p-5 sm:p-10">
          {/* Project Header */}

          <div className="mb-8">
            <p
              className="mb-4 font-mono
              text-xs uppercase
              tracking-widest text-violet-300"
            >
              {project.category}
            </p>

            <h2
              id="project-modal-title"
              className="text-3xl font-black
                tracking-tight
                sm:text-5xl lg:text-6xl"
            >
              {project.name}
            </h2>

            <p
              className="mt-4 max-w-2xl
              text-base leading-relaxed
              text-slate-400"
            >
              {project.description}
            </p>

            <div className="mt-6">
              <ProjectLinks project={project} large />
            </div>
          </div>

          {/* Full Project Screenshot */}
          {project.platform === "mobile" && project.screenshots?.length ? (
            <MobileGallery screenshots={project.screenshots} />
          ) : (
            <div
              style={{ background: project.gradient }}
              className="overflow-hidden rounded-2xl
      p-4 sm:p-10"
            >
              <img
                src={project.interfaceImage}
                alt={`${project.name} screenshot`}
                className="w-full rounded-xl
        object-contain shadow-2xl"
              />
            </div>
          )}

          {/* Project Overview */}

          <div className="mt-12">
            <p
              className="mb-3 font-mono
              text-xs text-violet-400"
            >
              01 / OVERVIEW
            </p>

            <h3
              className="mb-4 text-2xl
              font-bold tracking-tight"
            >
              About the project
            </h3>

            <p
              className="leading-relaxed
              text-slate-400"
            >
              {project.overview}
            </p>
          </div>

          {/* Challenge & Solution */}

          <div
            className="mt-8 grid
            gap-4 md:grid-cols-2"
          >
            <div
              className="rounded-2xl
              border border-white/[0.08]
              bg-white/[0.025] p-6"
            >
              <span
                className="font-mono
                text-xs text-violet-400"
              >
                02 / CHALLENGE
              </span>

              <h3
                className="mb-4 mt-4
                text-xl font-bold"
              >
                The challenge
              </h3>

              <p
                className="text-sm
                leading-relaxed text-slate-400"
              >
                {project.challenge}
              </p>
            </div>

            <div
              className="rounded-2xl
              border border-violet-400/15
              bg-violet-400/5 p-6"
            >
              <span
                className="font-mono
                text-xs text-violet-400"
              >
                03 / SOLUTION
              </span>

              <h3
                className="mb-4 mt-4
                text-xl font-bold"
              >
                The solution
              </h3>

              <p
                className="text-sm
                leading-relaxed text-slate-400"
              >
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Features */}

          <div className="mt-12">
            <p
              className="mb-3 font-mono
              text-xs text-violet-400"
            >
              04 / FEATURES
            </p>

            <h3
              className="mb-6 text-2xl
              font-bold tracking-tight"
            >
              Key functionality
            </h3>

            <div
              className="grid
              gap-3 sm:grid-cols-2"
            >
              {project.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center
                    gap-3 rounded-xl
                    border border-white/[0.06]
                    bg-white/[0.025] p-4"
                >
                  <CheckCircle2
                    size={18}
                    className="shrink-0
                      text-violet-300"
                  />

                  <span
                    className="text-sm
                    text-slate-300"
                  >
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {project.roles?.length > 0 && (
            <div className="mt-12">
              <h3 className="mb-6 text-2xl font-bold">User roles & interfaces</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.roles.map((role) => (
                  <div key={role.title} className="rounded-2xl border border-violet-400/15 bg-violet-400/5 p-6">
                    <h4 className="mb-3 text-lg font-semibold text-violet-300">{role.title}</h4>
                    <p className="text-sm leading-relaxed text-slate-400">{role.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technologies */}

          <div className="mt-12">
            <p
              className="mb-3 font-mono
              text-xs text-violet-400"
            >
              05 / TECHNOLOGY
            </p>

            <h3
              className="mb-6 flex
              items-center gap-3
              text-2xl font-bold"
            >
              <Layers3 size={24} className="text-violet-300" />
              Technology stack
            </h3>

            <TechnologyTags technologies={project.technologies} />
          </div>

          {/* Video Demonstration */}

          {project.videoUrl && (
            <div className="mt-12">
              <p
                className="mb-3 font-mono
                text-xs text-violet-400"
              >
                06 / DEMONSTRATION
              </p>

              <h3
                className="mb-6 text-2xl
                font-bold"
              >
                See it in action
              </h3>

              <div
                className="relative
                aspect-video overflow-hidden
                rounded-2xl border
                border-white/10 bg-black"
              >
                {showVideo ? (
                  <iframe
                    src={project.videoUrl}
                    title={`${project.name} demonstration`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <button
                    onClick={() => setShowVideo(true)}
                    className="group relative
                      flex h-full w-full
                      items-center justify-center"
                  >
                    <img
                      src={project.interfaceImage}
                      alt=""
                      className="absolute inset-0
                        h-full w-full object-cover
                        opacity-30"
                    />

                    <span
                      className="relative
                      z-10 flex flex-col
                      items-center gap-4"
                    >
                      <span
                        className="flex
                        h-16 w-16 items-center
                        justify-center rounded-full
                        bg-violet-300
                        text-[#090b13]
                        transition-transform
                        group-hover:scale-110"
                      >
                        <Play size={26} fill="currentColor" />
                      </span>

                      <span
                        className="text-sm
                        font-medium text-white"
                      >
                        Load project demonstration
                      </span>
                    </span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Modal Footer */}

          <div
            className="mt-12 flex flex-wrap
            items-center justify-between
            gap-4 border-t
            border-white/10 pt-8"
          >
            <ProjectLinks project={project} large />

            <button
              onClick={onClose}
              className="rounded-xl
                bg-violet-300 px-6 py-3
                text-sm font-semibold
                text-[#090b13]
                hover:bg-white"
            >
              Back to projects
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ========================================
// Main Projects Section
// ========================================

const Projects = () => {
  const reduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState("All Projects");

  const [selectedProject, setSelectedProject] = useState(null);

  const closeModal = useRef(() => setSelectedProject(null)).current;

  const orderedProjects = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || Number(b.id === "home-stock") - Number(a.id === "home-stock"));

  const filteredProjects = orderedProjects.filter(
    (project) =>
      activeCategory === "All Projects" || project.category === activeCategory,
  );

  return (
    <section
      id="projects"
      className="relative overflow-hidden
        bg-[#090b13] px-6 py-24
        text-white md:px-12 md:py-32"
    >
      {/* Ambient Background */}

      <div
        className="pointer-events-none
        absolute -right-40 top-20
        h-[500px] w-[500px]
        rounded-full bg-violet-600/[0.06]
        blur-[150px]"
      />

      <div
        className="pointer-events-none
        absolute -left-40 bottom-20
        h-[400px] w-[400px]
        rounded-full bg-indigo-500/[0.05]
        blur-[120px]"
      />

      <div
        className="relative z-10
        mx-auto max-w-7xl"
      >
        {/* Section Header */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <div
            className="mb-6 flex
            items-center gap-4"
          >
            <span
              className="font-mono
              text-xs text-violet-400"
            >
              03 / PROJECTS
            </span>

            <span
              className="h-px w-12
              bg-violet-400/40"
            />

            <span
              className="text-[10px]
              uppercase tracking-[0.25em]
              text-slate-500"
            >
              Selected work
            </span>
          </div>

          <div
            className="flex flex-col
            gap-6 lg:flex-row
            lg:items-end lg:justify-between"
          >
            <h2
              className="text-4xl
              font-black leading-[1.05]
              tracking-[-0.05em]
              sm:text-6xl lg:text-7xl"
            >
              Ideas turned into
              <span className="gradient-text block">reality.</span>
            </h2>

            <p
              className="max-w-sm text-sm
              leading-relaxed text-slate-400
              md:text-base"
            >
              A selection of projects that reflect my passion for creating
              practical, meaningful, and engaging digital solutions.
            </p>
          </div>
        </motion.div>

        {/* Project Filters */}

        <div
          className="mb-10 mt-12 flex
          flex-wrap items-center
          justify-between gap-5"
        >
          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`relative
                  overflow-hidden rounded-full
                  border px-5 py-3 text-xs
                  font-medium transition-colors
                  ${
                    activeCategory === category
                      ? "border-violet-300 text-[#090b13]"
                      : "border-white/10 text-slate-400 hover:text-white"
                  }`}
              >
                {activeCategory === category && (
                  <motion.span
                    layoutId="active-project-filter"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                    className="absolute inset-0
                      rounded-full bg-violet-300"
                  />
                )}

                <span className="relative z-10">{category}</span>
              </button>
            ))}
          </div>

          <span
            aria-live="polite"
            className="font-mono text-xs
              text-slate-500"
          >
            {String(filteredProjects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>

        {/* Project Grid */}

        <motion.div
          layout={!reduceMotion}
          className="grid grid-cols-1
            gap-5 md:grid-cols-2"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={orderedProjects.indexOf(project)}
                featured={project.featured && activeCategory === "All Projects"}
                onOpen={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub CTA */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col
            items-start justify-between
            gap-6 rounded-2xl border
            border-white/[0.08]
            bg-white/[0.025] p-7
            sm:flex-row sm:items-center"
        >
          <div
            className="flex items-center
            gap-4"
          >
            <div
              className="flex h-12 w-12
              shrink-0 items-center
              justify-center rounded-xl
              bg-violet-400/10
              text-violet-300"
            >
              <Github size={24} />
            </div>

            <div>
              <h3 className="font-semibold">There's more on GitHub.</h3>

              <p
                className="mt-1 text-xs
                text-slate-500"
              >
                Explore my repositories and development journey.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/SereenHanandeh"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center
              gap-3 rounded-xl border
              border-violet-400/20
              px-5 py-3 text-sm font-medium
              text-violet-300
              hover:bg-violet-400/10"
          >
            Visit GitHub
            <ArrowRight
              size={17}
              className="transition-transform
                group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>

      {/* Modal Portal */}

      {createPortal(
        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              key={selectedProject.id}
              project={selectedProject}
              onClose={closeModal}
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
};

export default Projects;
