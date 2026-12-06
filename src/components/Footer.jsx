import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Mail, Copy, Check, FileText, Clock, Heart } from "lucide-react";
import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
} from "react-icons/fa";

const email = "sereen.ihanandeh@gmail.com";
const links = [["Home", "home"], ["About", "about"], ["Projects", "projects"], ["Skills", "skills"], ["Certificates", "certificates"], ["Contact", "contact"]];
const socials = [
  { label: "GitHub", href: "https://github.com/SereenHanandeh", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sereenhanandeh", icon: Linkedin },
  { label: "Resume", href: "https://sereenresume.netlify.app/resume.pdf", icon: FileText },
];
const stack = ["React", "Vite", "Tailwind CSS", "Framer Motion", "EmailJS"];
const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Riyadh", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });

const Footer = () => {
  const reduced = useReducedMotion();
  const [time, setTime] = useState(() => clock.format(new Date()));
  const [copyStatus, setCopyStatus] = useState("");
  const timeout = useRef(null);
  useEffect(() => {
    const interval = setInterval(() => setTime(clock.format(new Date())), 1000);
    return () => { clearInterval(interval); clearTimeout(timeout.current); };
  }, []);
  const copyEmail = async () => {
    clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Email copied!");
    } catch {
      setCopyStatus("Unable to copy. Please select the email address.");
    }
    timeout.current = setTimeout(() => setCopyStatus(""), 3500);
  };
  const backToTop = () => {
    const home = document.getElementById("home");
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
    if (home) {
      if (!home.hasAttribute("tabindex")) home.setAttribute("tabindex", "-1");
      home.focus({ preventScroll: true });
    }
  };
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#090b13] px-6 pt-16 text-white md:px-12 md:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-500/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.6 }} className="flex flex-col gap-8 border-b border-white/10 pb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300">07 / The next chapter</p>
            <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">The next great thing<span className="gradient-text block">starts here.</span></h2>
            <p className="mt-4 text-sm text-slate-400">Have something in mind? Let's create it together.</p>
          </div>
          <a href="#contact" className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-violet-300 px-6 py-4 text-sm font-semibold text-[#090b13] transition-colors hover:bg-white">Let's talk <ArrowUpRight size={19} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></a>
        </motion.div>
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
          <div className="min-w-0">
            <a href="#home" className="inline-flex items-center gap-3" aria-label="Sereen — Home"><span className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-400/10 text-2xl font-black text-violet-300">S.</span><span className="font-bold">Sereen Hanandeh</span></a>
            <p className="mt-4 text-sm text-slate-400">Full Stack & Mobile Developer</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">Building thoughtful digital experiences, from the first idea to the final line of code.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ label, href, icon: Icon }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-300 transition-colors hover:border-violet-400/40 hover:text-violet-300"><Icon size={19} /></a>)}
              <a href={`mailto:${email}`} aria-label="Email" title="Email" className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-300 hover:text-violet-300"><Mail size={19} /></a>
            </div>
          </div>
          <nav aria-label="Footer navigation">
            <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-violet-300">Navigation</h3>
            <div className="grid gap-3">{links.map(([label, id]) => <a key={id} href={`#${id}`} className="group flex w-fit items-center gap-2 text-sm text-slate-400 hover:text-white">{label}<ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" /></a>)}</div>
          </nav>
          <div className="min-w-0">
            <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-violet-300">Get in touch</h3>
            <div className="flex flex-wrap items-center gap-2"><a href={`mailto:${email}`} className="break-all text-sm text-slate-300 hover:text-violet-300">{email}</a><button type="button" onClick={copyEmail} aria-label="Copy email address" className="rounded-lg border border-white/10 p-2 text-violet-300 hover:bg-white/10">{copyStatus === "Email copied!" ? <Check size={16} /> : <Copy size={16} />}</button></div>
            <p role="status" className="mt-2 min-h-[20px] text-xs text-slate-400">{copyStatus}</p>
            <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#12131e] p-4"><div className="flex items-center gap-2 text-xs text-slate-400"><Clock size={15} className="text-violet-300" /> Saudi Arabia · UTC+3</div><p className="mt-2 font-mono text-2xl tabular-nums text-white">{time}</p></div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-7"><span className="mr-2 font-mono text-[10px] uppercase tracking-widest text-slate-400">Crafted with</span>{stack.map(tech => <span key={tech} className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs text-slate-300">{tech}</span>)}</div>
        <div aria-hidden="true" className="select-none py-6 text-center text-[clamp(3rem,14vw,12rem)] font-black leading-none tracking-[-0.07em] text-violet-300/[0.08]">SEREEN.</div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-slate-400"><p>© {new Date().getFullYear()} Sereen Hanandeh. All rights reserved.</p><p className="flex items-center gap-2">Designed & built with <Heart size={13} className="text-violet-300" /></p><button type="button" onClick={backToTop} className="group flex items-center gap-2 rounded-full border border-white/10 px-4 py-3 text-violet-300 hover:border-violet-400/40">Back to top <ArrowUp size={16} className="transition-transform group-hover:-translate-y-1" /></button></div>
      </div>
    </footer>
  );
};
export default Footer;
