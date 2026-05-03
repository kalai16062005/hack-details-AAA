import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, GraduationCap, Star, Shield, Network, Brain } from "lucide-react";

const departments = [
  {
    id: "cse",
    shortName: "CSE",
    name: "Computer Science and Engineering",
    badge: "Primary Participant",
    icon: <Monitor size={48} className="opacity-90" />,
    accentFrom: "#004aad",
    accentTo: "#1e40af",
  },
  {
    id: "cyber",
    shortName: "CYBER",
    name: "Cybersecurity",
    badge: "Security Elite",
    icon: <Shield size={48} className="opacity-90" />,
    accentFrom: "#1e40af",
    accentTo: "#2563eb",
  },
  {
    id: "it",
    shortName: "IT",
    name: "Information Technology",
    badge: "Tech Innovator",
    icon: <Network size={48} className="opacity-90" />,
    accentFrom: "#2563eb",
    accentTo: "#3b82f6",
  },
  {
    id: "aids",
    shortName: "AIDS",
    name: "AI & Data Science",
    badge: "Data Pioneers",
    icon: <Brain size={48} className="opacity-90" />,
    accentFrom: "#004aad",
    accentTo: "#3b82f6",
  },
];

const descriptions = {
  cse: "The Computer Science and Engineering department at AAA Engineering College led the hackathon with full force, showcasing exceptional problem-solving and full-stack development skills across all challenge tracks.",
  cyber: "AAA Engineering College's Cybersecurity department demonstrated elite skills in threat analysis, ethical hacking, and network defense — securing top ranks in security-focused challenges at the hackathon.",
  it: "The Information Technology department of AAA Engineering College excelled in system design, cloud infrastructure, and enterprise-level solutions — proving their versatility and technical depth throughout the event.",
  aids: "AAA Engineering College's AI & Data Science department pushed intelligent boundaries with cutting-edge machine learning models and data analytics pipelines, emerging as one of the strongest performing departments.",
};

const DepartmentFocus = () => {
  const [active, setActive] = useState(0);
  const dept = departments[active];
  const desc = descriptions[dept.id];
  const splitText = (text) => text.split("");

  return (
    <section id="department" className="py-32 bg-white text-slate-900 relative overflow-hidden font-sans border-b-0">

      {/* Background Grid — same as Timeline */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#004aad 1.5px, transparent 1.5px), linear-gradient(90deg, #004aad 1.5px, transparent 1.5px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* <div className="max-w-6xl mx-auto px-6 relative z-10"> */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADER — same as Timeline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
          <div className="text-left">

            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
              <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                <Star size={14} className="text-[#004aad] fill-[#004aad]" />
              </motion.div>
              <h2 className="text-slate-900 uppercase tracking-[0.2em] font-bold text-[11px]">
                Departmental Analytics
              </h2>
            </div>

            {/* Title — same letter-by-letter animation as Timeline */}
            <div className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none flex flex-wrap items-start gap-x-4">
              <div className="flex">
                {splitText("TOP").map((letter, i) => (
                  <motion.span
                    key={`top-${i}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03 }}
                    className="inline-block text-slate-900"
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
              <div className="flex">
                {splitText("PERFORMERS").map((letter, i) => (
                  <motion.span
                    key={`perf-${i}`}
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.04 }}
                    className="inline-block bg-[radial-gradient(circle,_#2563eb_0%,_#1e3a8a_40%,_#0b1f5e_100%)] bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(37,99,235,0.3)]"
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Underline */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "120px" }}
              transition={{ duration: 1 }}
              className="h-2 bg-gradient-to-r from-[#004aad] via-[#1e40af] to-[#3b82f6] mt-6 rounded-full shadow-lg shadow-blue-200/50"
            />
          </div>

          {/* <div className="hidden md:block text-right text-slate-400 font-bold uppercase tracking-widest text-xs">
            <span className="text-[#004aad] font-black">Live Track</span>
          </div> */}
        </div>

        {/* TAB SWITCHER — styled like Timeline's icon buttons */}
        <div className="relative flex items-center justify-between before:absolute before:h-[2px] before:w-full before:bg-slate-100 before:top-1/2 before:-translate-y-1/2 before:z-0 px-4 mb-20">
          {departments.map((d, i) => {
            const Icon = d.icon.type;
            const isActive = active === i;
            const isTopFill = i % 2 === 0;
            return (
              <div key={d.id} className="relative z-10">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className="group flex flex-col items-center gap-3 focus:outline-none"
                >
                  <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center border-2 border-slate-100 bg-white shadow-xl transition-all duration-500 overflow-hidden relative ${isActive ? "border-[#004aad] shadow-blue-100 scale-110" : "hover:border-slate-200"}`}>
                    <motion.div
                      initial={{ y: isTopFill ? "-100%" : "100%" }}
                      animate={{ y: isActive ? "0%" : (isTopFill ? "-100%" : "100%") }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="absolute inset-0 z-0 bg-gradient-to-r from-[#004aad] via-[#1e40af] to-[#3b82f6]"
                    />
                    <Icon className={`w-5 h-5 md:w-6 md:h-6 relative z-10 transition-colors duration-500 ${isActive ? "text-white drop-shadow-lg" : "text-slate-300 group-hover:text-[#004aad]"}`} />
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest transition-colors duration-300 ${isActive ? "text-[#004aad]" : "text-slate-300"}`}>
                    {d.shortName}
                  </span>
                </motion.button>
              </div>
            );
          })}
        </div>

        {/* DETAIL CARD — same as Timeline's detail card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={dept.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid lg:grid-cols-12 rounded-[3rem] overflow-hidden border border-slate-100 bg-white shadow-2xl shadow-blue-900/5">

              {/* LEFT — blue gradient panel, same as Timeline */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#004aad] via-[#1e40af] to-[#3b82f6] relative p-12 text-white">
                <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                  {React.cloneElement(dept.icon, { size: 220, className: "scale-150 rotate-12 opacity-100" })}
                </div>
                <div className="relative z-10">
                  <span className="bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/30 mb-6 inline-block">
                    {dept.badge}
                  </span>
                  <motion.h3
                    key={dept.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-5xl font-black uppercase tracking-tighter leading-[0.85] mt-4"
                  >
                    {dept.shortName}
                  </motion.h3>
                  <p className="text-white/80 font-bold text-sm uppercase tracking-wide mt-3">
                    {dept.name}
                  </p>
                </div>

                {/* Dot indicators — same as Timeline */}
                <div className="relative z-10 flex gap-1.5 mt-12">
                  {departments.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-10 bg-white shadow-lg" : "w-2 bg-white/30"}`}
                    />
                  ))}
                </div>
              </div>

              {/* RIGHT — content panel, same as Timeline */}
              <div className="lg:col-span-7 p-12">
                <p className="font-bold tracking-[0.3em] text-[10px] uppercase mb-4 text-[#004aad]">
                  Centre of Excellence
                </p>
                <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-tight mb-6">
                  Departmental <span className="text-[#004aad]">Strength</span>
                </h3>
                <p className="text-slate-600 text-xl mb-12 leading-relaxed font-medium">
                  "{desc}"
                </p>
                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="p-2 rounded-xl bg-white border border-slate-100 text-[#004aad]">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">Campus</p>
                      <p className="text-slate-900 font-black text-sm">AAA Engineering College</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setActive((prev) => (prev + 1) % departments.length)}
                    className="group flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-[#004aad] hover:text-[#1e40af] transition-all duration-300"
                  >
                    Next Dept
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default DepartmentFocus;