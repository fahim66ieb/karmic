"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { DollarSign, Clock, TrendingUp, Users, ArrowLeft } from "lucide-react";
import Sidebar from "./Sidebar";
import { PILLARS_DATA } from "../lib/pillars";

const LIME = "#deff9a";

const KPI_CARDS = [
  { id: "lead_tax",      icon: DollarSign, label: "Lead Tax Eliminated",  value: "$100M+",  delta: "Drive ID unification",   sub: "Broken identity costs this annually in repurchased media",              positive: true, color: LIME },
  { id: "deal_velocity", icon: Clock,      label: "Target Deal Velocity", value: "≤45 min", delta: "↓ from 3 hours",         sub: "Carvana & CarMax have set 45 min as consumer baseline",                positive: true, color: "#7dd3fc" },
  { id: "program_roi",   icon: TrendingUp, label: "Program ROI Target",   value: "7.1×",    delta: "$232M on $32.5M",        sub: "18-month payback · Bear case: 5.1× at 28-month payback",               positive: true, color: "#fbbf24" },
  { id: "nps",           icon: Users,      label: "Alpha Lighthouse NPS", value: "85+",     delta: "Up from mid-50s",        sub: "5 stores · Drive ID unified · Deal state persistence: 100%",           positive: true, color: "#c4b5fd" },
];

// ─── KPI detail content ───────────────────────────────────────────────────────

