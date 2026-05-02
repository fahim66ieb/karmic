"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Sidebar from "./Sidebar";

const LIME = "#deff9a";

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

// ─── Live KPI definitions ─────────────────────────────────────────────────────

const KPI_DEFS = [
  {
    id: "identities",
    label: "Identities Resolved",
    sub: "Drive ID stitching events",
    tag: "IDENTITY",
    color: "#c4b5fd",
    seed: 47832,
    inc: () => Math.floor(Math.random() * 3) + 1,
    fmt: (v) => v.toLocaleString(),
    fmtDelta: (d) => `+${d}`,
  },
  {
    id: "appraisals",
    label: "Appraisal Volume",
    sub: "Bindable offer value today",
    tag: "APPRAISAL",
    color: LIME,
    seed: 2840000,
    inc: () => Math.floor(Math.random() * 35000) + 22000,
    fmt: (v) => `$${(v / 1000000).toFixed(2)}M`,
    fmtDelta: (d) => `+$${Math.round(d / 1000)}K`,
  },
  {
    id: "deals",
    label: "Deals Closed",
    sub: "Stateful deal jackets today",
    tag: "DEAL",
    color: "#7dd3fc",
    seed: 318,
    inc: () => 1,
    fmt: (v) => v.toLocaleString(),
    fmtDelta: () => "+1",
  },
  {
    id: "fi",
    label: "F&I Revenue",
    sub: "Product attachment revenue",
    tag: "F&I",
    color: "#fbbf24",
    seed: 602400,
    inc: () => Math.floor(Math.random() * 2000) + 800,
    fmt: (v) => `$${Math.round(v / 1000)}K`,
    fmtDelta: (d) => `+$${d.toLocaleString()}`,
  },
  {
    id: "repriced",
    label: "Units Repriced",
    sub: "Yield optimization events",
    tag: "PRICING",
    color: "#fb923c",
    seed: 1240,
    inc: () => Math.floor(Math.random() * 8) + 3,
    fmt: (v) => v.toLocaleString(),
    fmtDelta: (d) => `+${d}`,
  },
];

function buildInitialKpis() {
  return Object.fromEntries(KPI_DEFS.map((k) => [k.id, { value: k.seed, delta: null, flash: false }]));
}

