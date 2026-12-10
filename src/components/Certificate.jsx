import PropTypes from "prop-types";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
import {
  Award,
  GraduationCap,
  CalendarDays,
  ArrowUpRight,
  X,
  Download,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Image as ImageIcon,
} from "lucide-react";
import Coderz from "../assets/Coderz.jpg";
import imp from "../assets/imp.png";
import Meraki from "../assets/Meraki.jpg";
import Js from "../assets/Js.jpg";
import Html from "../assets/Html.jpg";
import Css from "../assets/Css.jpg";

import Flutter from "../assets/Flutter.jpg";
import Angular from "../assets/Angular.jpg";

const certificates = [
  {
    id: "meraki",
    name: "Full-Stack Web Development Bootcamp",
    organization: "Meraki Academy",
    duration: "7/2024 - 12/2024",
    category: "Full Stack",
    description:
      "22-week immersive full-stack development bootcamp with over 400 hours of coding, problem-solving, and project development.",
    image: Meraki,
    featured: true,
  },
  {
    id: "flutter",
    name: "Flutter Development Course",
    organization: "",
    duration: "",
    category: "Mobile",
    description:
      "Flutter development course focused on mobile application development.",
    image: Flutter,
  },
  {
    id: "angular",
    name: "Angular Development Training",
    organization: "",
    duration: "",
    category: "Frontend",
    description: "Training in Angular frontend application development.",
    image: Angular,
  },
  {
    id: "js",
    name: "JavaScript Certificate",
    organization: "Orange Coursat, Co-funded by the EU",
    duration: "12/2024",
    category: "Frontend",
    description: "Completed the JavaScript course.",
    image: Js,
  },
  {
    id: "html",
    name: "HTML Certificate",
    organization: "Orange Coursat, Co-funded by the EU",
    duration: "12/2024",
    category: "Frontend",
    description: "Completed the HTML course.",
    image: Html,
  },
  {
    id: "css",
    name: "CSS Certificate",
    organization: "Orange Coursat, Co-funded by the EU",
    duration: "12/2024",
    category: "Frontend",
    description: "Completed the CSS course.",
    image: Css,
  },
  {
    id: "coderz",
    name: "ASP.NET MVC CORE 3",
    organization: "Coderz for Software and Testing",
    duration: "10/2023 - 1/2024",
    category: "ASP.NET",
    description:
      "Advanced ASP.NET MVC Core 3 training program to build scalable and secure web applications.",
    image: Coderz,
  },
  {
    id: "imperial",
    name: "ASP.NET Training",
    organization: "IMPERIAL Technology and Software",
    duration: "7/2019 - 8/2021 (On-Site) & 8/2021 - 7/2022 (Remote)",
    category: "ASP.NET",
    description:
      "Comprehensive ASP.NET training covering web development concepts and real-world projects.",
    image: imp,
  },
];
const categories = ["All", "Full Stack", "Frontend", "Mobile", "ASP.NET"];
const ease = [0.22, 1, 0.36, 1];

