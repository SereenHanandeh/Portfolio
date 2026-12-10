import { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  Home,
  UserRound,
  FolderOpen,
  Code2,
  Award,
  Mail,
  Search,
  Menu,
  X,
  ArrowUpRight,
  Command,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const sections = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: UserRound },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "contact", label: "Contact", icon: Mail },
];
const ease = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const reduced = useReducedMotion();
  const { isDark, toggleTheme } = useTheme();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [panel, setPanel] = useState(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [transition, setTransition] = useState(null);
  const busy = useRef(false);
  const timers = useRef([]);
  const dialog = useRef(null);
  const search = useRef(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const results = sections.filter((s) =>
    s.label.toLowerCase().includes(query.toLowerCase().trim()),
  );

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 40);
      let current = "home";
      for (const s of sections) {
        if (
          (document.getElementById(s.id)?.getBoundingClientRect().top ??
            Infinity) <=
          window.innerHeight / 3
        )
          current = s.id;
      }
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 4
      )
        current = "contact";
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const openPanel = useCallback((kind) => {
    if (busy.current) return;
    setQuery("");
    setIndex(0);
    setPanel(kind);
  }, []);
  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (panel === "search") setPanel(null);
        else openPanel("search");
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [panel, openPanel]);
  useEffect(() => {
    if (!panel) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() =>
      (search.current || dialog.current?.querySelector("button"))?.focus(),
    );
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [panel]);

  const navigate = (e, id) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) return;
    e?.preventDefault();
    const target = document.getElementById(id);
    if (!target || busy.current) return;
    setPanel(null);
    const jump = () => {
      target.scrollIntoView({ behavior: "instant", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      setActive(id);
    };
    if (reduced || active === id) {
      requestAnimationFrame(jump);
      return;
    }
    busy.current = true;
    setTransition(sections.find((s) => s.id === id));
    timers.current.push(setTimeout(jump, 380));
    timers.current.push(setTimeout(() => setTransition(null), 650));
    timers.current.push(
      setTimeout(() => {
        busy.current = false;
      }, 1050),
    );
  };
  const panelKey = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setPanel(null);
    }
    if (panel === "search" && ["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      if (results.length)
        setIndex(
          (i) =>
            (i + (e.key === "ArrowDown" ? 1 : -1) + results.length) %
            results.length,
        );
    }
    if (
      panel === "search" &&
      e.key === "Enter" &&
      e.target === search.current &&
      results[index]
    )
      navigate(e, results[index].id);
    if (e.key === "Tab") {
      const nodes = dialog.current?.querySelectorAll("button, input, a[href]");
      if (!nodes?.length) return;
      const first = nodes[0],
        last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <>
      <motion.header
        initial={reduced ? false : { y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.65, ease }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5"
      >
        <nav
          aria-label="Main navigation"
          className={`relative mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-hidden rounded-2xl border border-[var(--border-color)] px-3 py-3 backdrop-blur-2xl sm:px-6 ${scrolled ? "bg-[var(--glass-strong)] shadow-2xl" : "bg-[var(--glass-strong)]"}`}
        >
          <a
            href="#home"
            onClick={(e) => navigate(e, "home")}
            className="flex shrink-0 items-center gap-3 text-[var(--text-primary)]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent-secondary)] text-xl font-black text-[var(--on-accent)]">
              S.
            </span>
            <span className="hidden font-bold sm:block">
              sereen<span className="text-[var(--accent-secondary)]">.dev</span>
            </span>
          </a>
          <div className="hidden items-center gap-1 xl:flex">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => navigate(e, s.id)}
                aria-current={active === s.id ? "location" : undefined}
                className={`relative rounded-lg px-4 py-2 text-sm ${active === s.id ? "text-[var(--accent-secondary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}
              >
                {active === s.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-violet-400/10"
                  />
                )}
                <span className="relative">{s.label}</span>
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              title={isDark ? "Light mode" : "Dark mode"}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--accent-secondary)] transition-colors hover:bg-[var(--bg-secondary)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? "sun" : "moon"}
                  initial={
                    reduced ? false : { opacity: 0, rotate: -60, scale: 0.7 }
                  }
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={
                    reduced
                      ? { opacity: 1 }
                      : { opacity: 0, rotate: 60, scale: 0.7 }
                  }
                  transition={{ duration: reduced ? 0 : 0.18 }}
                  className="flex items-center justify-center"
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <button
              type="button"
              onClick={() => openPanel("search")}
              aria-label="Quick navigation search"
              className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--glass-bg)] p-3 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <Search size={17} />
              <span className="hidden items-center gap-1 font-mono text-xs sm:flex">
                <Command size={12} /> / Ctrl K
              </span>
            </button>
            <button
              type="button"
              onClick={() => openPanel("menu")}
              aria-label="Open navigation menu"
              aria-expanded={panel === "menu"}
              className="rounded-xl border border-[var(--border-color)] p-3 text-[var(--text-primary)] xl:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[var(--accent-secondary)]"
            style={{ scaleX: reduced ? scrollYProgress : progress }}
          />
        </nav>
      </motion.header>
      <aside
        aria-label="Section shortcuts"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 2xl:flex"
      >
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={(e) => navigate(e, s.id)}
            title={s.label}
            aria-label={s.label}
            aria-current={active === s.id ? "location" : undefined}
            className={`rounded-full transition-all ${active === s.id ? "h-3 w-3 bg-[var(--accent-secondary)] shadow-[0_0_12px_#a78bfa]" : "h-2 w-2 bg-[var(--text-muted)] hover:bg-[var(--accent-primary)]"}`}
          />
        ))}
      </aside>
      <AnimatePresence>
        {panel && (
          <motion.div
            key="nav-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-start justify-center overflow-y-auto bg-black/75 p-4 pt-[12vh] backdrop-blur-lg"
            onClick={() => setPanel(null)}
          >
            <motion.div
              ref={dialog}
              role="dialog"
              aria-modal="true"
              aria-label={
                panel === "search" ? "Quick navigation" : "Navigation menu"
              }
              onKeyDown={panelKey}
              onClick={(e) => e.stopPropagation()}
              initial={reduced ? false : { y: 20, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-lg rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 text-[var(--text-primary)] shadow-2xl"
            >
              <div className="mb-5 flex items-center gap-3 border-b border-[var(--border-color)] pb-4">
                {panel === "search" ? (
                  <>
                    <Search
                      size={20}
                      className="text-[var(--accent-secondary)]"
                    />
                    <input
                      ref={search}
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setIndex(0);
                      }}
                      placeholder="Jump to a section..."
                      aria-label="Search sections"
                      className="min-w-0 flex-1 bg-transparent text-[var(--text-primary)] outline-none"
                    />
                  </>
                ) : (
                  <span className="flex-1 text-xl font-bold">
                    Explore the portfolio
                  </span>
                )}
                <button
                  type="button"
                  aria-label="Close navigation"
                  onClick={() => setPanel(null)}
                  className="rounded-lg bg-[var(--glass-bg)] p-2"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="space-y-2">
                {(panel === "search" ? results : sections).map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      onClick={(e) => navigate(e, s.id)}
                      onMouseEnter={() => setIndex(i)}
                      className={`flex items-center gap-4 rounded-xl border p-4 ${panel === "search" && index === i ? "border-violet-400/30 bg-violet-400/10" : "border-[var(--border-color)] bg-[var(--glass-bg)] hover:bg-[var(--bg-secondary)]"}`}
                    >
                      <Icon
                        size={20}
                        className="text-[var(--accent-secondary)]"
                      />
                      <span className="flex-1">{s.label}</span>
                      <ArrowUpRight
                        size={16}
                        className="text-[var(--text-muted)]"
                      />
                    </a>
                  );
                })}
                {panel === "search" && !results.length && (
                  <p className="p-4 text-sm text-[var(--text-secondary)]">
                    No matching sections.
                  </p>
                )}
              </div>
              <p className="mt-5 text-xs text-[var(--text-muted)]">
                {panel === "search"
                  ? "↑ ↓ Navigate · Enter Select · Esc Close"
                  : "Select a section to continue"}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {transition && (
          <motion.div
            key="curtain"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.38, ease }}
            className="fixed inset-0 z-[140] flex flex-col items-center justify-center bg-[var(--accent-secondary)] text-[var(--on-accent)]"
            role="status"
          >
            <span className="mb-4 font-mono text-xs uppercase tracking-[.3em]">
              Next chapter
            </span>
            <span className="text-5xl font-black sm:text-8xl">
              {transition.label}.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
