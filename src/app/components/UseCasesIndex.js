"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Sidebar from "./Sidebar";

const LIME = "#deff9a";

const PILLARS = [
  // Transactional
  { id: "01", category: "TRANSACTIONAL", label: "CV Appraiser", desc: "Bindable trade-in offers via 360° smartphone video. AI appraisal <5 minutes. Drive ID pre-populates equity position.", href: "/use-cases/appraiser", live: true },
  { id: "02", category: "TRANSACTIONAL", label: "Equity Absorber", desc: "AI matching of upside-down trade-ins to LTV-friendly inventory. Converts a deal-killer into a retention event.", live: false },
  { id: "03", category: "TRANSACTIONAL", label: "Stateful Deal Jacket", desc: "100% deal state persistence via Drive ID. One Deal Jacket from digital search to in-store signature. Zero re-entry.", live: false },
  { id: "04", category: "TRANSACTIONAL", label: "Digital F&I Manager", desc: "AI-guided F&I upselling personalized to Drive ID profile. 15–20% penetration improvement vs. baseline.", live: false },
  // Lifecycle
  { id: "05", category: "LIFECYCLE", label: "Predictive Service", desc: "Telematics-triggered service bookings before component failure. Retention through anticipation.", live: false },
  { id: "06", category: "LIFECYCLE", label: "Identity Vault", desc: "Household-level Drive ID: all vehicles, all drivers, generational succession. Serving the next generation.", live: false },
  { id: "07", category: "LIFECYCLE", label: "Gen-AI Content", desc: "Automated personalized video walkarounds for every lead — generated from Drive ID profile. 1:1 at scale.", live: false },
  { id: "08", category: "LIFECYCLE", label: "X-as-a-Service", desc: "Integrated vehicle swap mobility subscriptions. AutoNation becomes the household's mobility utility.", live: false },
  // Operational
  { id: "09", category: "OPERATIONAL", label: "Predictive Yield", desc: "AI Flash Discounts to move aging inventory before the 45-day cost threshold. Dynamic pricing in real time.", live: false },
  { id: "10", category: "OPERATIONAL", label: "Hub Orchestration", desc: "Intelligent zoning of service bays: EV repair cells vs. maintenance pods vs. collision. AI allocates capacity.", live: false },
  { id: "11", category: "OPERATIONAL", label: "Logistics Dispatch", desc: "Predictive vehicle transport to highest-clearing local nodes. Inventory goes where it sells fastest.", live: false },
  { id: "12", category: "OPERATIONAL", label: "Agentic M&A", desc: "LLM-led normalization of legacy DMS records within 30 days of acquisition close. (Phase 0 validation required.)", live: false },
  // Innovation
  { id: "13", category: "INNOVATION", label: "P2P Escrow", desc: "Platform-inspected private sale escrow service.", live: false },
  { id: "14", category: "INNOVATION", label: "Biometric Access", desc: "App-based keyless rentals via Drive ID.", live: false },
  { id: "15", category: "INNOVATION", label: "Circular Marketplace", desc: "Parts dismantling for secondary demand.", live: false },
  { id: "16", category: "INNOVATION", label: "Telematics Insurance", desc: "Dynamic behavior-based quoting.", live: false },
  { id: "17", category: "INNOVATION", label: "Home Charging", desc: "Unified EV home energy billing.", live: false },
  { id: "18", category: "INNOVATION", label: "Fleet Manager", desc: "SMB household fleet analytics via Drive ID.", live: false },
  { id: "19", category: "INNOVATION", label: "Autonomous Logistics", desc: "Self-driving inventory transfers.", live: false },
  { id: "20", category: "INNOVATION", label: "Battery Integrity", desc: "EV state-of-health appraisals.", live: false },
];

const CAT_COLORS = {
  TRANSACTIONAL: LIME,
  LIFECYCLE:     "#7dd3fc",
  OPERATIONAL:   "#fb923c",
  INNOVATION:    "#c4b5fd",
};

const CATEGORIES = ["TRANSACTIONAL", "LIFECYCLE", "OPERATIONAL", "INNOVATION"];
const CAT_LABELS = {
  TRANSACTIONAL: "Pillars 1–4 · Automating Friction for ≤45-Min Checkout",
  LIFECYCLE:     "Pillars 5–8 · Capturing the 40-Year Mobility Wallet",
  OPERATIONAL:   "Pillars 9–12 · 300 Locations as a Unified Load-Balanced Grid",
  INNOVATION:    "Pillars 13–20 · New Revenue Streams (Phase 2–3)",
};

function HapticFlash({ show }) {
  return (
    <AnimatePresence>
      {show && (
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
  );
}

export default function UseCasesIndex() {
  const [flash, setFlash] = useState(false);
  function triggerHaptic() { setFlash(true); setTimeout(() => setFlash(false), 120); }

  return (
    <div className="flex h-screen" style={{ background: "#000", fontFamily: "'Courier New', monospace" }}>
      <Sidebar />
      <HapticFlash show={flash} />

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
          {/* Headline */}
          <div className="rounded-lg px-5 py-4" style={{ background: "#deff9a08", border: "1px solid #deff9a22" }}>
            <p className="text-sm leading-relaxed" style={{ color: "#ffffffcc" }}>
              Transactional → Lifecycle → Operational → Innovation.{" "}
              <span style={{ color: LIME }}>Sequenced after Data Foundation and Drive ID are stable.</span>{" "}
              Innovation pillars (13–20) are options, not obligations — but the moat-wideners if executed.
            </p>
          </div>

          {CATEGORIES.map((cat) => (
            <section key={cat}>
              <div className="mb-4">
                <div
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: CAT_COLORS[cat] }}
                >
                  {cat}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "#ffffff44" }}>
                  {CAT_LABELS[cat]}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {PILLARS.filter((p) => p.category === cat).map((pillar) => {
                  const card = (
                    <motion.div
                      key={pillar.id}
                      whileHover={{ borderColor: CAT_COLORS[cat] + "55", background: CAT_COLORS[cat] + "08" }}
                      onClick={triggerHaptic}
                      className="rounded-lg p-4 cursor-pointer transition-all duration-150 h-full"
                      style={{
                        background: "#0a0a0a",
                        border: `1px solid ${CAT_COLORS[cat]}22`,
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="text-xs font-bold"
                          style={{ color: CAT_COLORS[cat], fontFamily: "'Courier New', monospace" }}
                        >
                          {pillar.id}
                        </span>
                        {pillar.live ? (
                          <span
                            className="text-xs px-1.5 py-0.5 rounded uppercase"
                            style={{ background: LIME + "18", color: LIME, fontSize: "9px" }}
                          >
                            LIVE
                          </span>
                        ) : (
                          <span
                            className="text-xs px-1.5 py-0.5 rounded uppercase"
                            style={{ background: "#ffffff08", color: "#ffffff33", fontSize: "9px" }}
                          >
                            ROADMAP
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "#ffffffcc" }}>
                        {pillar.label}
                      </div>
                      <div className="text-xs leading-relaxed" style={{ color: "#ffffff44" }}>
                        {pillar.desc}
                      </div>
                    </motion.div>
                  );

                  return pillar.live ? (
                    <Link key={pillar.id} href={pillar.href} style={{ textDecoration: "none" }}>
                      {card}
                    </Link>
                  ) : (
                    <div key={pillar.id}>{card}</div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
