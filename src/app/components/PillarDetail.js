"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Sidebar from "./Sidebar";
import { ArrowLeft } from "lucide-react";

const LIME = "#deff9a";

const CAT_COLORS = {
  TRANSACTIONAL: LIME,
  LIFECYCLE: "#7dd3fc",
  OPERATIONAL: "#fb923c",
  INNOVATION: "#c4b5fd",
};

const TABS = ["OVERVIEW", "HOW IT WORKS", "KPIs", "IMPLEMENTATION"];

export default function PillarDetail({ pillar }) {
  const [activeTab, setActiveTab] = useState("OVERVIEW");
  const [flash, setFlash] = useState(false);
  const color = CAT_COLORS[pillar.category];

  function triggerHaptic() {
    setFlash(true);
    setTimeout(() => setFlash(false), 120);
  }

  return (
    <div className="flex h-screen" style={{ background: "#000", fontFamily: "'Courier New', monospace" }}>
      <Sidebar />

      <AnimatePresence>
        {flash && (
          <motion.div
            key="flash"
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="pointer-events-none fixed inset-0 z-50"
            style={{ background: LIME }}
          />
        )}
      </AnimatePresence>

      <main className="flex-1 overflow-y-auto pb-16">
        {/* Header */}
        <div
          className="sticky top-0 z-10 px-8 py-4"
          style={{ background: "rgba(0,0,0,0.9)", borderBottom: "1px solid #deff9a14" }}
        >
          <Link
            href="/use-cases"
            className="inline-flex items-center gap-1.5 text-xs mb-3"
            style={{
              color: LIME,
              background: `${LIME}12`,
              border: `1px solid ${LIME}55`,
              textDecoration: "none",
              padding: "5px 12px",
              borderRadius: 4,
            }}
            onClick={triggerHaptic}
            onMouseEnter={(e) => { e.currentTarget.style.background = `${LIME}22`; e.currentTarget.style.borderColor = `${LIME}99`; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = `${LIME}12`; e.currentTarget.style.borderColor = `${LIME}55`; }}
          >
            <ArrowLeft size={11} /> AI PORTFOLIO
          </Link>
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded uppercase tracking-widest"
                  style={{ background: color + "18", color, fontSize: "10px" }}
                >
                  PILLAR {pillar.id} · {pillar.category}
                </span>
                <span
                  className="text-xs px-2 py-0.5 rounded uppercase"
                  style={{
                    background: pillar.phase === "LIVE" ? LIME + "18" : "#ffffff08",
                    color: pillar.phase === "LIVE" ? LIME : "#ffffff44",
                    fontSize: "9px",
                  }}
                >
                  {pillar.phase}
                </span>
              </div>
              <div className="text-xl font-bold tracking-wide" style={{ color: "#fff" }}>
                {pillar.label.toUpperCase()}
              </div>
              <div className="text-xs mt-1" style={{ color: "#ffffff55" }}>
                {pillar.tagline}
              </div>
            </div>
          </div>
        </div>

        <div className="px-8 py-6">
          {/* Tabs */}
          <div
            className="flex gap-1 mb-8"
            style={{ borderBottom: "1px solid #deff9a14" }}
          >
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); triggerHaptic(); }}
                className="px-4 py-2.5 text-xs font-bold uppercase tracking-widest transition-all duration-150"
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: activeTab === tab ? `2px solid ${color}` : "2px solid transparent",
                  color: activeTab === tab ? color : "#ffffff44",
                  cursor: "pointer",
                  marginBottom: "-1px",
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {/* OVERVIEW */}
              {activeTab === "OVERVIEW" && (
                <div className="space-y-6 max-w-3xl">
                  <div className="rounded-lg px-5 py-4" style={{ background: color + "0a", border: `1px solid ${color}22` }}>
                    <p className="text-sm leading-relaxed" style={{ color: "#ffffffcc" }}>
                      {pillar.overview}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    {pillar.highlights.map((h) => (
                      <div key={h.label} className="rounded-lg p-4" style={{ background: "#0a0a0a", border: "1px solid #deff9a18" }}>
                        <div className="text-xl font-bold mb-1" style={{ color, fontFamily: "'Courier New', monospace" }}>{h.stat}</div>
                        <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#ffffff77" }}>{h.label}</div>
                        <div className="text-xs leading-relaxed" style={{ color: "#ffffff44" }}>{h.desc}</div>
                      </div>
                    ))}
                  </div>
                  {pillar.problem && (
                    <div>
                      <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>THE PROBLEM IT SOLVES</div>
                      <div className="rounded-lg p-4" style={{ background: "#0a0a0a", border: "1px solid #ff444422" }}>
                        <p className="text-sm leading-relaxed" style={{ color: "#ffffffaa" }}>{pillar.problem}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* HOW IT WORKS */}
              {activeTab === "HOW IT WORKS" && (
                <div className="space-y-4 max-w-3xl">
                  {pillar.steps.map((step, idx) => (
                    <div key={step.title} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold"
                          style={{ background: color + "22", border: `1.5px solid ${color}66`, color }}
                        >
                          {idx + 1}
                        </div>
                        {idx < pillar.steps.length - 1 && (
                          <div className="w-px flex-1 my-1" style={{ background: color + "33", minHeight: 24 }} />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color }}>{step.title}</div>
                        <div className="text-sm leading-relaxed" style={{ color: "#ffffffaa" }}>{step.desc}</div>
                        {step.tech && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {step.tech.map((t) => (
                              <span key={t} className="text-xs px-2 py-0.5 rounded" style={{ background: "#ffffff08", color: "#ffffff55" }}>{t}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* KPIs */}
              {activeTab === "KPIs" && (
                <div className="space-y-6 max-w-3xl">
                  <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                    {pillar.kpis.map((kpi) => (
                      <div key={kpi.label} className="rounded-lg p-4" style={{ background: "#0a0a0a", border: `1px solid ${color}22` }}>
                        <div className="text-2xl font-bold mb-1" style={{ color, fontFamily: "'Courier New', monospace" }}>{kpi.value}</div>
                        <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#ffffff66" }}>{kpi.label}</div>
                        <div className="text-xs" style={{ color: "#ffffff33" }}>{kpi.note}</div>
                      </div>
                    ))}
                  </div>
                  {pillar.risks && (
                    <div>
                      <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>RISK FLAGS</div>
                      <div className="space-y-2">
                        {pillar.risks.map((r, i) => (
                          <div key={`risk-${i}`} className="flex gap-3 rounded-lg p-3" style={{ background: "#0a0a0a", border: "1px solid #fca5a522" }}>
                            <span style={{ color: "#fca5a5" }}>⚠</span>
                            <span className="text-xs leading-relaxed" style={{ color: "#ffffffaa" }}>{r}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* IMPLEMENTATION */}
              {activeTab === "IMPLEMENTATION" && (
                <div className="space-y-6 max-w-3xl">
                  <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                    {pillar.implementation.phases.map((phase) => (
                      <div key={phase.name} className="rounded-lg p-4" style={{ background: "#0a0a0a", border: "1px solid #deff9a18" }}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold uppercase tracking-widest" style={{ color }}>{phase.name}</span>
                          <span className="text-xs" style={{ color: "#ffffff44" }}>{phase.timeline}</span>
                        </div>
                        <ul className="space-y-1">
                          {phase.items.map((item, i) => (
                            <li key={`item-${i}`} className="flex gap-2 text-xs" style={{ color: "#ffffffaa" }}>
                              <span style={{ color: color + "88" }}>›</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>DEPENDENCIES</div>
                    <div className="flex flex-wrap gap-2">
                      {pillar.implementation.dependencies.map((dep) => (
                        <span
                          key={dep}
                          className="text-xs px-3 py-1.5 rounded"
                          style={{ background: "#deff9a0a", border: "1px solid #deff9a22", color: LIME }}
                        >
                          {dep}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Bottom back */}
          <div className="mt-10 max-w-3xl">
            <Link
              href="/use-cases"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest"
              style={{
                color: LIME,
                background: `${LIME}12`,
                border: `1px solid ${LIME}55`,
                textDecoration: "none",
                padding: "10px 20px",
                borderRadius: 4,
              }}
              onClick={triggerHaptic}
              onMouseEnter={(e) => { e.currentTarget.style.background = `${LIME}22`; e.currentTarget.style.borderColor = `${LIME}99`; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = `${LIME}12`; e.currentTarget.style.borderColor = `${LIME}55`; }}
            >
              <ArrowLeft size={12} />
              Back to AI Portfolio
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
