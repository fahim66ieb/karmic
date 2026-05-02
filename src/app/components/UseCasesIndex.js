"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { DollarSign, Clock, TrendingUp, Users } from "lucide-react";
import Sidebar from "./Sidebar";
import { PILLARS_DATA } from "../lib/pillars";

const LIME = "#deff9a";

const KPI_CARDS = [
  { icon: DollarSign, label: "Lead Tax Eliminated",  value: "$100M+",  delta: "Drive ID unification",   sub: "Broken identity costs this annually in repurchased media",              positive: true },
  { icon: Clock,      label: "Target Deal Velocity", value: "≤45 min", delta: "↓ from 3 hours",         sub: "Carvana & CarMax have set 45 min as consumer baseline",                positive: true },
  { icon: TrendingUp, label: "Program ROI Target",   value: "7.1×",    delta: "$232M on $32.5M",        sub: "18-month payback · Bear case: 5.1× at 28-month payback",               positive: true },
  { icon: Users,      label: "Alpha Lighthouse NPS", value: "85+",     delta: "Up from mid-50s",        sub: "5 stores · Drive ID unified · Deal state persistence: 100%",           positive: true },
];

const FAILURE_MODES = [
  { stat: "$100M+",  label: "Identity Silos & Lead Tax",    desc: "Fragmented DMS prevents unified household view. EagleDealer re-purchases its own customers annually through paid media — a direct consequence of broken Drive ID resolution." },
  { stat: "3 Hours", label: "Friction Lag",                  desc: "Manual deal desks drive 3-hour average transaction times. Carvana and CarMax have established ≤45 minutes as the consumer baseline. Every hour above that destroys NPS and conversion." },
  { stat: "0%",      label: "Omnichannel Deal Continuity",   desc: "Deals restart from zero when customers move from digital to physical. Form completion fell 18% in Q4 2025. The Deal State dies at the dealership door." },
];

function KPICard({ icon: Icon, label, value, delta, sub, positive, index }) {
  const [flash, setFlash] = useState(false);
  useEffect(() => {
    const t  = setTimeout(() => setFlash(true),  index * 180);
    const t2 = setTimeout(() => setFlash(false), index * 180 + 300);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, [index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className="rounded-lg p-5"
      style={{
        background: flash ? "#deff9a08" : "#0a0a0a",
        border: `1px solid ${flash ? "#deff9a44" : "#deff9a18"}`,
        transition: "border-color 0.15s, background 0.15s",
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center justify-center w-9 h-9 rounded" style={{ background: "#deff9a14", color: LIME }}>
          <Icon size={18} />
        </div>
        <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{ background: positive ? "#deff9a18" : "#ff444418", color: positive ? LIME : "#ff7777" }}>
          {delta}
        </span>
      </div>
      <div className="text-2xl font-bold tracking-tight mb-1" style={{ color: "#fff", fontFamily: "'Courier New', monospace" }}>{value}</div>
      <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "#ffffff55" }}>{label}</div>
      <div className="text-xs leading-relaxed" style={{ color: "#ffffff33" }}>{sub}</div>
    </motion.div>
  );
}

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

          {/* Transformation Targets */}
          <section>
            <div className="text-xs uppercase tracking-widest mb-4" style={{ color: "#ffffff33" }}>
              TRANSFORMATION TARGETS
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {KPI_CARDS.map((card, i) => (
                <KPICard key={card.label} {...card} index={i} />
              ))}
            </div>
          </section>

          {/* Digital Ceiling — 3 Structural Failure Modes */}
          <section>
            <div className="text-xs uppercase tracking-widest mb-4" style={{ color: "#ffffff33" }}>
              THE DIGITAL CEILING — 3 STRUCTURAL FAILURE MODES
            </div>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
              {FAILURE_MODES.map((f) => (
                <div key={f.label} className="rounded-lg p-4" style={{ background: "#0a0a0a", border: "1px solid #ff444422" }}>
                  <div className="text-2xl font-bold mb-1" style={{ color: "#ff7777", fontFamily: "'Courier New', monospace" }}>{f.stat}</div>
                  <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#ff7777aa" }}>{f.label}</div>
                  <div className="text-xs leading-relaxed" style={{ color: "#ffffff44" }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </section>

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
