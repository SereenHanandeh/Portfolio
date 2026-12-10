import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Code2,
  Sparkles,
  User,
  Mail,
} from "lucide-react";

import { FaGithub as Github } from "react-icons/fa";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#090b13] px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-violet-400 focus:ring-2 focus:ring-violet-400/15 disabled:opacity-60";
const MAX_MESSAGE = 2000;

const Contact = () => {
  const form = useRef(null);
  const sending = useRef(false);
  const reduceMotion = useReducedMotion();
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const isLoading = status === "sending";

  const sendEmail = async (event) => {
    event.preventDefault();
    if (sending.current || !form.current) return;
    if (!message.trim() || !form.current.elements.user_name.value.trim()) {
      setStatus("invalid");
      return;
    }
    sending.current = true;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        "service_yvpbycc",
        "template_1a4fxrt",
        form.current,
        "v7TtNqC5rTLo8UkY3",
      );
      form.current?.reset();
      setMessage("");
      setStatus("success");
    } catch (error) {
      console.error("EmailJS Error:", error);
      console.error("Status:", error?.status);
      console.error("Details:", error?.text);

      setStatus("error");
    } finally {
      sending.current = false;
    }
  };

  const clearStatus = () => {
    if (!sending.current) setStatus("idle");
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#090b13] px-6 py-24 text-white md:px-12 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-background opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-violet-500/10 blur-[140px]"
      />
      <div className="relative mx-auto max-w-7xl">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.65 }}
        >
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs text-violet-400">
              06 / CONTACT
            </span>
            <span className="h-px w-12 bg-violet-400/40" />
            <span className="text-[10px] uppercase tracking-widest text-slate-500">
              Let's connect
            </span>
          </div>
          <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Have an idea?
            <span className="gradient-text block">Let's make it happen.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Great things start with a conversation. Tell me what you have in
            mind.
          </p>
        </motion.header>
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#12131e] p-7 sm:p-9">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-violet-400/10 blur-[60px]"
              />
              <MessageSquare size={36} className="mb-7 text-violet-300" />
              <h3 className="text-2xl font-bold">Let's work together.</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Whether you have a project idea, a career opportunity, or simply
                want to connect, I'd love to hear from you.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  [Code2, "Web & mobile development"],
                  [Sparkles, "Creative collaborations"],
                  [MessageSquare, "Professional opportunities"],
                ].map(([Icon, label]) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <Icon size={18} className="shrink-0 text-violet-300" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
            <a
              href="https://github.com/SereenHanandeh"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#12131e] p-5 transition-colors hover:border-violet-400/40"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                <Github size={24} />
              </span>
              <span className="flex-1">
                <span className="block font-semibold">GitHub</span>
                <span className="mt-1 block text-xs text-slate-400">
                  Explore my repositories
                </span>
              </span>
              <ArrowUpRight
                size={20}
                className="text-violet-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </motion.div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[26px] border border-white/10 bg-[#12131e] p-5 sm:p-9"
          >
            <h3 className="text-2xl font-bold">Send a message</h3>
            <p className="mb-7 mt-2 text-sm text-slate-400">
              Tell me a little about yourself and your idea.
            </p>
            <form
              ref={form}
              onSubmit={sendEmail}
              onChange={clearStatus}
              aria-busy={isLoading}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
                >
                  <User size={15} /> Your name
                </label>
                <input
                  id="contact-name"
                  name="user_name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                  maxLength={120}
                  readOnly={isLoading}
                  className={fieldClass}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
                >
                  <Mail size={15} /> Email address
                </label>
                <input
                  id="contact-email"
                  name="user_email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  maxLength={254}
                  readOnly={isLoading}
                  className={fieldClass}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  maxLength={MAX_MESSAGE}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  readOnly={isLoading}
                  placeholder="Tell me about your idea..."
                  className={`${fieldClass} resize-y`}
                  aria-describedby="contact-count"
                />
                <p
                  id="contact-count"
                  className="mt-1 text-right font-mono text-xs text-slate-500"
                >
                  {message.length} / {MAX_MESSAGE}
                </p>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-violet-300 px-5 py-4 text-sm font-bold text-[#090b13] transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2
                      size={19}
                      className={reduceMotion ? "" : "animate-spin"}
                    />{" "}
                    Sending...
                  </>
                ) : (
                  <>
                    Send message{" "}
                    <Send
                      size={18}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </>
                )}
              </button>
              <div aria-live="polite" aria-atomic="true">
                <AnimatePresence mode="wait">
                  {status === "success" && (
                    <motion.div
                      key="success"
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-300"
                    >
                      <CheckCircle2 size={20} className="shrink-0" />
                      <div>
                        <p className="font-semibold">
                          Message sent successfully!
                        </p>
                        <p className="mt-1">Thank you for reaching out.</p>
                      </div>
                    </motion.div>
                  )}
                  {(status === "error" || status === "invalid") && (
                    <motion.div
                      key={status}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-start gap-3 rounded-xl border border-rose-400/20 bg-rose-400/10 p-4 text-sm text-rose-300"
                    >
                      <AlertCircle size={20} className="shrink-0" />
                      {status === "invalid"
                        ? "Please enter your name and a message."
                        : "Failed to send your message. Please try again."}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs text-slate-500">
            Designed to connect. Built to create.
          </p>
          <span className="text-2xl font-black text-violet-300">S.</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