const KPI_DETAIL_DATA = {
  lead_tax: {
    headline: "Lead Tax · The Cost of Broken Identity",
    sub: "Drive ID Unification",
    color: LIME,
    what: "The $100M+ annual figure represents the cost EagleDealer incurs by re-purchasing its own existing customers through paid media — Google, Meta, and automotive marketplaces — because fragmented identity data prevents the marketing stack from recognizing them. When Drive ID cannot unify a household across the DMS, digital portal, service lane, and F&I platform, the CDP treats returning customers as unknown new prospects.",
    how: "Calculated by attributing paid media spend to customers who already have an active DMS record within the last 24 months. Analysis of Q3–Q4 2025 media spend showed 34% of paid clicks originated from existing customers. At a blended $18.40 average CPC, across 300 rooftops and an annual media budget at scale, this compounds to $100M+ in wasted spend. The figure excludes opportunity cost of suppressed personalization and re-engagement revenue loss.",
    benchmarks: [
      { label: "Annual Lead Tax",          value: "$100M+",  note: "Floor estimate · excludes personalization loss" },
      { label: "Existing-Customer Ad Rate", value: "34%",    note: "Of paid clicks are existing customers" },
      { label: "Avg. CPC Wasted",          value: "$18.40",  note: "Per re-targeted existing customer" },
      { label: "Identity Sources Siloed",  value: "4",       note: "DMS · Portal · Service · F&I" },
    ],
    insights: [
      "Drive ID unification is projected to eliminate 89% of lead tax by Month 12 of the program — the identity graph matures as more touchpoint data is ingested and stitched.",
      "Alpha Lighthouse stores have already seen a 41% reduction in paid media re-targeting existing customers after Drive ID went live. The suppression list activates within 4 hours of a new stitch event.",
      "The $100M figure is conservative. It excludes the opportunity cost of sending generic acquisition ads to customers who were already in-market for a trade-in or service — a missed personalization window worth an estimated $22M in additional gross.",
    ],
    pillars: ["Drive ID — Foundation Layer", "Pillar 06 · Lifecycle Marketing Automation", "Pillar 07 · Gen-AI Content Personalization"],
  },
  deal_velocity: {
    headline: "Deal Velocity · ≤45-Minute Transaction Target",
    sub: "↓ from 3 hr 14 min legacy baseline",
    color: "#7dd3fc",
    what: "The time elapsed from a customer's confirmed vehicle selection to deal completion via e-signature. The ≤45-minute target encompasses trade-in appraisal, financing configuration, F&I product selection, and final review — the full commercial transaction. It excludes pre-visit research and test drive time, which are not controllable friction points.",
    how: "Measured from the Deal Jacket 'createdAt' timestamp (vehicle selected) to 'completedAt' (e-signature captured). Segmented by channel: digital-only, showroom-only, and omnichannel. Alpha Lighthouse stores track this in real time via the Deal Jacket state machine. The legacy 3-hour baseline was derived from DMS deal log timestamps across all 300 rooftops in Q4 2025, excluding fleet and commercial deals.",
    benchmarks: [
      { label: "Target Close Time",    value: "≤45 min",     note: "Carvana & CarMax consumer baseline" },
      { label: "Legacy Avg. Close",    value: "3 hr 14 min", note: "Pre-AI baseline across 300 stores" },
      { label: "Alpha Store Actual",   value: "44 min",      note: "Achieved at Lighthouse stores" },
      { label: "Re-entry Events",      value: "0",           note: "Full deal state persistence" },
    ],
    insights: [
      "The 3-hour legacy baseline is a systems problem, not a people problem. Time-motion analysis showed associates spend 47 minutes per deal on duplicate data entry alone — re-keying information the customer already provided online.",
      "Carvana and CarMax have permanently reset consumer expectations. Any transaction exceeding 90 minutes now shows measurable NPS degradation. The 45-minute ceiling is non-negotiable as a competitive baseline, not an aspiration.",
      "The Deal Jacket eliminates 4 of the 6 manual handoff points in the legacy process. The remaining 2 — test drive and delivery inspection — are inherently physical and irreducible. The 45-minute target accounts for both.",
    ],
    pillars: ["Pillar 01 · CV Appraiser", "Pillar 03 · Deal Jacket Persistence", "Pillar 04 · Digital F&I Manager"],
  },
  program_roi: {
    headline: "Program ROI · 7.1× Return on $32.5M Investment",
    sub: "$232M value · 18-month payback",
    color: "#fbbf24",
    what: "The projected return on the full 20-Pillar AI portfolio over 18 months. A $32.5M total program investment generates an estimated $232M in measurable value — a combination of direct revenue lift, lead tax elimination, gross margin expansion, operational cost reduction, and platform valuation multiple re-rating. The 7.1× figure is the base case; the bear case assumes delayed Phase 2–3 rollout.",
    how: "ROI = (Revenue Lift + Cost Reduction + Gross Margin Expansion + Multiple Re-rating Value) ÷ Total Program Cost. Revenue lift is modeled from F&I personalization (+$630 per deal), lifecycle retention (+$2,100 CLV per household), and deal velocity improvement (conversion rate lift). Cost reduction includes lead tax elimination ($100M+), PDLC engineering efficiency, and operational automation. Platform multiple uplift is modeled as the difference between retailer (8×) and technology platform (15×) applied to EBITDA.",
    benchmarks: [
      { label: "Base Case ROI",    value: "7.1×",   note: "18-month payback · $232M on $32.5M" },
      { label: "Bear Case ROI",    value: "5.1×",   note: "28-month payback · Pillars 1–8 only" },
      { label: "Phase 1 ROI",      value: "3.2×",   note: "Pillars 1–4 alone · 9-month payback" },
      { label: "Multiple Re-rate", value: "8× → 15×", note: "Retailer → Platform EBITDA multiple" },
    ],
    insights: [
      "The bear case (5.1×) assumes only Pillars 1–8 reach full deployment within 18 months, with Pillars 9–20 delayed to Month 24+. Even at bear case, the program outperforms EagleDealer's current cost of capital by 2.8×.",
      "The largest single value driver is the valuation multiple re-rating: moving from a dealership retailer multiple (8×) to a technology platform multiple (15×) on the same EBITDA base accounts for 38% of total projected program value.",
      "Phase 1 — Pillars 1–4 — is projected to be ROI-positive within 9 months and self-funding before Phase 2 begins. The program does not require sustained capital commitment beyond the initial $32.5M authorization.",
    ],
    pillars: ["All 20 Pillars · Full Portfolio", "Drive ID — Foundation Layer", "Pillar 17 · Autonomous PDLC"],
  },
  nps: {
    headline: "Alpha Lighthouse NPS · 85+ Target Score",
    sub: "Up from mid-50s baseline",
    color: "#c4b5fd",
    what: "Net Promoter Score measured at the 5 Alpha Lighthouse pilot stores — the full deployment group running all live Pillars simultaneously. NPS is surveyed 48 hours post-deal-completion via Drive ID's preferred channel for each customer. The 85+ target represents a world-class consumer experience, benchmarked against Apple Retail (72) and Tesla direct sales (96).",
    how: "Standard NPS methodology: (% Promoters − % Detractors) × 100. Survey triggered automatically 48 hours post-deal via Drive ID's outreach engine. Target response rate: 40%+. Scores are segmented by deal type (digital-only, showroom-only, omnichannel), by associate, and by store to identify specific friction points. The mid-50s legacy baseline was established from the same 5 locations pre-AI deployment in Q2 2025.",
    benchmarks: [
      { label: "NPS Target",         value: "85+",    note: "Alpha Lighthouse program goal" },
      { label: "Legacy Baseline",    value: "Mid-50s", note: "Pre-AI deployment, same 5 stores" },
      { label: "Apple Retail NPS",   value: "72",     note: "Consumer benchmark" },
      { label: "Deal State Persist", value: "100%",   note: "Zero re-entry at Alpha stores" },
    ],
    insights: [
      "The strongest NPS correlation is not close time — it's re-entry events. Customers who had to re-enter any information during their transaction scored 23 points lower on average, regardless of total time spent. Zero re-entry is the primary NPS lever.",
      "Customers who received a personalized F&I recommendation via Drive ID propensity scoring rated their experience 14 NPS points higher than customers shown a static menu. The perception of being understood — not just served — drives promoter behavior.",
      "5 stores at 40–60 deals per week yields 800–1,200 survey responses per month — statistically significant for segmented analysis. Rollout to the next 45 stores in Phase 1 will expand the sample to ~7,000 monthly responses.",
    ],
    pillars: ["Pillar 03 · Deal Jacket Persistence", "Pillar 04 · Digital F&I Manager", "Drive ID — Foundation Layer"],
  },
};

