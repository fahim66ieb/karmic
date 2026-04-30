"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, DollarSign, Zap, Activity } from "lucide-react";
import Sidebar from "./Sidebar";

const LIME = "#deff9a";

const KPI_CARDS = [
  {
    icon: DollarSign,
    label: "Appraisal Volume",
    value: "$2.4B",
    delta: "+18.3% MoM",
    positive: true,
  },
  {
    icon: Activity,
    label: "Active AI Agents",
    value: "1,247",
    delta: "+94 today",
    positive: true,
  },
  {
    icon: TrendingUp,
    label: "Avg. Deal Velocity",
    value: "4.2 days",
    delta: "-1.1 days vs last qtr",
    positive: true,
  },
  {
    icon: Zap,
    label: "Neural Inference Ops",
    value: "38.7M",
    delta: "+5.1M this week",
    positive: true,
  },
];

const BRAIN_FEED_INITIAL = [
  { id: 1, ts: "09:41:02", msg: "APPRAISER — 2023 Ford F-150 XLT appraised at $31,200", tag: "APPRAISAL" },
  { id: 2, ts: "09:41:08", msg: "PDLC AGENT — Stage 3 inspection completed: 0 defects", tag: "PDLC" },
  { id: 3, ts: "09:41:15", msg: "MARKET FEED — Wholesale index up 0.4% in Pacific NW region", tag: "MARKET" },
  { id: 4, ts: "09:41:22", msg: "APPRAISER — 2021 Tesla Model 3 LR bid: $26,800 (±$400)", tag: "APPRAISAL" },
  { id: 5, ts: "09:41:31", msg: "RISK ENGINE — Flagged VIN 1FTFW1E8XNFA12345 for title review", tag: "RISK" },
  { id: 6, ts: "09:41:40", msg: "PDLC AGENT — Reconditioning quote auto-approved: $1,840", tag: "PDLC" },
];

const FEED_POOL = [
  { tag: "APPRAISAL", msgs: [
    "2022 Toyota Camry SE appraised: $19,400",
    "2020 Honda Civic bid confirmed: $15,750 (buyer accepted)",
    "2024 Chevrolet Silverado 1500 WT: $38,900 estimate",
    "2019 BMW 3-Series: outlier price flag — manual review queued",
  ]},
  { tag: "PDLC", msgs: [
    "Stage 2 mechanical check passed: 4 vehicles",
    "Detail queue updated — 12 units scheduled for tomorrow",
    "AI photo capture session completed: 48 images processed",
    "Pre-sale inspection auto-report generated for LOT-2284",
  ]},
  { tag: "MARKET", msgs: [
    "Manheim Index: +0.2% national average this session",
    "EV wholesale values stabilizing after Q1 correction",
    "Compact SUV segment showing 3.2% demand spike",
    "Auction clearance rate: 89.4% — above 90-day average",
  ]},
  { tag: "RISK", msgs: [
    "Odometer rollback detected on VIN ending 33211 — blocked",
    "Frame damage flag: repair history conflict on 3 units",
    "Title clear confirmed on 17 incoming trades",
    "Lien check complete — 2 encumbrances resolved",
  ]},
];

function randomFeedEntry(prevId) {
  const bucket = FEED_POOL[Math.floor(Math.random() * FEED_POOL.length)];
  const msg = bucket.msgs[Math.floor(Math.random() * bucket.msgs.length)];
  const now = new Date();
  const ts = [now.getHours(), now.getMinutes(), now.getSeconds()]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  return { id: prevId + 1, ts, msg, tag: bucket.tag };
}

const TAG_COLORS = {
  APPRAISAL: "#deff9a",
  PDLC: "#7dd3fc",
  MARKET: "#c4b5fd",
  RISK: "#fca5a5",
};

function KPICard({ icon: Icon, label, value, delta, positive, index }) {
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
      className="rounded-lg p-5 relative overflow-hidden"
      style={{
        background: flash ? "#deff9a08" : "#0a0a0a",
        border: `1px solid ${flash ? "#deff9a44" : "#deff9a18"}`,
        transition: "border-color 0.15s, background 0.15s",
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="flex items-center justify-center w-9 h-9 rounded"
          style={{ background: "#deff9a14", color: LIME }}
        >
          <Icon size={18} />
        </div>
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded"
          style={{
            background: positive ? "#deff9a18" : "#ff444418",
            color: positive ? LIME : "#ff7777",
          }}
        >
          {delta}
        </span>
      </div>
      <div
        className="text-2xl font-bold tracking-tight mb-1"
        style={{ color: "#fff", fontFamily: "'Courier New', monospace" }}
      >
        {value}
      </div>
      <div className="text-xs uppercase tracking-widest" style={{ color: "#ffffff44" }}>
        {label}
      </div>
    </motion.div>
  );
}

export default function PegasusDashboard() {
  const [feed, setFeed] = useState(BRAIN_FEED_INITIAL);
  const [flash, setFlash] = useState(false);
  const feedRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setFeed((prev) => {
        const entry = randomFeedEntry(prev[prev.length - 1].id);
        const next = [entry, ...prev].slice(0, 30);
        return next;
      });
      setFlash(true);
      setTimeout(() => setFlash(false), 120);
    }, 2800);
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
              PROJECT PEGASUS
            </div>
            <div className="text-lg font-bold tracking-wide" style={{ color: "#fff" }}>
              COGNITIVE COMMAND CENTER
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full pulse-lime" style={{ background: LIME }} />
            <span className="text-xs uppercase tracking-widest" style={{ color: LIME }}>
              LIVE
            </span>
          </div>
        </div>

        <div className="px-8 py-6 space-y-8">
          {/* KPI Grid */}
          <section>
            <div className="text-xs uppercase tracking-widest mb-4" style={{ color: "#ffffff33" }}>
              KEY PERFORMANCE INDICATORS
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {KPI_CARDS.map((card, i) => (
                <KPICard key={card.label} {...card} index={i} />
              ))}
            </div>
          </section>

          {/* Brain Feed */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs uppercase tracking-widest" style={{ color: "#ffffff33" }}>
                LIVE BRAIN FEED — NEURAL EVENT STREAM
              </div>
              <div
                className="text-xs px-2 py-0.5 rounded"
                style={{
                  background: flash ? "#deff9a22" : "#deff9a0a",
                  color: LIME,
                  border: "1px solid #deff9a33",
                  transition: "background 0.12s",
                }}
              >
                {feed.length} EVENTS
              </div>
            </div>

            <div
              ref={feedRef}
              className="rounded-lg overflow-hidden"
              style={{ border: "1px solid #deff9a18", background: "#050505" }}
            >
              {/* Feed header */}
              <div
                className="flex items-center gap-2 px-4 py-2"
                style={{ background: "#0a0a0a", borderBottom: "1px solid #deff9a14" }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: LIME }} />
                <span className="text-xs" style={{ color: "#deff9a77" }}>
                  pegasus-brain.stream · real-time
                </span>
              </div>

              {/* Entries */}
              <div className="max-h-80 overflow-y-auto">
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
                      <span className="text-xs shrink-0 mt-0.5" style={{ color: "#ffffff33" }}>
                        {entry.ts}
                      </span>
                      <span
                        className="text-xs shrink-0 px-1.5 py-0.5 rounded font-bold uppercase"
                        style={{
                          background: (TAG_COLORS[entry.tag] || "#fff") + "18",
                          color: TAG_COLORS[entry.tag] || "#fff",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {entry.tag}
                      </span>
                      <span className="text-xs" style={{ color: "#ffffffcc" }}>
                        {entry.msg}
                      </span>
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
