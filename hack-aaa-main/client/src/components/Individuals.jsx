import React from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  Award,
  Code2,
  TrendingUp,
  Star,
  Hash,
  Zap,
  Flame,
  Sparkles,
} from "lucide-react";

const individuals = [
  { rank: 1, name: "Logesh Raja S",   score: 29271, solved: 205 },
  { rank: 2, name: "Sabarish J",      score: 28073, solved: 211 },
  { rank: 3, name: "Yuvaraj",         score: 26219, solved: 219 },
  { rank: 4, name: "Aathibarathan M", score: 23300, solved: 197 },
  { rank: 5, name: "Selva Harish M",  score: 22951, solved: 179 },
];

const rankConfig = {
  1: {
    label: "Grand Champion",
    Icon: Trophy,
    iconColor: "text-blue-500",
    avatarBg: "#1d4ed8",
    bar: "#2563eb",
    glowFrom: "#0070f3",
    glowTo: "#004aad",
    gradientOverlay: "from-[#004aad] via-[#0ea5e9] to-white",
  },
  2: {
    label: "Runner-Up",
    Icon: Medal,
    iconColor: "text-cyan-500",
    avatarBg: "#0e7490",
    bar: "#0891b2",
    glowFrom: "#0891b2",
    glowTo: "#0e4d63",
    gradientOverlay: "from-[#0e4d63] via-[#22d3ee] to-white",
  },
  3: {
    label: "2nd Runner-Up",
    Icon: Award,
    iconColor: "text-teal-500",
    avatarBg: "#0f766e",
    bar: "#0d9488",
    glowFrom: "#0d9488",
    glowTo: "#134e4a",
    gradientOverlay: "from-[#134e4a] via-[#2dd4bf] to-white",
  },
  4: {
    label: "Star Performer",
    Icon: Sparkles,
    iconColor: "text-sky-500",
    avatarBg: "#0369a1",
    bar: "#0284c7",
    glowFrom: "#0284c7",
    glowTo: "#0c4a6e",
    gradientOverlay: "from-[#0c4a6e] via-[#38bdf8] to-white",
  },
  5: {
    label: "Star Performer",
    Icon: Flame,
    iconColor: "text-indigo-500",
    avatarBg: "#4338ca",
    bar: "#4f46e5",
    glowFrom: "#4f46e5",
    glowTo: "#1e1b4b",
    gradientOverlay: "from-[#1e1b4b] via-[#818cf8] to-white",
  },
};

const initials = (name) =>
  name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

function ScoreBar({ score, rank }) {
  const cfg = rankConfig[rank];
  const pct = Math.round((score / individuals[0].score) * 100);
  return (
    <div className="h-[8px] w-full bg-slate-100 rounded-full overflow-hidden border border-slate-50">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${pct}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ height: "100%", background: `linear-gradient(90deg, ${cfg.bar}, #00c6ff)`, borderRadius: 999 }}
      />
    </div>
  );
}

function MemberCard({ person, delay = 0 }) {
  const cfg = rankConfig[person.rank];
  const { Icon } = cfg;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -12 }}
      className="group relative p-[2px] rounded-[40px] transition-all duration-500"
    >
      {/* Glow */}
      <div
        className="absolute inset-0 rounded-[40px] opacity-0 group-hover:opacity-100 blur-[15px] transition-all duration-700 -z-10"
        style={{ background: `linear-gradient(135deg, ${cfg.glowFrom}, #ffffff, ${cfg.glowTo})` }}
      />
      <div className={`absolute inset-0 rounded-[40px] bg-gradient-to-tr ${cfg.gradientOverlay} opacity-10 group-hover:opacity-100 transition-all duration-500`} />

      {/* Card body */}
      <div className="relative bg-white/95 backdrop-blur-sm p-8 rounded-[38px] shadow-sm flex flex-col justify-between min-h-[280px] overflow-hidden transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(0,112,243,0.12)]">

        <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#004aad]/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative z-10 flex flex-col gap-4">

          {/* Rank badge + Icon */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#004aad]/8 text-[#004aad] border border-[#004aad]/15">
              #{person.rank} · {cfg.label}
            </span>
            <Icon size={18} className={`${cfg.iconColor} group-hover:scale-110 transition-transform duration-300`} strokeWidth={2} />
          </div>

          {/* Avatar + Name */}
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-black text-sm text-white shadow-md group-hover:scale-105 transition-transform duration-300 origin-left"
              style={{ background: cfg.avatarBg }}
            >
              {initials(person.name)}
            </div>
            <div>
              <p className="text-lg font-black text-slate-900 leading-tight group-hover:text-[#004aad] transition-colors duration-300">
                {person.name}
              </p>
              <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold mt-0.5">
                AAA Engineering College
              </p>
            </div>
          </div>

          {/* Score big number */}
          <div>
            <p className="text-5xl font-black mb-1 group-hover:scale-105 transition-transform duration-300 origin-left" style={{ color: cfg.bar }}>
              {person.score.toLocaleString()}
            </p>
            <p className="text-slate-400 text-[11px] font-bold uppercase tracking-[0.2em]">
              Total Score
            </p>
          </div>

          {/* Score bar */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <span className="flex items-center gap-1"><TrendingUp size={9} /> Performance</span>
              <span className="flex items-center gap-1"><Code2 size={9} /> {person.solved} Solved</span>
            </div>
            <ScoreBar score={person.score} rank={person.rank} />
          </div>

        </div>

        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#004aad]/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
}

export default function Individuals() {
  return (
    <section className="py-24 px-6 bg-white relative overflow-hidden">

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#004aad 1px, transparent 1px), linear-gradient(90deg, #004aad 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="mb-20 text-left">

          <div className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
            <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}>
              <Star size={14} className="text-[#004aad] fill-[#004aad]" />
            </motion.div>
            <span className="text-slate-900 uppercase tracking-[0.2em] font-bold text-[11px]">
              AAA Hackfest 2026 — Individual Track
            </span>
          </div>

          <div className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none flex flex-wrap items-start gap-x-4 mb-8">
            <div className="flex">
              {["T","O","P"].map((l, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="inline-block text-slate-900">
                  {l}
                </motion.span>
              ))}
            </div>
            <div className="flex">
              {["I","N","D","I","V","I","D","U","A","L","S"].map((l, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 20, scale: 0.8 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.04 }} className="inline-block bg-[radial-gradient(circle,_#2563eb_0%,_#1e3a8a_40%,_#0b1f5e_100%)] bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(37,99,235,0.3)]">
                  {l}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-5">
            <motion.div initial={{ width: 0 }} whileInView={{ width: "130px" }} transition={{ duration: 0.8 }} className="h-[6px] bg-[#004aad] rounded-full shadow-lg shadow-blue-100" />
            <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-slate-400">
              <Hash size={9} /> 5 Competitors
            </span>
            <span className="w-px h-3 bg-slate-200" />
            <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-slate-400">
              <Zap size={9} /> Performance Metrics
            </span>
          </div>
        </div>

        {/* Top 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
          {individuals.slice(0, 3).map((person, index) => (
            <MemberCard key={person.rank} person={person} delay={index * 0.1} />
          ))}
        </div>

        {/* Bottom 2 cards — centered */}
        <div className="flex flex-col md:flex-row justify-center gap-10">
          {individuals.slice(3).map((person, index) => (
            <div key={person.rank} className="w-full md:w-[calc(33.333%-20px)]">
              <MemberCard person={person} delay={0.4 + index * 0.1} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}