function KpiCard({ def, state, onClick }) {
  return (
    <button
      onClick={onClick}
      className="rounded-lg p-4 flex flex-col gap-2 text-left w-full"
      style={{
        background: state.flash ? def.color + "0e" : "#080808",
        border: `1px solid ${state.flash ? def.color + "44" : def.color + "18"}`,
        transition: "background 0.2s, border-color 0.2s",
        minWidth: 0,
        cursor: "pointer",
        fontFamily: "'Courier New', monospace",
      }}
      onMouseEnter={(e) => { if (!state.flash) e.currentTarget.style.borderColor = def.color + "55"; }}
      onMouseLeave={(e) => { if (!state.flash) e.currentTarget.style.borderColor = def.color + "18"; }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs uppercase tracking-widest truncate" style={{ color: def.color + "88", fontSize: "9px" }}>
          {def.sub}
        </span>
        <AnimatePresence mode="wait">
          {state.delta !== null && (
            <motion.span
              key={state.delta + Math.random()}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-xs shrink-0 font-bold"
              style={{ color: def.color, fontSize: "9px" }}
            >
              {def.fmtDelta(state.delta)}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <div
        className="text-2xl font-bold tracking-tight"
        style={{ color: state.flash ? def.color : "#fff", fontFamily: "'Courier New', monospace", transition: "color 0.2s" }}
      >
        {def.fmt(state.value)}
      </div>
      <div className="text-xs uppercase tracking-widest" style={{ color: "#ffffff33", fontSize: "9px" }}>
        {def.label}
      </div>
    </button>
  );
}

// ─── Event detail data ─────────────────────────────────────────────────────────

const TAG_DETAILS = {
  IDENTITY: {
    system: "Drive ID · Identity Resolution Engine",
    pillarRef: "Foundation Layer · Prerequisite to all 20 Pillars",
    description:
      "Drive ID is EagleDealer's unified household identity graph. It resolves customer identity across every touchpoint — digital portal, DMS, service lane, F&I platform, and telematics — into a single persistent record. Without Drive ID, the enterprise repurchases its own customers through paid media, destroys NPS through repetitive re-entry, and loses deal continuity at the showroom door.",
    whatHappened:
      "An identity stitching event fired, linking a VIN and household profile across previously disconnected data sources. The record is now enriched and available for personalization across all downstream Pillars.",
    metrics: [
      { label: "Identity Match Rate", value: "94.2%" },
      { label: "Annual Lead Tax Saved", value: "$100M+" },
      { label: "Touchpoints Unified", value: "4" },
      { label: "Households Resolved", value: "1.2M+" },
    ],
    status: "LIVE · Alpha Lighthouse",
    link: null,
  },
  APPRAISAL: {
    system: "CV Appraiser · AI Trade-In Valuation",
    pillarRef: "Pillar 01 · Transactional",
    description:
      "The CV Appraiser eliminates the appraisal desk as a friction point. Using computer vision, market comp data, and condition scoring, it produces a bindable offer in under 5 minutes — matching Carvana's consumer benchmark. Every accepted offer writes directly into the Deal Jacket, preserving deal state with zero re-entry.",
    whatHappened:
      "A computer vision appraisal completed and a bindable offer was generated. The offer is held for 7 days and can be accepted into the Deal Jacket from any channel — online, showroom, or service lane.",
    metrics: [
      { label: "Avg. Appraisal Time", value: "4.1 min" },
      { label: "Bindable Offer Accuracy", value: "93.1%" },
      { label: "Appraisals This Hour", value: "12" },
      { label: "Carvana Parity", value: "≤5 min ✓" },
    ],
    status: "LIVE · Alpha Lighthouse",
    link: "/use-cases/appraiser",
  },
  DEAL: {
    system: "Deal Jacket · Stateful Transaction Engine",
    pillarRef: "Pillar 03 · Transactional",
    description:
      "The Deal Jacket is a persistent, omnichannel deal container. A customer who configures a deal online at 11pm can walk into any EagleDealer store the next morning and have their deal auto-loaded to an associate's tablet — zero re-entry, full continuity. Deal state spans vehicle selection, trade-in, financing, F&I products, and final review.",
    whatHappened:
      "A deal state persistence event fired. A digital deal was successfully handed off to the showroom, confirming that the omnichannel continuity layer is operating correctly at this location.",
    metrics: [
      { label: "Deal State Persistence", value: "100%" },
      { label: "Avg. Close Time", value: "45 min" },
      { label: "Legacy Baseline", value: "3 hr 14 min" },
      { label: "Re-entry Events", value: "0" },
    ],
    status: "LIVE · Alpha Lighthouse",
    link: "/deal-jacket",
  },
  "F&I": {
    system: "Digital F&I Manager · Personalized Product Engine",
    pillarRef: "Pillar 04 · Transactional",
    description:
      "The Digital F&I Manager uses Drive ID propensity models to surface the right protection products to the right customer at the right moment. Instead of a spray-and-pray menu presentation, each customer sees a ranked, personalized set of products with AI-generated rationale — driving attachment rates above 40% vs. a legacy baseline of 22%.",
    whatHappened:
      "A personalization event fired. The F&I engine read the customer's Drive ID profile, scored their propensity for each product category, and surfaced a ranked recommendation. The customer accepted, contributing to above-baseline penetration at this location.",
    metrics: [
      { label: "F&I Penetration Lift", value: "+19.4%" },
      { label: "VSC Attach Rate", value: "38.2%" },
      { label: "GAP Attach Rate", value: "41.7%" },
      { label: "Per-Unit F&I Gross", value: "+$312" },
    ],
    status: "LIVE · Alpha Lighthouse",
    link: "/use-cases/deal-jacket",
  },
  SERVICE: {
    system: "Predictive Service · Telematics-Driven Retention",
    pillarRef: "Pillar 05 · Lifecycle",
    description:
      "Predictive Service turns vehicle telematics into proactive service outreach. When OBD-II or OEM telematics data signals an upcoming maintenance need, the system auto-queues a personalized outreach via the customer's preferred channel — SMS, email, or in-app — and offers to auto-book an appointment. Lifetime service revenue per household is the primary KPI.",
    whatHappened:
      "A telematics threshold was crossed on a vehicle in the Lopez household fleet. The system generated a service outreach event, queued the appropriate message, and updated the household's service schedule in Drive ID.",
    metrics: [
      { label: "Telematics Coverage", value: "68% of fleet" },
      { label: "Outreach Conversion", value: "34.1%" },
      { label: "Avg. RO Revenue Lift", value: "+$180" },
      { label: "Paper Intake Eliminated", value: "22 stores" },
    ],
    status: "PHASE 1 · Rollout",
    link: null,
  },
  PRICING: {
    system: "Predictive Yield · Inventory Pricing AI",
    pillarRef: "Pillar 09 · Operational",
    description:
      "Predictive Yield monitors every unit's aging, regional demand signals, competitive pricing, and margin floor in real time. When a vehicle exceeds its target days-on-lot threshold, the engine generates a repricing recommendation — or executes it autonomously within approved guardrails — to accelerate turn and protect gross.",
    whatHappened:
      "A yield optimization event fired. The pricing engine identified aged inventory, computed an optimal price adjustment within approved guardrails, and pushed the update to the digital portal and DMS. Days-on-lot projection was revised downward.",
    metrics: [
      { label: "Units Repriced Today", value: "1,240" },
      { label: "Avg. Days-on-Lot ↓", value: "−8 days" },
      { label: "Gross Margin Preserved", value: "97.3%" },
      { label: "Locations Active", value: "47" },
    ],
    status: "PHASE 1 · Rollout",
    link: null,
  },
  PDLC: {
    system: "Autonomous PDLC · AI-Native Engineering",
    pillarRef: "Pillar 17 · Innovation",
    description:
      "The Agentic Product Development Lifecycle replaces manual code generation, QA, and deployment pipelines with an AI-native engineering loop. A Squad Architect defines the spec; autonomous agents synthesize code, run Self-Healing QA, execute Security Mesh SAST scans, and perform Zero-Touch blue/green deploys — all within a single orchestrated workflow.",
    whatHappened:
      "An autonomous engineering cycle completed. Code was synthesized from spec, all regression tests passed, no security vulnerabilities were introduced, and a canary deploy went live with no anomalies detected. Engineering throughput equivalent to 15 engineers was achieved by a 1-person team.",
    metrics: [
      { label: "Regression Tests / Run", value: "1,847" },
      { label: "QA Execution Time", value: "4m 12s" },
      { label: "Critical Vulns Found", value: "0" },
      { label: "Deploy Uptime", value: "99.97%" },
    ],
    status: "PHASE 2 · Pilot",
    link: null,
  },
};

// ─── KPI detail page data ─────────────────────────────────────────────────────

const KPI_PAGE_DATA = {
  identities: {
    headline: "Drive ID · Household Identity Resolution",
    pillarRef: "Foundation Layer · Prerequisite to All 20 Pillars",
    status: "LIVE · Alpha Lighthouse",
    color: "#c4b5fd",
    what: "Counts every successful household identity resolution performed by Drive ID since midnight. Each event represents the system successfully linking a customer record across two or more previously disconnected data sources — DMS, digital portal, service history, F&I platform, or telematics — into a single, persistent household graph node.",
    how: "When a customer interacts with any EagleDealer touchpoint, Drive ID attempts to match their identifier (email, phone hash, VIN, or cookie) against the household graph using a tri-signal matching algorithm. A stitch is counted only when confidence exceeds 91.4% and at least two independent signals corroborate the match. Ambiguous records are flagged for manual review and excluded from this count.",
    benchmarks: [
      { label: "Match Rate", value: "94.2%", note: "vs. 67% industry avg" },
      { label: "Annual Lead Tax Saved", value: "$100M+", note: "Eliminating re-purchased media" },
      { label: "Touchpoints Unified", value: "4", note: "Portal · DMS · Service · F&I" },
      { label: "Household Graph Size", value: "1.2M+", note: "Active records" },
    ],
    trend: {
      label: "Stitching Events Per Hour (Last 8 Hours)",
      hours: ["02:00","03:00","04:00","05:00","06:00","07:00","08:00","09:00"],
      values: [412, 387, 445, 523, 618, 701, 689, 742],
    },
    insights: [
      "Morning service lane check-ins (06:00–09:00) drive the highest match volume — VINs arriving at the lane are cross-referenced against household records in real time.",
      "Evening peaks (18:00–21:00) are driven by digital portal sessions. Customers configuring deals online trigger household enrichment before they ever visit a store.",
      "Generational succession events (parent → child vehicle handoff) account for 8.3% of all stitches and are a leading indicator of multi-vehicle household growth.",
    ],
    link: null,
  },
  appraisals: {
    headline: "CV Appraiser · Bindable Offer Volume",
    pillarRef: "Pillar 01 · Transactional",
    status: "LIVE · Alpha Lighthouse",
    color: LIME,
    what: "Running total dollar value of all bindable trade-in offers issued by the CV Appraiser since midnight. Each event represents a completed 360° AI appraisal that produced a guaranteed, time-locked offer the customer can accept at any channel — online, service lane, or showroom — within 7 days.",
    how: "CV Appraiser ingests vehicle photos, OBD-II data, Carfax pull, and live wholesale auction comp feeds to compute a base value. A condition score (1–5) adjusts the base up or down. The final bindable offer is set at the 40th percentile of the comp distribution — competitive with Carvana and CarMax while preserving enough margin for reconditioning and profit. Accepted offers are written directly into the Deal Jacket with zero re-entry.",
    benchmarks: [
      { label: "Avg. Bindable Offer", value: "$28,400", note: "vs. $26,100 desk avg" },
      { label: "Avg. Appraisal Time", value: "4.1 min", note: "Carvana benchmark: ≤5 min ✓" },
      { label: "Offer Accuracy", value: "93.1%", note: "Within $400 of auction result" },
      { label: "7-Day Accept Rate", value: "61.4%", note: "Up from 38% at desk" },
    ],
    trend: {
      label: "Appraisal Volume Per Hour, $ (Last 8 Hours)",
      hours: ["02:00","03:00","04:00","05:00","06:00","07:00","08:00","09:00"],
      values: [284000, 312000, 298000, 341000, 388000, 402000, 371000, 423000],
    },
    insights: [
      "Saturday morning is the highest-volume appraisal window — customers arrive pre-researched and expect an instant offer before committing to a sales conversation.",
      "EV trade-ins carry 14% higher avg offer values and complete 22 seconds faster on average, as condition scoring is more objective without mechanical inspection variables.",
      "Offers accepted online and carried into the showroom Deal Jacket close at 2.1× the rate of walk-in appraisals — pre-commitment converts.",
    ],
    link: "/use-cases/appraiser",
  },
  deals: {
    headline: "Deal Jacket · Stateful Deals Closed",
    pillarRef: "Pillar 03 · Transactional",
    status: "LIVE · Alpha Lighthouse",
    color: "#7dd3fc",
    what: "Count of deal jackets that reached 'complete' status today. Each represents a customer who traversed the full deal funnel — vehicle selection, trade-in appraisal, financing, F&I products, and e-signature — without restarting at any channel transition. A single deal may span multiple days and sessions but is counted once at final completion.",
    how: "A deal is recorded as closed when the DealJacket store status transitions to 'complete' and a Digital F&I e-signature is captured. The deal ID ties together every prior session, channel, and associate interaction. Channel attribution (digital-only, showroom-only, omnichannel) is recorded separately. Deals abandoned after vehicle selection but before finance are tracked as 'stalled' and targeted for re-engagement via Drive ID outreach.",
    benchmarks: [
      { label: "Avg. Close Time", value: "45 min", note: "Down from 3 hr 14 min" },
      { label: "Deal State Persistence", value: "100%", note: "Zero re-entry events" },
      { label: "NPS at Close", value: "85+", note: "Up from mid-50s baseline" },
      { label: "Omnichannel Deal Share", value: "43%", note: "Digital start → showroom close" },
    ],
    trend: {
      label: "Deals Closed Per Hour (Last 8 Hours)",
      hours: ["02:00","03:00","04:00","05:00","06:00","07:00","08:00","09:00"],
      values: [8, 11, 7, 14, 29, 38, 41, 52],
    },
    insights: [
      "The 45-minute close time is the consumer baseline set by Carvana and CarMax. EagleDealer Alpha stores now consistently match it — the deal desk as a friction point has been eliminated.",
      "Omnichannel deals (digital start, showroom close) show a 31% higher F&I attachment rate. Customers who pre-configured online arrive with higher intent and accept personalized products at nearly double the rate.",
      "Deals that stall at the finance step are 68% recoverable via a same-day Drive ID re-engagement message. Re-engaged deals close at 44 minutes on average — 1 minute faster than fresh starts.",
    ],
    link: "/deal-jacket",
  },
  fi: {
    headline: "Digital F&I Manager · Attachment Revenue",
    pillarRef: "Pillar 04 · Transactional",
    status: "LIVE · Alpha Lighthouse",
    color: "#fbbf24",
    what: "Cumulative F&I product attachment revenue generated by the Drive ID propensity engine today. Includes extended warranty (VSC), GAP, paint & fabric protection, tire & wheel, and key replacement — each surfaced via AI ranking rather than a static menu presentation.",
    how: "At the F&I step, Drive ID enriches the session with household lifecycle signals: vehicle age, equity position, service history, mileage patterns, and prior product acceptance behavior. A gradient-boosted propensity model ranks all 5 products by likelihood of acceptance for this specific customer. The top 2 products are presented with AI-generated rationale. The model was trained on 18 months of transaction data across Alpha Lighthouse stores and is retrained weekly.",
    benchmarks: [
      { label: "F&I Penetration Lift", value: "+19.4%", note: "vs. static menu baseline" },
      { label: "Avg. Per-Deal F&I", value: "$1,895", note: "Up from $1,265 legacy" },
      { label: "VSC Attach Rate", value: "38.2%", note: "Industry avg: 24.1%" },
      { label: "GAP Attach Rate", value: "41.7%", note: "Industry avg: 27.8%" },
    ],
    trend: {
      label: "F&I Revenue Per Hour, $ (Last 8 Hours)",
      hours: ["02:00","03:00","04:00","05:00","06:00","07:00","08:00","09:00"],
      values: [51200, 48800, 61400, 55700, 68300, 72100, 65800, 79400],
    },
    insights: [
      "The propensity model's highest-confidence predictions are for GAP on financed deals with LTV > 105%. These customers accept GAP at a 71% rate — nearly 3× the static menu baseline.",
      "Customers who accepted a VSC are 2.4× more likely to return to an EagleDealer service lane for repairs. F&I products are a lifecycle retention tool, not just a one-time gross contributor.",
      "The AI explanation ('based on your driving patterns and this vehicle's service history, we recommend…') increases acceptance by 18% vs. presenting the same product without context.",
    ],
    link: "/use-cases/deal-jacket",
  },
  repriced: {
    headline: "Predictive Yield · Units Repriced by AI",
    pillarRef: "Pillar 09 · Operational",
    status: "PHASE 1 · Rollout",
    color: "#fb923c",
    what: "Total inventory units that have had their retail price adjusted by the Predictive Yield AI today. Each adjustment was computed against live competitive comps, days-on-lot velocity, regional demand signals, and the unit's absolute margin floor. The goal is to keep every unit within 2.3% of market-clearing price at all times.",
    how: "The engine runs a full inventory sweep every 90 minutes. For each unit, it pulls real-time competitor pricing within a 25-mile radius, calculates the unit's days-on-lot trajectory against its target turn rate, and checks regional demand using 30-day search and engagement data. Adjustments within ±$500 of the approved band execute autonomously. Moves outside that band generate a manager notification and require one-click approval. All changes are pushed simultaneously to the digital portal, OEM feeds, and DMS.",
    benchmarks: [
      { label: "Avg. Days-on-Lot Reduction", value: "−8 days", note: "Per repriced unit" },
      { label: "Gross Margin Preserved", value: "97.3%", note: "vs. 91.1% manual repricing" },
      { label: "Price Adjustment Range", value: "$150–$1,200", note: "Auto-approved band" },
      { label: "Locations Active", value: "47", note: "Of 300 rooftops (Phase 1)" },
    ],
    trend: {
      label: "Units Repriced Per Hour (Last 8 Hours)",
      hours: ["02:00","03:00","04:00","05:00","06:00","07:00","08:00","09:00"],
      values: [98, 112, 134, 142, 159, 148, 167, 182],
    },
    insights: [
      "The 02:00–04:00 window sees the highest autonomous repricing activity — the overnight sweep runs with minimal manager interruptions and clears the most aged inventory before the morning sales session.",
      "EV inventory benefits disproportionately from Predictive Yield. Tax credit eligibility cliffs create sharp demand swings that manual pricing desks cannot track at speed; the AI adjusts within 12 minutes of a comp change.",
      "Stores on Predictive Yield are averaging 8 fewer days on lot per unit. At the current inventory level, that compounds to $4.2M in freed floor plan capital annually across the 47 active locations.",
    ],
    link: null,
  },
};

// ─── Trend chart ──────────────────────────────────────────────────────────────

function TrendChart({ trend, color }) {
  const max = Math.max(...trend.values);
  const last = trend.values.length - 1;
  return (
    <div>
      <div className="text-xs uppercase tracking-widest mb-4" style={{ color: "#ffffff33" }}>
        {trend.label}
      </div>
      <div className="flex items-end gap-1.5" style={{ height: 88 }}>
        {trend.values.map((v, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
            <div
              style={{
                width: "100%",
                height: `${Math.max(4, Math.round((v / max) * 100))}%`,
                background: i === last ? color : color + "40",
                borderRadius: "2px 2px 0 0",
                transition: "height 0.3s",
              }}
            />
            <span style={{ fontSize: 8, color: "#ffffff22", letterSpacing: "0.04em", fontFamily: "'Courier New', monospace" }}>
              {trend.hours[i]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── KPI detail page ──────────────────────────────────────────────────────────

function KpiDetailPage({ kpiId, liveState, onBack }) {
  const def  = KPI_DEFS.find((k) => k.id === kpiId);
  const data = KPI_PAGE_DATA[kpiId];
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
        style={{ background: "rgba(0,0,0,0.97)", borderBottom: `1px solid ${color}18` }}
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
            Command Center
          </button>
          <span style={{ color: "#ffffff14" }}>·</span>
          <span className="text-xs uppercase tracking-widest" style={{ color: color + "99" }}>
            {data.pillarRef}
          </span>
        </div>
        {/* Live value in header */}
        <div className="text-right">
          <div
            className="text-lg font-bold tracking-tight"
            style={{ color: liveState.flash ? color : "#fff", fontFamily: "'Courier New', monospace", transition: "color 0.2s" }}
          >
            {def.fmt(liveState.value)}
          </div>
          <div className="text-xs uppercase tracking-widest" style={{ color: "#ffffff33", fontSize: "9px" }}>
            LIVE · {def.label}
          </div>
        </div>
      </div>

      <div className="px-8 py-8 space-y-8" style={{ maxWidth: 820 }}>
        {/* Hero */}
        <div>
          <div className="text-2xl font-bold tracking-wide mb-1" style={{ color: "#fff" }}>
            {data.headline}
          </div>
          <div
            className="text-xs px-2 py-1 rounded inline-block uppercase tracking-widest mt-2"
            style={{ background: color + "14", color, border: `1px solid ${color}33` }}
          >
            {data.status}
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
              <div
                key={b.label}
                className="rounded-lg p-4"
                style={{ background: "#0a0a0a", border: `1px solid ${color}18` }}
              >
                <div className="text-xl font-bold mb-1" style={{ color, fontFamily: "'Courier New', monospace" }}>
                  {b.value}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "#ffffffcc", fontSize: "9px" }}>
                  {b.label}
                </div>
                <div style={{ color: "#ffffff33", fontSize: "9px" }}>{b.note}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Trend chart */}
        <div className="rounded-lg p-5" style={{ background: "#0a0a0a", border: "1px solid #ffffff0e" }}>
          <TrendChart trend={data.trend} color={color} />
        </div>

        {/* Insights */}
        <div>
          <div className="text-xs uppercase tracking-widest mb-4" style={{ color: "#ffffff33" }}>
            TRENDS &amp; INSIGHTS
          </div>
          <div className="space-y-3">
            {data.insights.map((insight, i) => (
              <div
                key={i}
                className="rounded-lg p-4 flex gap-4"
                style={{ background: "#0a0a0a", border: "1px solid #ffffff08" }}
              >
                <span style={{ color: color + "66", fontSize: 11, flexShrink: 0, marginTop: 1 }}>◈</span>
                <p className="text-sm leading-relaxed" style={{ color: "#ffffff88" }}>
                  {insight}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Pillar link */}
        {data.link && (
          <div className="flex items-center gap-3">
            <Link
              href={data.link}
              className="flex items-center gap-2 text-xs uppercase tracking-widest px-4 py-2 rounded"
              style={{ color, border: `1px solid ${color}44`, textDecoration: "none" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = color + "12"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
            >
              Open Full Pillar Detail
              <ExternalLink size={11} />
            </Link>
          </div>
        )}

        {/* Bottom back */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs uppercase tracking-widest"
          style={{ color: LIME, background: `${LIME}12`, border: `1px solid ${LIME}55`, cursor: "pointer", fontFamily: "'Courier New', monospace", padding: "10px 20px", borderRadius: 4 }}
          onMouseEnter={(e) => { e.currentTarget.style.background = `${LIME}22`; e.currentTarget.style.borderColor = `${LIME}99`; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = `${LIME}12`; e.currentTarget.style.borderColor = `${LIME}55`; }}
        >
          <ArrowLeft size={12} />
          Back to Command Center
        </button>
      </div>
    </motion.div>
  );
}

function randomFeedEntry() {
  const bucket = FEED_POOL[Math.floor(Math.random() * FEED_POOL.length)];
  const msg = bucket.msgs[Math.floor(Math.random() * bucket.msgs.length)];
  const now = new Date();
  const ts = [now.getHours(), now.getMinutes(), now.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
  return { id: `${Date.now()}-${Math.random()}`, ts, msg, tag: bucket.tag };
}

function EventDetail({ event, onBack }) {
  const color = TAG_COLORS[event.tag] || "#fff";
  const detail = TAG_DETAILS[event.tag];

  return (
    <motion.div
      key="detail"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex-1 overflow-y-auto pb-16"
    >
      {/* Detail header */}
      <div
        className="sticky top-0 z-10 px-8 py-4 flex items-center gap-4"
        style={{ background: "rgba(0,0,0,0.95)", borderBottom: "1px solid #ffffff0e" }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs uppercase tracking-widest"
          style={{ color: LIME, background: `${LIME}12`, border: `1px solid ${LIME}55`, cursor: "pointer", fontFamily: "'Courier New', monospace", padding: "5px 12px", borderRadius: 4 }}
          onMouseEnter={(e) => { e.currentTarget.style.background = `${LIME}22`; e.currentTarget.style.borderColor = `${LIME}99`; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = `${LIME}12`; e.currentTarget.style.borderColor = `${LIME}55`; }}
        >
          <ArrowLeft size={12} />
          Back to Feed
        </button>
        <span style={{ color: "#ffffff14" }}>·</span>
        <span
          className="text-xs px-1.5 py-0.5 rounded font-bold uppercase"
          style={{ background: color + "18", color, letterSpacing: "0.08em", fontSize: "9px" }}
        >
          {event.tag}
        </span>
        <span className="text-xs" style={{ color: "#ffffff33" }}>{event.ts}</span>
      </div>

      <div className="px-8 py-6 space-y-6" style={{ maxWidth: 760 }}>
        {/* Event message */}
        <div
          className="rounded-lg p-5"
          style={{ background: color + "08", border: `1px solid ${color}22` }}
        >
          <div className="text-xs uppercase tracking-widest mb-2" style={{ color: color + "88" }}>
            EVENT LOG
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "#ffffffcc", fontFamily: "'Courier New', monospace" }}>
            {event.msg}
          </p>
        </div>

        {/* System + pillar ref */}
        <div>
          <div className="text-lg font-bold tracking-wide mb-1" style={{ color: "#fff" }}>
            {detail.system}
          </div>
          <div className="text-xs uppercase tracking-widest" style={{ color: color + "99" }}>
            {detail.pillarRef}
          </div>
        </div>

        {/* What happened */}
        <div className="rounded-lg p-5" style={{ background: "#0a0a0a", border: "1px solid #ffffff0e" }}>
          <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
            WHAT HAPPENED
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "#ffffffaa" }}>
            {detail.whatHappened}
          </p>
        </div>

        {/* System description */}
        <div className="rounded-lg p-5" style={{ background: "#0a0a0a", border: "1px solid #ffffff0e" }}>
          <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
            SYSTEM OVERVIEW
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "#ffffffaa" }}>
            {detail.description}
          </p>
        </div>

        {/* Metrics */}
        <div>
          <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
            KEY METRICS
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {detail.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg p-4"
                style={{ background: "#0a0a0a", border: `1px solid ${color}18` }}
              >
                <div className="text-xl font-bold mb-1" style={{ color, fontFamily: "'Courier New', monospace" }}>
                  {m.value}
                </div>
                <div className="text-xs uppercase tracking-wider leading-snug" style={{ color: "#ffffff44", fontSize: "9px" }}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status + link row */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div
            className="text-xs px-3 py-1.5 rounded uppercase tracking-widest"
            style={{ background: color + "14", color, border: `1px solid ${color}33` }}
          >
            {detail.status}
          </div>
          {detail.link && (
            <Link
              href={detail.link}
              className="flex items-center gap-2 text-xs uppercase tracking-widest transition-colors"
              style={{ color: "#ffffff44", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = color)}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff44")}
            >
              Open Pillar Detail
              <ExternalLink size={11} />
            </Link>
          )}
        </div>

        {/* Back button (bottom) */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs uppercase tracking-widest mt-4"
          style={{ color: LIME, background: `${LIME}12`, border: `1px solid ${LIME}55`, cursor: "pointer", fontFamily: "'Courier New', monospace", padding: "10px 20px", borderRadius: 4 }}
          onMouseEnter={(e) => { e.currentTarget.style.background = `${LIME}22`; e.currentTarget.style.borderColor = `${LIME}99`; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = `${LIME}12`; e.currentTarget.style.borderColor = `${LIME}55`; }}
        >
          <ArrowLeft size={12} />
          Back to Command Center
        </button>
      </div>
    </motion.div>
  );
}

export default function PegasusDashboard() {
  const [feed, setFeed] = useState(BRAIN_FEED_INITIAL);
  const [feedFlash, setFeedFlash] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedKpi, setSelectedKpi] = useState(null);
  const [kpis, setKpis] = useState(buildInitialKpis);

  useEffect(() => {
    const interval = setInterval(() => {
      const entry = randomFeedEntry();
      setFeed((prev) => [entry, ...prev].slice(0, 40));
      setFeedFlash(true);
      setTimeout(() => setFeedFlash(false), 120);

      const def = KPI_DEFS.find((k) => k.tag === entry.tag);
      if (def) {
        const inc = def.inc();
        setKpis((prev) => ({
          ...prev,
          [def.id]: { value: prev[def.id].value + inc, delta: inc, flash: true },
        }));
        setTimeout(() => {
          setKpis((prev) => ({
            ...prev,
            [def.id]: { ...prev[def.id], flash: false, delta: null },
          }));
        }, 1400);
      }
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen" style={{ background: "#000", fontFamily: "'Courier New', monospace" }}>
      <Sidebar />

      <AnimatePresence mode="wait">
        {selectedKpi ? (
          <KpiDetailPage
            key="kpi-detail"
            kpiId={selectedKpi}
            liveState={kpis[selectedKpi]}
            onBack={() => setSelectedKpi(null)}
          />
        ) : selectedEvent ? (
          <EventDetail key="detail" event={selectedEvent} onBack={() => setSelectedEvent(null)} />
        ) : (
          <motion.main
            key="feed"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="flex-1 overflow-y-auto pb-16"
          >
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
              {/* Live KPI bar */}
              <section>
                <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff22" }}>
                  LIVE PLATFORM METRICS · ACCUMULATING FROM EVENT STREAM
                </div>
                <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
                  {KPI_DEFS.map((def) => (
                    <KpiCard key={def.id} def={def} state={kpis[def.id]} onClick={() => setSelectedKpi(def.id)} />
                  ))}
                </div>
              </section>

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
                    <span className="ml-auto text-xs" style={{ color: "#ffffff22" }}>
                      click any event to inspect
                    </span>
                  </div>

                  <div className="max-h-96 overflow-y-auto">
                    <AnimatePresence initial={false}>
                      {feed.map((entry, idx) => {
                        const color = TAG_COLORS[entry.tag] || "#fff";
                        return (
                          <motion.button
                            key={entry.id}
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={() => setSelectedEvent(entry)}
                            className="w-full flex items-start gap-3 px-4 py-2.5 text-left"
                            style={{
                              borderBottom: "1px solid #ffffff08",
                              background: idx === 0 ? "#deff9a06" : "transparent",
                              cursor: "pointer",
                              fontFamily: "'Courier New', monospace",
                              border: "none",
                              borderBottom: "1px solid #ffffff08",
                              transition: "background 0.12s",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = color + "0a")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = idx === 0 ? "#deff9a06" : "transparent")}
                          >
                            <span className="text-xs shrink-0 mt-0.5" style={{ color: "#ffffff33" }}>{entry.ts}</span>
                            <span
                              className="text-xs shrink-0 px-1.5 py-0.5 rounded font-bold uppercase"
                              style={{
                                background: color + "18",
                                color,
                                letterSpacing: "0.08em",
                                fontSize: "9px",
                              }}
                            >
                              {entry.tag}
                            </span>
                            <span className="text-xs leading-relaxed flex-1" style={{ color: "#ffffffcc" }}>{entry.msg}</span>
                            <span className="text-xs shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#ffffff22" }}>→</span>
                          </motion.button>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                </div>
              </section>
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