function CertificateCard({ certificate: c, onOpen, featured }) {
  const reduced = useReducedMotion();
  return (
    <motion.article
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.35, ease }}
      className={`group overflow-hidden rounded-[26px] border border-[color:var(--border-color)] bg-[var(--bg-card)] p-4 hover:border-violet-400/40 ${featured ? "md:col-span-2" : ""}`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${c.name}`}
        className={`grid w-full gap-6 text-left ${featured ? "lg:grid-cols-2 lg:items-center" : ""}`}
      >
        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-card)] p-5">
          <div className="pointer-events-none absolute inset-0 grid-background opacity-30" />
          {c.image ? (
            <motion.img
              whileHover={reduced ? {} : { scale: 1.045 }}
              src={c.image}
              alt={`${c.name} credential`}
              loading="lazy"
              className="relative h-full w-full object-contain drop-shadow-2xl"
            />
          ) : (
            <div className="relative flex flex-col items-center gap-3 text-[color:var(--accent-secondary)]">
              <Award size={48} />
              <span className="text-xs text-[color:var(--text-secondary)]">
                Certificate image not added
              </span>
            </div>
          )}
          <span className="absolute right-3 top-3 rounded-full border border-[color:var(--border-color)] bg-[var(--glass-strong)] p-3 text-[color:var(--accent-secondary)]">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <div className="p-3">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-violet-400/10 px-3 py-1 text-xs text-[color:var(--accent-secondary)]">
              {c.category}
            </span>
            {featured && (
              <span className="text-xs text-[color:var(--text-secondary)]">Featured training</span>
            )}
          </div>
          <h3
            className={`font-bold tracking-tight ${featured ? "text-3xl" : "text-xl"}`}
          >
            {c.name}
          </h3>
          {c.organization && (
            <p className="mt-2 text-sm text-[color:var(--accent-secondary)]">{c.organization}</p>
          )}
          <p className="mt-3 text-sm leading-relaxed text-[color:var(--text-secondary)]">
            {c.description}
          </p>
          {c.duration && (
            <p className="mt-4 flex items-start gap-2 text-xs text-[color:var(--text-secondary)]">
              <CalendarDays size={15} className="shrink-0" />
              {c.duration}
            </p>
          )}
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--accent-secondary)]">
            View credential <ArrowUpRight size={16} />
          </span>
        </div>
      </button>
    </motion.article>
  );
}

function CertificateModal({
  certificate: c,
  onClose,
  onNext,
  onPrevious,
  index,
  count,
}) {
  const reduced = useReducedMotion();
  const dialog = useRef(null);
  const close = useRef(null);
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    setZoom(false);
  }, [c.id]);
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);
  const handleKey = (event) => {
    if (event.key === "Escape") onClose();
    if (event.key === "ArrowRight") {
      event.preventDefault();
      onNext();
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onPrevious();
    }
    if (event.key === "Tab") {
      const items = dialog.current?.querySelectorAll(
        "button:not([disabled]), a[href]",
      );
      if (!items?.length) return;
      const first = items[0],
        last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 p-3 backdrop-blur-xl sm:p-6"
    >
      <motion.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="credential-title"
        onKeyDown={handleKey}
        onClick={(e) => e.stopPropagation()}
        initial={reduced ? false : { y: 30, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        className="max-h-[90dvh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-[26px] border border-[color:var(--border-color)] bg-[var(--bg-secondary)] text-[color:var(--text-primary)] shadow-2xl"
      >
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[color:var(--border-color)] bg-[var(--glass-strong)] p-4 backdrop-blur-xl sm:px-8">
          <span className="flex items-center gap-2 font-mono text-xs text-[color:var(--accent-secondary)]">
            <Award size={20} /> CREDENTIAL {index + 1} / {count}
          </span>
          <button
            ref={close}
            type="button"
            onClick={onClose}
            aria-label="Close certificate"
            className="rounded-full border border-[color:var(--border-color)] p-3 hover:bg-[var(--glass-bg)]"
          >
            <X size={20} />
          </button>
        </header>
        <div className="p-5 sm:p-8">
          <h2 id="credential-title" className="text-2xl font-black sm:text-4xl">
            {c.name}
          </h2>
          {c.organization && (
            <p className="mt-3 text-[color:var(--accent-secondary)]">{c.organization}</p>
          )}
          {c.duration && (
            <p className="mt-2 text-sm text-[color:var(--text-secondary)]">{c.duration}</p>
          )}
          <p className="my-5 text-sm leading-relaxed text-[color:var(--text-secondary)]">
            {c.description}
          </p>
          {c.image ? (
            <>
              <div className="mb-3 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((v) => !v)}
                  aria-pressed={zoom}
                  className="inline-flex items-center gap-2 rounded-xl border border-[color:var(--border-color)] px-4 py-2 text-sm"
                >
                  {zoom ? <ZoomOut size={17} /> : <ZoomIn size={17} />}
                  {zoom ? "Zoom out" : "Zoom in"}
                </button>
                <a
                  href={c.image}
                  download
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-secondary)] px-4 py-2 text-sm font-semibold text-[color:var(--on-accent)]"
                >
                  <Download size={17} /> Download
                </a>
              </div>
              <div className="overflow-auto rounded-2xl bg-[var(--bg-primary)] p-3">
                <img
                  src={c.image}
                  alt={`${c.name} certificate`}
                  className={
                    zoom
                      ? "w-[180%] max-w-none"
                      : "mx-auto max-h-[55vh] w-full object-contain"
                  }
                />
              </div>
            </>
          ) : (
            <div className="flex min-h-[180px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[color:var(--border-color)] text-[color:var(--text-secondary)]">
              <ImageIcon size={36} />
              <p>Certificate image not added yet.</p>
            </div>
          )}
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[color:var(--border-color)] pt-5">
            <button
              type="button"
              onClick={onPrevious}
              disabled={count < 2}
              className="flex items-center gap-2 rounded-xl border border-[color:var(--border-color)] p-3 text-sm disabled:opacity-40"
            >
              <ChevronLeft size={18} /> Previous
            </button>
            <span
              aria-live="polite"
              className="font-mono text-xs text-[color:var(--text-secondary)]"
            >
              {index + 1} / {count}
            </span>
            <button
              type="button"
              onClick={onNext}
              disabled={count < 2}
              className="flex items-center gap-2 rounded-xl border border-[color:var(--border-color)] p-3 text-sm disabled:opacity-40"
            >
              Next <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const certificatePropType = PropTypes.shape({
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  organization: PropTypes.string,
  duration: PropTypes.string,
  category: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string,
  featured: PropTypes.bool,
});

CertificateCard.propTypes = {
  certificate: certificatePropType.isRequired,
  onOpen: PropTypes.func.isRequired,
  featured: PropTypes.bool,
};

CertificateModal.propTypes = {
  certificate: certificatePropType.isRequired,
  onClose: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  onPrevious: PropTypes.func.isRequired,
  index: PropTypes.number.isRequired,
  count: PropTypes.number.isRequired,
};

export default function Certificates() {
  const reduced = useReducedMotion();
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const filtered = certificates.filter(
    (c) => category === "All" || c.category === category,
  );
  const index = filtered.findIndex((c) => c.id === selected);
  const navigate = (direction) =>
    setSelected(
      filtered[(index + direction + filtered.length) % filtered.length].id,
    );
  return (
    <section
      id="certificates"
      className="relative overflow-hidden bg-[var(--bg-primary)] px-6 py-24 text-[color:var(--text-primary)] md:px-12 md:py-32"
    >
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-violet-500/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : 0.7, ease }}
        >
          <p className="mb-6 font-mono text-xs uppercase tracking-widest text-[color:var(--accent-primary)]">
            05 / Credentials — Continuous learning
          </p>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Learning never <span className="gradient-text block">stops.</span>
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[color:var(--text-secondary)]">
              A collection of professional training and certificates that
              reflect my commitment to continuous growth in web and mobile
              development.
            </p>
          </div>
        </motion.div>
        <div className="my-10 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[color:var(--border-color)] bg-[var(--bg-card)] p-5">
            <Award className="mb-3 text-[color:var(--accent-secondary)]" />
            <p className="text-3xl font-bold">{certificates.length}</p>
            <p className="mt-1 text-xs text-[color:var(--text-secondary)]">
              Credentials & training
            </p>
          </div>
          <div className="rounded-2xl border border-[color:var(--border-color)] bg-[var(--bg-card)] p-5">
            <GraduationCap className="mb-3 text-[color:var(--accent-secondary)]" />
            <p className="text-3xl font-bold">{categories.length - 1}</p>
            <p className="mt-1 text-xs text-[color:var(--text-secondary)]">Learning domains</p>
          </div>
        </div>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter certificates"
            className="flex flex-wrap gap-2"
          >
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-5 py-3 text-xs font-medium transition-colors ${category === item ? "border-[color:var(--accent-secondary)] bg-[var(--accent-secondary)] text-[color:var(--on-accent)]" : "border-[color:var(--border-color)] text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)]"}`}
              >
                {item}
              </button>
            ))}
          </div>
          <span aria-live="polite" className="font-mono text-xs text-[color:var(--text-secondary)]">
            {filtered.length} CREDENTIALS
          </span>
        </div>
        <motion.div layout={!reduced} className="grid gap-5 md:grid-cols-2">
          <AnimatePresence>
            {filtered.map((c) => (
              <CertificateCard
                key={c.id}
                certificate={c}
                featured={Boolean(c.featured && category === "All")}
                onOpen={() => setSelected(c.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
        <div className="mt-8 flex items-center gap-4 rounded-2xl border border-violet-400/15 bg-violet-400/5 p-6">
          <GraduationCap className="shrink-0 text-[color:var(--accent-secondary)]" size={30} />
          <div>
            <h3 className="font-semibold">Always learning. Always growing.</h3>
            <p className="mt-1 text-sm text-[color:var(--text-secondary)]">
              Every new skill is another opportunity to build something
              meaningful.
            </p>
          </div>
        </div>
      </div>
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {index >= 0 && (
              <CertificateModal
                key="credential-dialog"
                certificate={filtered[index]}
                index={index}
                count={filtered.length}
                onClose={() => setSelected(null)}
                onNext={() => navigate(1)}
                onPrevious={() => navigate(-1)}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
