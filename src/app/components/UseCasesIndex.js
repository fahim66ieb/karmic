"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Sidebar from "./Sidebar";
import { PILLARS_DATA } from "../lib/pillars";

const LIME = "#deff9a";

const CAT_COLORS = {
  TRANSACTIONAL: LIME,
  LIFECYCLE: "#7dd3fc",
  OPERATIONAL: "#fb923c",
  INNOVATION: "#c4b5fd",
};

const CATEGORIES = ["TRANSACTIONAL", "LIFECYCLE", "OPERATIONAL", "INNOVATION"];
const CAT_LABELS = {
  TRANSACTIONAL: "Pillars 1–4 · Automating Friction for ≤45-Min Checkout",
  LIFECYCLE:     "Pillars 5–8 · Capturing the 40-Year Mobility Wallet",
  OPERATIONAL:   "Pillars 9–12 · 300 Locations as a Unified Load-Balanced Grid",
  INNOVATION:    "Pillars 13–20 · New Revenue Streams (Phase 2–3)",
};

export default function UseCasesIndex() {
  const [flash, setFlash] = useState(false);
  function triggerHaptic() { setFlash(true); setTimeout(() => setFlash(false), 120); }

  return (
    <div className="flex h-screen" style={{ background: "#000", fontFamily: "'Courier New', monospace" }}>
      <Sidebar />

      {flash && (
        <motion.div
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          className="pointer-events-none fixed inset-0 z-50"
          style={{ background: LIME }}
        />
      )}

      <main className="flex-1 overflow-y-auto pb-16">
        <div
          className="sticky top-0 z-10 px-8 py-4"
          style={{ background: "rgba(0,0,0,0.9)", borderBottom: "1px solid #deff9a14" }}
        >
          <div className="text-xs uppercase tracking-widest mb-0.5" style={{ color: "#deff9a66" }}>
            SECTION 05 · AI USE CASE PORTFOLIO
          </div>
          <div className="text-lg font-bold tracking-wide" style={{ color: "#fff" }}>
            THE 20-PILLAR AI PORTFOLIO
          </div>
        </div>

        <div className="px-8 py-6 space-y-10">
          <div className="rounded-lg px-5 py-4" style={{ background: "#deff9a08", border: "1px solid #deff9a22" }}>
            <p className="text-sm leading-relaxed" style={{ color: "#ffffffcc" }}>
              Transactional → Lifecycle → Operational → Innovation.{" "}
              <span style={{ color: LIME }}>Sequenced after Data Foundation and Drive ID are stable.</span>{" "}
              Click any pillar for full detail: overview, how it works, KPIs, and implementation phases.
            </p>
          </div>

          {CATEGORIES.map((cat) => (
            <section key={cat}>
              <div className="mb-4">
                <div className="text-xs font-bold uppercase tracking-widest" style={{ color: CAT_COLORS[cat] }}>
                  {cat}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "#ffffff44" }}>
                  {CAT_LABELS[cat]}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {PILLARS_DATA.filter((p) => p.category === cat).map((pillar) => (
                  <Link
                    key={pillar.id}
                    href={`/use-cases/${pillar.slug}`}
                    onClick={triggerHaptic}
                    style={{ textDecoration: "none" }}
                  >
                    <motion.div
                      whileHover={{ borderColor: CAT_COLORS[cat] + "55", background: CAT_COLORS[cat] + "08" }}
                      className="rounded-lg p-4 cursor-pointer h-full"
                      style={{
                        background: "#0a0a0a",
                        border: `1px solid ${CAT_COLORS[cat]}22`,
                        transition: "border-color 0.15s, background 0.15s",
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold" style={{ color: CAT_COLORS[cat], fontFamily: "'Courier New', monospace" }}>
                          {pillar.id}
                        </span>
                        <span
                          className="text-xs px-1.5 py-0.5 rounded uppercase"
                          style={{
                            background: pillar.phase === "LIVE" ? LIME + "18" : "#ffffff08",
                            color: pillar.phase === "LIVE" ? LIME : "#ffffff33",
                            fontSize: "9px",
                          }}
                        >
                          {pillar.phase}
                        </span>
                      </div>
                      <div className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "#ffffffcc" }}>
                        {pillar.label}
                      </div>
                      <div className="text-xs leading-relaxed" style={{ color: "#ffffff44" }}>
                        {pillar.tagline}
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
