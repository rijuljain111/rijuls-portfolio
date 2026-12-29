"use client";

import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Copy,
  Cpu,
  Dna,
  Globe2,
  GraduationCap,
  GitBranch,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  MessageSquareCode,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  X,
} from "lucide-react";
import TechfestCanvas from "@/components/TechfestCanvas";
import ScrambleText from "@/components/ScrambleText";
import TiltSpotlightCard from "@/components/TiltSpotlightCard";
import {
  ACHIEVEMENTS,
  FLAGSHIP_PROJECTS,
  RIJUL_PROFILE,
  TIMELINE_NODES,
  type FlagshipProject,
} from "@/data/profile";

const DOMAINS = [
  "All",
  "Bioinformatics",
  "HealthTech",
  "EdTech & AI",
  "Spatial & Desktop",
  "FinTech & PWA",
  "Creative Web",
] as const;
type DomainFilter = (typeof DOMAINS)[number];

const CONCIERGE_PROMPTS = [
  "What is Rijul studying right now?",
  `Tell me about his ${FLAGSHIP_PROJECTS.length} flagship projects.`,
  "What are his Master's & PhD goals?",
  "What sports and achievements does he have?",
];

export default function TechfestPortfolio() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const [scrollPct, setScrollPct] = useState<number>(0);
  const [domainFilter, setDomainFilter] = useState<DomainFilter>("All");
  const [selectedProject, setSelectedProject] =
    useState<FlagshipProject | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // AI Concierge state
  const [conciergeInput, setConciergeInput] = useState<string>("");
  const [conciergeAnswer, setConciergeAnswer] = useState<string>(
    `Welcome to Rijul's Portfolio. Ask anything about Rijul Jain's CS × Bioscience journey at Uka Tarsadia University, his ${FLAGSHIP_PROJECTS.length} flagship systems, sports achievements, or international PhD roadmap.`
  );
  const [conciergeEngine, setConciergeEngine] = useState<string>(
    "Portfolio Telemetry Ready"
  );
  const [askingConcierge, setAskingConcierge] = useState<boolean>(false);

  // Smooth inertial scrolling via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Track percentage readout for HUD
  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setScrollPct(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  async function copyValue(label: string, val: string) {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(label);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  }

  async function askConcierge(customQuestion?: string) {
    const q = (customQuestion ?? conciergeInput).trim();
    if (!q || askingConcierge) return;
    if (!customQuestion) setConciergeInput("");

    setAskingConcierge(true);
    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = (await res.json()) as {
        answer?: string;
        poweredBy?: string;
        error?: string;
      };
      setConciergeAnswer(
        data.answer || data.error || "Unable to fetch telemetry response."
      );
      if (data.poweredBy) setConciergeEngine(data.poweredBy);
    } catch {
      setConciergeAnswer("Network error reaching concierge telemetry.");
    } finally {
      setAskingConcierge(false);
    }
  }

  const visibleProjects =
    domainFilter === "All"
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.domain === domainFilter);

  return (
    <div className="relative min-h-screen text-slate-100">
      {/* Interactive 3D Three.js Background */}
      <TechfestCanvas />

      {/* Subtle Blueprint Grid + Scanlines Overlay */}
      <div
        aria-hidden="true"
        className="cyber-grid-bg hud-scanlines pointer-events-none fixed inset-0 z-[1]"
      />

      {/* Top Cyber HUD Navbar */}
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-slate-800/80 bg-[#040711]/75 backdrop-blur-xl">
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-400"
        />
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#identity"
            className="flex items-center gap-2.5 font-mono text-xs font-bold tracking-widest text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/50 bg-cyan-500/15 text-cyan-300">
              <Dna className="h-4 w-4" />
            </span>
            <span>
              Rijul&apos;s <span className="text-cyan-400">Portfolio</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-wider text-slate-400 md:flex">
            {[
              { href: "#identity", label: "01. Identity" },
              { href: "#trajectory", label: "02. Trajectory" },
              { href: "#achievements", label: "03. Arena" },
              { href: "#pavilions", label: `04. ${FLAGSHIP_PROJECTS.length} Projects` },
              { href: "#concierge", label: "05. AI Guide" },
              { href: "#comms", label: "06. Comms" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span className="hidden rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-emerald-300 sm:inline-block">
              DEPTH: {String(scrollPct).padStart(3, "0")}%
            </span>
            <a
              href="#comms"
              className="rounded-lg border border-cyan-400/50 bg-cyan-500/15 px-3 py-1.5 font-semibold text-cyan-200 transition hover:bg-cyan-500 hover:text-slate-950"
            >
              Connect
            </a>
          </div>
        </div>
      </header>

      {/* Main Scroll Content */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* SECTION 1: HERO STAGE */}
        <section
          id="identity"
          className="flex min-h-screen flex-col justify-center pb-16 pt-28"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-cyan-300 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>UTU Bardoli &bull; Year 1 &bull; Semester 2 Active</span>
            </div>

            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-8xl">
              RIJUL{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-violet-400 bg-clip-text text-transparent">
                JAIN
              </span>
            </h1>

            <div className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300 sm:text-sm">
              <ScrambleText text="COMPUTER SCIENCE × BIOSCIENCE // FULL-STACK AI // MULTI-SPORT ATHLETE" />
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              First-year undergraduate at{" "}
              <strong className="text-white">
                Uka Tarsadia University, Bardoli
              </strong>{" "}
              (Semester 1 completed, currently in{" "}
              <strong className="text-emerald-300">Semester 2</strong>). Building
              high-impact computational biology, HealthTech, and 3D AI systems
              on a mission toward a{" "}
              <strong className="text-cyan-300">
                Master&apos;s in CS &amp; Bioscience
              </strong>{" "}
              and an{" "}
              <strong className="text-violet-300">
                international PhD outside India
              </strong>
              .
            </p>

            {/* Quick Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#pavilions"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                <Cpu className="h-4 w-4" />
                Explore All {FLAGSHIP_PROJECTS.length} Flagship Systems
              </a>
              <a
                href="#concierge"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-cyan-400"
              >
                <Terminal className="h-4 w-4 text-cyan-400" />
                Ask AI Guide
              </a>
              <a
                href={RIJUL_PROFILE.githubProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-emerald-400 hover:text-white"
              >
                <GitBranch className="h-4 w-4 text-emerald-400" />
                GitHub ({RIJUL_PROFILE.publicReposCount} Public Repos)
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Live HUD Telemetry Strip */}
            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Flagship Systems", value: `${FLAGSHIP_PROJECTS.length}`, accent: "text-cyan-300" },
                { label: "Public GitHub", value: `${RIJUL_PROFILE.publicReposCount}`, accent: "text-emerald-300" },
                { label: "Sports Played", value: "ALL", accent: "text-amber-300" },
                { label: "Horizon", value: "PhD ABROAD", accent: "text-violet-300" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-800/90 bg-slate-950/70 p-3.5 backdrop-blur"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </div>
                  <div className={`mt-1 font-mono text-lg font-bold ${stat.accent}`}>
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="mt-14 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
            <ArrowDown className="h-4 w-4 animate-bounce text-cyan-400" />
            <span>Scroll to warp through 3D trajectory</span>
          </div>
        </section>

        {/* SECTION 2: ACADEMIC & GLOBAL PHD TRAJECTORY */}
        <section id="trajectory" className="py-24">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              SECTOR 02 // MISSION ROADMAP
            </div>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              From UTU Bardoli to Global PhD Research
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Mapping an interdisciplinary path uniting Computer Science, AI
              engineering, and Bioscience across four strategic stages.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TIMELINE_NODES.map((node, i) => (
              <motion.div
                key={node.phase}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <TiltSpotlightCard
                  spotlightColor={
                    node.status === "active"
                      ? "rgba(16, 185, 129, 0.22)"
                      : "rgba(56, 189, 248, 0.16)"
                  }
                  className={`h-full p-5 ${
                    node.status === "active"
                      ? "border-emerald-500/50"
                      : "border-slate-800/90"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold tracking-wider ${
                        node.status === "completed"
                          ? "text-cyan-400"
                          : node.status === "active"
                          ? "text-emerald-400"
                          : "text-violet-300"
                      }`}
                    >
                      {node.phase}
                    </span>
                    {node.status === "active" ? (
                      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
                    ) : node.status === "future" ? (
                      <Globe2 className="h-4 w-4 text-violet-400" />
                    ) : (
                      <GraduationCap className="h-4 w-4 text-cyan-400" />
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white">{node.title}</h3>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                    {node.place}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {node.detail}
                  </p>
                </TiltSpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 3: ACHIEVEMENTS & ATHLETE ARENA */}
        <section id="achievements" className="py-24">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              SECTOR 03 // ACHIEVEMENTS &amp; ATHLETICS
            </div>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Every Sport on the Field. Full-Stack Systems in Code.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ACHIEVEMENTS.map((ach, idx) => (
              <motion.div
                key={ach.code}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <TiltSpotlightCard
                  spotlightColor={
                    idx === 0
                      ? "rgba(245, 158, 11, 0.18)"
                      : "rgba(56, 189, 248, 0.18)"
                  }
                  className="h-full p-6"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold tracking-wider text-slate-400">
                      {ach.code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-0.5 text-[11px] font-bold text-amber-300">
                      {idx === 0 ? (
                        <Trophy className="h-3 w-3" />
                      ) : idx === 3 ? (
                        <ShieldCheck className="h-3 w-3" />
                      ) : (
                        <Award className="h-3 w-3" />
                      )}
                      {ach.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white">{ach.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {ach.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ach.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltSpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 4: THE FLAGSHIP PROJECTS */}
        <section id="pavilions" className="py-24">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                SECTOR 04 // RIJUL&apos;S PORTFOLIO SHOWCASE
              </div>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                {FLAGSHIP_PROJECTS.length} Flagship AI, Spatial &amp; Bioscience Systems
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400">
                Click any pavilion card to inspect its live scientific APIs,
                architecture, and live deployment link.
              </p>
            </div>

            {/* Animated Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-950/90 p-1.5">
              {DOMAINS.map((d) => {
                const active = domainFilter === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDomainFilter(d)}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      active ? "text-slate-950" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="domainPill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-400 to-emerald-400"
                      />
                    )}
                    <span className="relative z-10">{d}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((proj) => (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.3 }}
                >
                  <TiltSpotlightCard
                    onClick={() => setSelectedProject(proj)}
                    spotlightColor={
                      proj.domain === "Bioinformatics"
                        ? "rgba(16, 185, 129, 0.22)"
                        : proj.domain === "HealthTech"
                        ? "rgba(56, 189, 248, 0.22)"
                        : proj.domain === "Spatial & Desktop"
                        ? "rgba(245, 158, 11, 0.22)"
                        : proj.domain === "FinTech & PWA"
                        ? "rgba(52, 211, 153, 0.22)"
                        : proj.domain === "Creative Web"
                        ? "rgba(244, 114, 182, 0.22)"
                        : "rgba(167, 139, 250, 0.22)"
                    }
                    className="flex h-full flex-col justify-between p-5"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold tracking-wider text-cyan-400">
                          {proj.code}
                        </span>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide ${
                            proj.access === "public-byok"
                              ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                              : proj.access === "private"
                              ? "border-slate-700 bg-slate-900 text-slate-400"
                              : "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                          }`}
                        >
                          {proj.access === "public-byok" ? (
                            <>
                              <KeyRound className="h-2.5 w-2.5" />
                              BYOK
                            </>
                          ) : proj.access === "private" ? (
                            <>
                              <Lock className="h-2.5 w-2.5" />
                              Private
                            </>
                          ) : (
                            "Public"
                          )}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white">
                        {proj.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-emerald-300">
                        {proj.tagline}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                        {proj.description}
                      </p>
                    </div>

                    <div className="mt-4 space-y-3 border-t border-slate-800/80 pt-3">
                      <div className="flex flex-wrap gap-1">
                        {proj.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {proj.liveUrl ? (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
                          >
                            Live App
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-violet-500/35 bg-violet-500/10 px-2.5 py-1.5 text-xs font-semibold text-violet-200">
                            <Lock className="h-3 w-3" />
                            Local Beta
                          </span>
                        )}
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900/80 px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-emerald-400 hover:text-white"
                          >
                            <GitBranch className="h-3 w-3" />
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltSpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* SECTION 5: AI PORTFOLIO GUIDE */}
        <section id="concierge" className="py-24">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-cyan-500/30 bg-slate-950/80 p-6 backdrop-blur-xl sm:p-8"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                  SECTOR 05 // INTERACTIVE TELEMETRY
                </div>
                <h2 className="mt-1 flex items-center gap-2 text-2xl font-bold text-white sm:text-3xl">
                  <MessageSquareCode className="h-6 w-6 text-cyan-400" />
                  Ask Rijul&apos;s Portfolio AI Guide
                </h2>
              </div>
              <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                {conciergeEngine}
              </span>
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
              {CONCIERGE_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void askConcierge(q)}
                  className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400 hover:text-white"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="mb-4 rounded-2xl border border-slate-800 bg-[#040711]/90 p-5 text-sm leading-relaxed text-slate-200">
              {askingConcierge ? (
                <span className="inline-flex items-center gap-2 text-cyan-300">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Querying Rijul&apos;s portfolio telemetry...
                </span>
              ) : (
                conciergeAnswer
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void askConcierge();
              }}
              className="flex flex-col gap-2 sm:flex-row"
            >
              <input
                type="text"
                value={conciergeInput}
                onChange={(e) => setConciergeInput(e.target.value)}
                maxLength={600}
                placeholder="Ask about UTU Bardoli, CS & Bioscience projects, sports, or future PhD plans..."
                className="flex-1 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={askingConcierge || !conciergeInput.trim()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                Transmit
              </button>
            </form>
          </motion.div>
        </section>

        {/* SECTION 6: CONTACT & COMMS DECK */}
        <section id="comms" className="pb-28 pt-12">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-950/90 to-cyan-950/40 p-7 backdrop-blur-xl sm:p-10"
          >
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              SECTOR 06 // DIRECT COMMS DECK
            </div>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Connect With Rijul Jain
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Open to hackathons, computational biology collaborations, research
              mentorship, and full-stack AI engineering teams.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {/* Phone */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/80 p-5">
                <div>
                  <span className="flex items-center gap-2 font-mono text-xs uppercase text-cyan-400">
                    <Phone className="h-4 w-4" />
                    Phone / WhatsApp
                  </span>
                  <a
                    href={RIJUL_PROFILE.phoneHref}
                    className="mt-2 block text-lg font-bold text-white hover:text-cyan-300"
                  >
                    {RIJUL_PROFILE.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => void copyValue("phone", "7859975454")}
                  className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-cyan-400 hover:text-white"
                >
                  {copiedKey === "phone" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedKey === "phone" ? "Copied Number" : "Copy Number"}
                </button>
              </div>

              {/* Email */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/80 p-5">
                <div>
                  <span className="flex items-center gap-2 font-mono text-xs uppercase text-emerald-400">
                    <Mail className="h-4 w-4" />
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${RIJUL_PROFILE.email}`}
                    className="mt-2 block break-all text-lg font-bold text-white hover:text-emerald-300"
                  >
                    {RIJUL_PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => void copyValue("email", RIJUL_PROFILE.email)}
                  className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-emerald-400 hover:text-white"
                >
                  {copiedKey === "email" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedKey === "email" ? "Copied Email" : "Copy Email"}
                </button>
              </div>

              {/* Live App Suite */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/80 p-5">
                <div>
                  <span className="flex items-center gap-2 font-mono text-xs uppercase text-violet-400">
                    <Code2 className="h-4 w-4" />
                    Live App Suite
                  </span>
                  <div className="mt-2 text-lg font-bold text-white">
                    {FLAGSHIP_PROJECTS.length} Flagship Systems
                  </div>
                </div>
                <a
                  href="#pavilions"
                  className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg border border-violet-500/40 bg-violet-500/15 px-3 py-1.5 text-xs font-semibold text-violet-200 hover:bg-violet-500/30"
                >
                  Open Live Apps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* GitHub Profile */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/80 p-5">
                <div>
                  <span className="flex items-center gap-2 font-mono text-xs uppercase text-amber-400">
                    <GitBranch className="h-4 w-4" />
                    GitHub Profile
                  </span>
                  <div className="mt-2 text-lg font-bold text-white">
                    {RIJUL_PROFILE.publicReposCount} Public Repos
                  </div>
                </div>
                <a
                  href={RIJUL_PROFILE.githubProfileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg border border-amber-500/40 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/30"
                >
                  @{RIJUL_PROFILE.handle}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-800/80 pt-5 text-center font-mono text-[11px] text-slate-500">
              RIJUL JAIN &bull; UKA TARSADIA UNIVERSITY, BARDOLI &bull;
              COMPUTER SCIENCE &times; BIOSCIENCE
            </div>
          </motion.div>
        </section>
      </main>

      {/* Project Pavilion Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-cyan-500/40 bg-slate-950 p-6 shadow-2xl"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-bold text-cyan-400">
                    {selectedProject.code}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-white">
                    {selectedProject.name}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-300">
                    {selectedProject.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-sm leading-relaxed text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
                <strong className="mr-1 text-emerald-300">
                  <Sparkles className="mr-1 inline h-3.5 w-3.5" />
                  Key Highlight:
                </strong>
                {selectedProject.highlight}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs">
                <span className="font-mono text-slate-400">
                  {selectedProject.access === "public-byok"
                    ? "Public repo • Bring your own Gemini key"
                    : selectedProject.access === "private"
                    ? "Private repository / local app"
                    : "Public repo • Zero API key needed"}
                </span>
                <div className="flex items-center gap-3">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-slate-300 hover:text-white"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      GitHub Repo
                    </a>
                  )}
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-cyan-300 hover:text-cyan-200"
                    >
                      Open Live Website
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-semibold text-violet-300">
                      <Lock className="h-3.5 w-3.5" />
                      Local Beta (Not Yet Deployed)
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
