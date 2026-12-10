
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  Copy,
  Check,
  FileText,
  Clock,
  Heart,
} from "lucide-react";

import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
} from "react-icons/fa";

const email = "sereen.ihanandeh@gmail.com";

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Certificates", "certificates"],
  ["Contact", "contact"],
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/SereenHanandeh",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sereenhanandeh",
    icon: Linkedin,
  },
  {
    label: "Resume",
    href: "https://sereenresume.netlify.app/resume.pdf",
    icon: FileText,
  },
];

const stack = [
  "React",
  "Vite",
  "Tailwind CSS",
  "Framer Motion",
  "EmailJS",
];

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Riyadh",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const socialClass = `
  rounded-xl border
  border-[color:var(--border-color)]
  bg-[var(--glass-bg)]
  p-3
  text-[color:var(--text-secondary)]
  transition-colors duration-300
  hover:border-[color:var(--accent-primary)]
  hover:text-[color:var(--accent-primary)]
`;

const Footer = () => {
  const reduced = useReducedMotion();

  const [time, setTime] = useState(() =>
    clock.format(new Date())
  );

  const [copyStatus, setCopyStatus] = useState("");

  const timeout = useRef(null);

  // Live clock

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(clock.format(new Date()));
    }, 1000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout.current);
    };
  }, []);

  // Copy email address

  const copyEmail = async () => {
    clearTimeout(timeout.current);

    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Email copied!");
    } catch {
      setCopyStatus(
        "Unable to copy. Please select the email address."
      );
    }

    timeout.current = setTimeout(() => {
      setCopyStatus("");
    }, 3500);
  };

  // Back to top

  const backToTop = () => {
    const home = document.getElementById("home");

    window.scrollTo({
      top: 0,
      behavior: reduced ? "instant" : "smooth",
    });

    if (home) {
      if (!home.hasAttribute("tabindex")) {
        home.setAttribute("tabindex", "-1");
      }

      home.focus({ preventScroll: true });
    }
  };

  return (
    <footer
      className="
        relative overflow-hidden border-t
        border-[color:var(--border-color)]
        bg-[var(--bg-primary)]
        px-6 pt-16
        text-[color:var(--text-primary)]
        transition-colors duration-300
        md:px-12 md:pt-24
      "
    >
      {/* Ambient background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -top-40 left-1/2
          h-96 w-96 -translate-x-1/2
          rounded-full bg-violet-500/10
          blur-[140px]
        "
      />

      <div className="relative mx-auto max-w-7xl">

        {/* Call to action */}

        <motion.div
          initial={
            reduced
              ? false
              : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduced ? 0 : 0.6,
          }}
          className="
            flex flex-col gap-8
            border-b
            border-[color:var(--border-color)]
            pb-12
            sm:flex-row sm:items-end
            sm:justify-between
          "
        >
          <div>
            <p
              className="
                mb-5 font-mono text-[10px]
                uppercase tracking-[0.2em]
                text-[color:var(--accent-secondary)]
              "
            >
              07 / The next chapter
            </p>

            <h2
              className="
                text-4xl font-black
                leading-tight tracking-tight
                sm:text-6xl
              "
            >
              The next great thing

              <span className="gradient-text block">
                starts here.
              </span>
            </h2>

            <p
              className="
                mt-4 text-sm
                text-[color:var(--text-secondary)]
              "
            >
              Have something in mind? Let&apos;s
              create it together.
            </p>
          </div>

          <a
            href="#contact"
            className="
              group inline-flex w-fit shrink-0
              items-center gap-3 rounded-full
              bg-[var(--accent-secondary)]
              px-6 py-4 text-sm font-semibold
              text-[color:var(--on-accent)]
              transition-all duration-300
              hover:brightness-110
              hover:shadow-[var(--shadow-glow)]
            "
          >
            Let&apos;s talk

            <ArrowUpRight
              size={19}
              className="
                transition-transform
                group-hover:-translate-y-1
                group-hover:translate-x-1
              "
            />
          </a>
        </motion.div>

        {/* Main footer content */}

        <div
          className="
            grid gap-10 py-12
            sm:grid-cols-2
            lg:grid-cols-[1.3fr_0.7fr_1fr]
          "
        >
          {/* Personal brand */}

          <div className="min-w-0">
            <a
              href="#home"
              className="inline-flex items-center gap-3"
              aria-label="Sereen — Home"
            >
              <span
                className="
                  flex h-12 w-12 items-center
                  justify-center rounded-xl
                  border border-violet-400/30
                  bg-violet-400/10
                  text-2xl font-black
                  text-[color:var(--accent-secondary)]
                "
              >
                S.
              </span>

              <span className="font-bold">
                Sereen Hanandeh
              </span>
            </a>

            <p
              className="
                mt-4 text-sm
                text-[color:var(--text-secondary)]
              "
            >
              Full Stack & Mobile Developer
            </p>

            <p
              className="
                mt-3 max-w-xs text-sm
                leading-relaxed
                text-[color:var(--text-secondary)]
              "
            >
              Building thoughtful digital
              experiences, from the first idea
              to the final line of code.
            </p>

            {/* Social links */}

            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(
                ({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className={socialClass}
                  >
                    <Icon size={19} />
                  </a>
                )
              )}

              <a
                href={`mailto:${email}`}
                aria-label="Email"
                title="Email"
                className={socialClass}
              >
                <Mail size={19} />
              </a>
            </div>
          </div>

          {/* Navigation */}

          <nav aria-label="Footer navigation">
            <h3
              className="
                mb-5 font-mono text-xs
                uppercase tracking-widest
                text-[color:var(--accent-secondary)]
              "
            >
              Navigation
            </h3>

            <div className="grid gap-3">
              {links.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="
                    group flex w-fit items-center
                    gap-2 text-sm
                    text-[color:var(--text-secondary)]
                    transition-colors
                    hover:text-[color:var(--accent-primary)]
                  "
                >
                  {label}

                  <ArrowUpRight
                    size={13}
                    className="
                      opacity-0 transition-opacity
                      group-hover:opacity-100
                      group-focus-visible:opacity-100
                    "
                  />
                </a>
              ))}
            </div>
          </nav>

          {/* Contact information */}

          <div className="min-w-0">
            <h3
              className="
                mb-5 font-mono text-xs
                uppercase tracking-widest
                text-[color:var(--accent-secondary)]
              "
            >
              Get in touch
            </h3>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${email}`}
                className="
                  break-all text-sm
                  text-[color:var(--text-secondary)]
                  transition-colors
                  hover:text-[color:var(--accent-primary)]
                "
              >
                {email}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="
                  rounded-lg border
                  border-[color:var(--border-color)]
                  p-2
                  text-[color:var(--accent-secondary)]
                  transition-colors
                  hover:bg-[var(--bg-secondary)]
                "
              >
                {copyStatus === "Email copied!" ? (
                  <Check size={16} />
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>

            <p
              role="status"
              className="
                mt-2 min-h-[20px] text-xs
                text-[color:var(--text-secondary)]
              "
            >
              {copyStatus}
            </p>

            {/* Live local time */}

            <div
              className="
                mt-4 rounded-2xl border
                border-[color:var(--border-color)]
                bg-[var(--bg-card)]
                p-4 transition-colors duration-300
              "
            >
              <div
                className="
                  flex items-center gap-2 text-xs
                  text-[color:var(--text-secondary)]
                "
              >
                <Clock
                  size={15}
                  className="
                    text-[color:var(--accent-secondary)]
                  "
                />

                Saudi Arabia · UTC+3
              </div>

              <p
                className="
                  mt-2 font-mono text-2xl
                  tabular-nums
                  text-[color:var(--text-primary)]
                "
              >
                {time}
              </p>
            </div>
          </div>
        </div>

        {/* Technology stack */}

        <div
          className="
            flex flex-wrap items-center gap-3
            border-t
            border-[color:var(--border-color)]
            pt-7
          "
        >
          <span
            className="
              mr-2 font-mono text-[10px]
              uppercase tracking-widest
              text-[color:var(--text-secondary)]
            "
          >
            Crafted with
          </span>

          {stack.map((tech) => (
            <span
              key={tech}
              className="
                rounded-lg border
                border-[color:var(--border-color)]
                bg-[var(--glass-bg)]
                px-3 py-2 text-xs
                text-[color:var(--text-secondary)]
                transition-colors duration-300
                hover:border-[color:var(--accent-primary)]
              "
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Decorative signature */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none select-none
            py-6 text-center
            text-[clamp(3rem,14vw,12rem)]
            font-black leading-none
            tracking-[-0.07em]
            text-[color:var(--accent-secondary)]
            opacity-[0.08]
          "
        >
          SEREEN.
        </div>

        {/* Copyright */}

        <div
          className="
            flex flex-wrap items-center
            justify-between gap-4
            border-t
            border-[color:var(--border-color)]
            py-6 text-xs
            text-[color:var(--text-secondary)]
          "
        >
          <p>
            © {new Date().getFullYear()} Sereen
            Hanandeh. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            Designed & built with

            <Heart
              size={13}
              className="
                text-[color:var(--accent-secondary)]
              "
            />
          </p>

          <button
            type="button"
            onClick={backToTop}
            className="
              group flex items-center gap-2
              rounded-full border
              border-[color:var(--border-color)]
              px-4 py-3
              text-[color:var(--accent-secondary)]
              transition-colors
              hover:border-[color:var(--accent-primary)]
              hover:bg-[var(--glass-bg)]
            "
          >
            Back to top

            <ArrowUp
              size={16}
              className="
                transition-transform
                group-hover:-translate-y-1
              "
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
