"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DollarSign, Clock, TrendingUp, Users } from "lucide-react";
import Sidebar from "./Sidebar";

const LIME = "#deff9a";

const KPI_CARDS = [
  {
    icon: DollarSign,
    label: "Lead Tax Eliminated",
    value: "$100M+",
    delta: "Drive ID unification",
    sub: "Broken identity costs this annually in repurchased media",
    positive: true,
  },
  {
    icon: Clock,
    label: "Target Deal Velocity",
    value: "≤45 min",
    delta: "↓ from 3 hours",
    sub: "Carvana & CarMax have set 45 min as consumer baseline",
    positive: true,
  },
  {
    icon: TrendingUp,
    label: "Program ROI Target",
    value: "7.1×",
    delta: "$232M on $32.5M",
    sub: "18-month payback · Bear case: 5.1× at 28-month payback",
    positive: true,
  },
  {
    icon: Users,
    label: "Alpha Lighthouse NPS",
    value: "85+",
    delta: "Up from mid-50s",
    sub: "5 stores · Drive ID unified · Deal state persistence: 100%",
    positive: true,
  },
];

const BRAIN_FEED_INITIAL = [
  { id: "init-1", ts: "09:41:02", msg: "DRIVE ID — Household identity stitched: VIN 1HGCV1F34NA012345 linked to Lopez family fleet (3 vehicles)", tag: "IDENTITY" },
  { id: "init-2", ts: "09:41:08", msg: "CV APPRAISER — 2023 Ford F-150 XLT 4x4 bindable offer: $31,200 (4m 38s — Carvana parity achieved)", tag: "APPRAISAL" },
  { id: "init-3", ts: "09:41:14", msg: "DEAL JACKET — State persisted: digital-to-showroom handoff completed, zero re-entry, LA Cerritos store", tag: "DEAL" },
  { id: "init-4", ts: "09:41:21", msg: "F&I ENGINE — Personalized product surfaced via Drive ID profile: GAP + VSC penetration +18% vs. baseline", tag: "F&I" },
  { id: "init-5", ts: "09:41:29", msg: "PREDICTIVE SERVICE — Telematics trigger: 2021 Accord (Lopez fleet) brake wear at 82% — outreach queued", tag: "SERVICE" },
  { id: "init-6", ts: "09:41:37", msg: "PRICING AI — Pillar 09 flash discount: 2022 Camry SE (47 days on lot) repriced -$800 to accelerate turn", tag: "PRICING" },
  { id: "init-7", ts: "09:41:45", msg: "PDLC AGENT — Autonomous Synthesis: 847 lines generated, Self-Healing QA passed, canary deploy live", tag: "PDLC" },
];

const FEED_POOL = [
  { tag: "IDENTITY", msgs: [
    "Drive ID unified: digital portal + DMS + service lane + F&I platform — 1 identity, 4 touchpoints",
    "Household record expanded: generational succession flag set for Martinez fleet (2 vehicles, 3 drivers)",
    "CCPA consent updated via Drive ID preference center — cross-channel orchestration resumed",
    "Drive ID stitch resolved: email + VIN + phone hash matched across CDK and Reynolds & Reynolds",
  ]},
  { tag: "APPRAISAL", msgs: [
    "2021 Tesla Model 3 LR AWD: 360° CV appraisal complete — offer $26,400 in 3m 52s",
    "Equity Absorber (Pillar 02): upside-down trade matched to LTV-friendly Certified inventory — deal saved",
    "CV Appraiser — 2024 Silverado 1500 WT: $38,200 bindable offer, confidence 93.1%",
    "Trade-in instant valuation: 12 appraisals completed this hour, avg. 4.1 minutes",
  ]},
  { tag: "DEAL", msgs: [
    "Deal Jacket — Stateful persistence (Pillar 03): customer arrived, deal auto-loaded to associate tablet",
    "45-min close achieved at Scottsdale store — down from 3hr 14min legacy baseline",
    "Digital F&I Manager (Pillar 04): e-sign completed, delivery scheduled, deal closed in app",
    "Deal continuity: 100% state preserved — customer resumed online deal from 11pm session at 9am showroom",
  ]},
  { tag: "SERVICE", msgs: [
    "Predictive Service (Pillar 05): telematics trigger — oil life 12%, appointment auto-booked via Drive ID",
    "Service lane digital check-in: 22 vehicles processed, paper intake eliminated at Miami Gardens",
    "Video multipoint inspection sent via Drive ID mobile — customer approved $840 brake job remotely",
    "X-as-a-Service (Pillar 08): mobility swap subscription activated — household fleet updated",
  ]},
  { tag: "PRICING", msgs: [
    "Predictive Yield (Pillar 09): 14 units repriced in Pacific region — avg. days-on-lot reduced by 8 days",
    "Hub Orchestration (Pillar 10): EV repair cell capacity rebalanced — Dallas hub at 94% utilization",
    "Logistics Dispatch (Pillar 11): 3 units AI-routed to highest-clearing node (Phoenix > Dallas)",
    "Dynamic pricing engine: 1,240 price adjustments pushed to digital portal across 47 locations",
  ]},
  { tag: "F&I", msgs: [
    "Digital F&I (Pillar 04): Drive ID propensity model surfaced VSC — $1,895 attachment, customer accepted",
    "F&I personalization lift: +19.4% penetration vs. legacy baseline at Alpha Lighthouse stores",
    "Gen-AI Content (Pillar 07): personalized video walkaround generated for 38 active leads",
    "Finance product matched to household lifecycle stage via Drive ID — rate + term optimized",
  ]},
  { tag: "PDLC", msgs: [
    "Agentic PDLC: Security Mesh SAST scan — 0 critical vulnerabilities, 2 medium auto-remediated",
    "Zero-Touch Deploy: blue/green swap completed at 99.97% uptime — canary anomaly: none detected",
    "Self-Healing QA: 1,847 regression tests executed in 4m 12s — all passed, deploy approved",
    "Autonomous Synthesis: Deal Jacket API v2.4 generated from spec — 1 Squad Architect, 15 devs equivalent",
  ]},
];