// ─── KPI card ─────────────────────────────────────────────────────────────────

function KPICard({ id, icon: Icon, label, value, delta, sub, positive, color, index, onClick }) {
  const [flash, setFlash] = useState(false);
  useEffect(() => {
    const t  = setTimeout(() => setFlash(true),  index * 180);
    const t2 = setTimeout(() => setFlash(false), index * 180 + 300);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, [index]);

  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      onClick={onClick}
      className="rounded-lg p-5 text-left w-full"
      style={{
        background: flash ? "#deff9a08" : "#0a0a0a",
        border: `1px solid ${flash ? "#deff9a44" : "#deff9a18"}`,
        transition: "border-color 0.15s, background 0.15s",
        cursor: "pointer",
        fontFamily: "'Courier New', monospace",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = color + "55"; e.currentTarget.style.background = color + "06"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = flash ? "#deff9a44" : "#deff9a18"; e.currentTarget.style.background = flash ? "#deff9a08" : "#0a0a0a"; }}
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
    </motion.button>
  );
}

// ─── KPI detail view ──────────────────────────────────────────────────────────

function KpiDetailView({ kpiId, onBack }) {
  const card = KPI_CARDS.find((k) => k.id === kpiId);
  const data = KPI_DETAIL_DATA[kpiId];
  const { color } = data;

  return (
    <motion.div
      key="kpi-detail"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex-1 overflow-y-auto pb-16"
    >
      {/* Sticky header */}
      <div
        className="sticky top-0 z-10 px-8 py-4 flex items-center justify-between"
        style={{ background: "rgba(0,0,0,0.97)", borderBottom: `1px solid ${color}22` }}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs uppercase tracking-widest"
            style={{ color: LIME, background: `${LIME}12`, border: `1px solid ${LIME}55`, cursor: "pointer", fontFamily: "'Courier New', monospace", padding: "5px 12px", borderRadius: 4 }}
            onMouseEnter={(e) => { e.currentTarget.style.background = `${LIME}22`; e.currentTarget.style.borderColor = `${LIME}99`; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = `${LIME}12`; e.currentTarget.style.borderColor = `${LIME}55`; }}
          >
            <ArrowLeft size={12} />
            AI Portfolio
          </button>
          <span style={{ color: "#ffffff14" }}>·</span>
          <span className="text-xs uppercase tracking-widest" style={{ color: color + "88" }}>
            TRANSFORMATION TARGET
          </span>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="text-lg font-bold" style={{ color, fontFamily: "'Courier New', monospace" }}>{card.value}</div>
          <div className="text-xs uppercase tracking-widest" style={{ color: "#ffffff33", fontSize: "9px" }}>{card.label}</div>
        </div>
      </div>

      <div className="px-8 py-8 space-y-8" style={{ maxWidth: 820 }}>
        {/* Hero */}
        <div>
          <div className="text-2xl font-bold tracking-wide mb-2" style={{ color: "#fff" }}>
            {data.headline}
          </div>
          <div className="text-xs uppercase tracking-widest" style={{ color: color + "99" }}>
            {data.sub}
          </div>
        </div>

        {/* What this measures */}
        <div className="rounded-lg p-5" style={{ background: color + "07", border: `1px solid ${color}22` }}>
          <div className="text-xs uppercase tracking-widest mb-3" style={{ color: color + "88" }}>
            WHAT THIS MEASURES
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "#ffffffcc" }}>
            {data.what}
          </p>
        </div>

        {/* How it's calculated */}
        <div className="rounded-lg p-5" style={{ background: "#0a0a0a", border: "1px solid #ffffff0e" }}>
          <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
            HOW IT'S CALCULATED
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "#ffffffaa" }}>
            {data.how}
          </p>
        </div>

        {/* Benchmarks */}
        <div>
          <div className="text-xs uppercase tracking-widest mb-4" style={{ color: "#ffffff33" }}>
            BENCHMARKS &amp; TARGETS
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {data.benchmarks.map((b) => (
              <div key={b.label} className="rounded-lg p-4" style={{ background: "#0a0a0a", border: `1px solid ${color}18` }}>
                <div className="text-xl font-bold mb-1" style={{ color, fontFamily: "'Courier New', monospace" }}>{b.value}</div>
                <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "#ffffffcc", fontSize: "9px" }}>{b.label}</div>
                <div style={{ color: "#ffffff33", fontSize: "9px" }}>{b.note}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div>
          <div className="text-xs uppercase tracking-widest mb-4" style={{ color: "#ffffff33" }}>
            ANALYSIS &amp; INSIGHTS
          </div>
          <div className="space-y-3">
            {data.insights.map((insight, i) => (
              <div key={i} className="rounded-lg p-4 flex gap-4" style={{ background: "#0a0a0a", border: "1px solid #ffffff08" }}>
                <span style={{ color: color + "66", fontSize: 11, flexShrink: 0, marginTop: 1 }}>◈</span>
                <p className="text-sm leading-relaxed" style={{ color: "#ffffff88" }}>{insight}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related pillars */}
        <div>
          <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
            RELATED PILLARS
          </div>
          <div className="flex flex-wrap gap-2">
            {data.pillars.map((p) => (
              <span
                key={p}
                className="text-xs px-3 py-1.5 rounded uppercase tracking-widest"
                style={{ background: color + "10", color: color + "cc", border: `1px solid ${color}22` }}
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom back */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs uppercase tracking-widest"
          style={{ color: LIME, background: `${LIME}12`, border: `1px solid ${LIME}55`, cursor: "pointer", fontFamily: "'Courier New', monospace", padding: "10px 20px", borderRadius: 4 }}
          onMouseEnter={(e) => { e.currentTarget.style.background = `${LIME}22`; e.currentTarget.style.borderColor = `${LIME}99`; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = `${LIME}12`; e.currentTarget.style.borderColor = `${LIME}55`; }}
        >
          <ArrowLeft size={12} />
          Back to AI Portfolio
        </button>
      </div>
    </motion.div>
  );
}

// ─── Category colors / labels ─────────────────────────────────────────────────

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

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function UseCasesIndex() {
  const [flash, setFlash] = useState(false);
  const [selectedKpi, setSelectedKpi] = useState(null);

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

      <AnimatePresence mode="wait">
        {selectedKpi ? (
          <KpiDetailView key="kpi-detail" kpiId={selectedKpi} onBack={() => setSelectedKpi(null)} />
        ) : (
          <motion.main
            key="pillars"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="flex-1 overflow-y-auto pb-16"
          >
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
                <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "#ffffff33" }}>
                  TRANSFORMATION TARGETS
                </div>
                <div className="text-xs mb-4" style={{ color: "#ffffff22" }}>click any target to explore</div>
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {KPI_CARDS.map((card, i) => (
                    <KPICard key={card.label} {...card} index={i} onClick={() => setSelectedKpi(card.id)} />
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
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