const TAG_COLORS = {
  IDENTITY: "#c4b5fd",
  APPRAISAL: LIME,
  DEAL: "#7dd3fc",
  "F&I": "#fbbf24",
  SERVICE: "#86efac",
  PRICING: "#fb923c",
  PDLC: "#f9a8d4",
};

function randomFeedEntry() {
  const bucket = FEED_POOL[Math.floor(Math.random() * FEED_POOL.length)];
  const msg = bucket.msgs[Math.floor(Math.random() * bucket.msgs.length)];
  const now = new Date();
  const ts = [now.getHours(), now.getMinutes(), now.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
  return { id: `${Date.now()}-${Math.random()}`, ts, msg, tag: bucket.tag };
}

function KPICard({ icon: Icon, label, value, delta, sub, positive, index }) {
  const [flash, setFlash] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFlash(true), index * 180);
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
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded"
          style={{ background: positive ? "#deff9a18" : "#ff444418", color: positive ? LIME : "#ff7777" }}
        >
          {delta}
        </span>
      </div>
      <div className="text-2xl font-bold tracking-tight mb-1" style={{ color: "#fff", fontFamily: "'Courier New', monospace" }}>
        {value}
      </div>
      <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "#ffffff55" }}>
        {label}
      </div>
      <div className="text-xs leading-relaxed" style={{ color: "#ffffff33" }}>
        {sub}
      </div>
    </motion.div>
  );
}

export default function PegasusDashboard() {
  const [feed, setFeed] = useState(BRAIN_FEED_INITIAL);
  const [feedFlash, setFeedFlash] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFeed((prev) => {
        const entry = randomFeedEntry();
        return [entry, ...prev].slice(0, 40);
      });
      setFeedFlash(true);
      setTimeout(() => setFeedFlash(false), 120);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen" style={{ background: "#000", fontFamily: "'Courier New', monospace" }}>
      <Sidebar />
      <main className="flex-1 overflow-y-auto pb-16">
        {/* Header */}
        <div
          className="sticky top-0 z-10 px-8 py-4 flex items-center justify-between"
          style={{ background: "rgba(0,0,0,0.9)", borderBottom: "1px solid #deff9a14" }}
        >
          <div>
            <div className="text-xs uppercase tracking-widest mb-0.5" style={{ color: "#deff9a66" }}>
              PROJECT PEGASUS · EAGLEDEALER
            </div>
            <div className="text-lg font-bold tracking-wide" style={{ color: "#fff" }}>
              COGNITIVE COMMAND CENTER
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full pulse-lime" style={{ background: LIME }} />
            <span className="text-xs uppercase tracking-widest" style={{ color: LIME }}>LIVE</span>
          </div>
        </div>

        <div className="px-8 py-6 space-y-8">
          {/* Strategy headline */}
          <div
            className="rounded-lg px-5 py-4"
            style={{ background: "#deff9a08", border: "1px solid #deff9a22" }}
          >
            <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "#deff9a88" }}>
              EXECUTIVE MANDATE
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#ffffffcc" }}>
              EagleDealer's technology must transform the enterprise from a transaction-processing dealership group into{" "}
              <span style={{ color: LIME }}>America's trusted household mobility platform</span> — combining physical
              density with digital fluency and the relationship depth of a lifetime partner.
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs" style={{ color: "#ffffff55" }}>
              <span>300 Rooftops → Digital Fulfillment Nodes</span>
              <span>·</span>
              <span>Retailer 8× → Platform 15× Valuation</span>
              <span>·</span>
              <span>$150K+ Household CLV Target</span>
            </div>
          </div>

          {/* KPI Grid */}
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

          {/* Three Failure Modes */}
          <section>
            <div className="text-xs uppercase tracking-widest mb-4" style={{ color: "#ffffff33" }}>
              THE DIGITAL CEILING — 3 STRUCTURAL FAILURE MODES
            </div>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
              {[
                { stat: "$100M+", label: "Identity Silos & Lead Tax", desc: "Fragmented DMS prevents unified household view. EagleDealer re-purchases its own customers annually through paid media — a direct consequence of broken Drive ID resolution." },
                { stat: "3 Hours", label: "Friction Lag", desc: "Manual deal desks drive 3-hour average transaction times. Carvana and CarMax have established ≤45 minutes as the consumer baseline. Every hour above that destroys NPS and conversion." },
                { stat: "0%", label: "Omnichannel Deal Continuity", desc: "Deals restart from zero when customers move from digital to physical. Form completion fell 18% in Q4 2025. The Deal State dies at the dealership door." },
              ].map((f) => (
                <div
                  key={f.label}
                  className="rounded-lg p-4"
                  style={{ background: "#0a0a0a", border: "1px solid #ff444422" }}
                >
                  <div className="text-2xl font-bold mb-1" style={{ color: "#ff7777", fontFamily: "'Courier New', monospace" }}>
                    {f.stat}
                  </div>
                  <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#ff7777aa" }}>
                    {f.label}
                  </div>
                  <div className="text-xs leading-relaxed" style={{ color: "#ffffff44" }}>
                    {f.desc}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Brain Feed */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs uppercase tracking-widest" style={{ color: "#ffffff33" }}>
                LIVE BRAIN FEED — DRIVE ID + AI AGENT EVENT STREAM
              </div>
              <div
                className="text-xs px-2 py-0.5 rounded"
                style={{
                  background: feedFlash ? "#deff9a22" : "#deff9a0a",
                  color: LIME,
                  border: "1px solid #deff9a33",
                  transition: "background 0.12s",
                }}
              >
                {feed.length} EVENTS
              </div>
            </div>

            <div className="rounded-lg overflow-hidden" style={{ border: "1px solid #deff9a18", background: "#050505" }}>
              <div
                className="flex items-center gap-2 px-4 py-2"
                style={{ background: "#0a0a0a", borderBottom: "1px solid #deff9a14" }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: LIME }} />
                <span className="text-xs" style={{ color: "#deff9a77" }}>
                  pegasus-brain.stream · eagledealer-platform · real-time
                </span>
              </div>

              <div className="max-h-96 overflow-y-auto">
                <AnimatePresence initial={false}>
                  {feed.map((entry, idx) => (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-start gap-3 px-4 py-2.5"
                      style={{
                        borderBottom: "1px solid #ffffff08",
                        background: idx === 0 ? "#deff9a06" : "transparent",
                      }}
                    >
                      <span className="text-xs shrink-0 mt-0.5" style={{ color: "#ffffff33" }}>{entry.ts}</span>
                      <span
                        className="text-xs shrink-0 px-1.5 py-0.5 rounded font-bold uppercase"
                        style={{
                          background: (TAG_COLORS[entry.tag] || "#fff") + "18",
                          color: TAG_COLORS[entry.tag] || "#fff",
                          letterSpacing: "0.08em",
                          fontSize: "9px",
                        }}
                      >
                        {entry.tag}
                      </span>
                      <span className="text-xs leading-relaxed" style={{ color: "#ffffffcc" }}>{entry.msg}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
