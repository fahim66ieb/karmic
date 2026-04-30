"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, Loader2, AlertCircle } from "lucide-react";
import Sidebar from "./Sidebar";

const LIME = "#deff9a";

const PIPELINE_NODES = [
  {
    id: "ingest",
    label: "VEHICLE INGEST",
    sublabel: "Trade acquisition & VIN decode",
    detail: "AI decodes VIN, pulls CARFAX, classifies trim & options via NLP",
  },
  {
    id: "inspect",
    label: "AI INSPECTION",
    sublabel: "CV damage detection & grading",
    detail: "360° photogrammetry + LIDAR scan → defect map, condition grade",
  },
  {
    id: "recon",
    label: "RECON QUOTE",
    sublabel: "Automated repair & detail pricing",
    detail: "LLM cross-references labor rates + parts catalog → instant quote",
  },
  {
    id: "price",
    label: "MARKET PRICING",
    sublabel: "Wholesale & retail valuation",
    detail: "Live auction comps + demand signal → price band with confidence interval",
  },
];

const LOG_LINES = [
  { delay: 0, text: "[ 09:41:00 ] PDLC ENGINE v3.2.1 — BOOT SEQUENCE COMPLETE", color: LIME },
  { delay: 600, text: "[ 09:41:01 ] Connecting to VIN decode API... OK (12ms)", color: "#ffffff88" },
  { delay: 1200, text: "[ 09:41:02 ] INGEST — VIN 1HGCV1F34NA012345 received", color: "#ffffff88" },
  { delay: 1900, text: "[ 09:41:03 ] Vehicle identified: 2022 Honda Accord Sport 2.0T", color: LIME },
  { delay: 2600, text: "[ 09:41:04 ] CARFAX pull: 1 owner, 0 accidents, clean title", color: "#7dd3fc" },
  { delay: 3400, text: "[ 09:41:05 ] INSPECT — Camera array initializing (48 sensors)...", color: "#ffffff88" },
  { delay: 4200, text: "[ 09:41:06 ] Photogrammetry scan: 100% coverage achieved", color: "#ffffff88" },
  { delay: 5000, text: "[ 09:41:07 ] Defects detected: minor curb rash (RR wheel), hood scuff", color: "#fca5a5" },
  { delay: 5800, text: "[ 09:41:08 ] Condition grade assigned: GRADE 3.8 / 5.0", color: LIME },
  { delay: 6600, text: "[ 09:41:09 ] RECON — Fetching labor rates for ZIP 90210...", color: "#ffffff88" },
  { delay: 7400, text: "[ 09:41:10 ] Recon quote generated: $1,240 (±$80)", color: LIME },
  { delay: 8100, text: "[ 09:41:11 ] Detail package: Premier ($320) — auto-approved", color: "#7dd3fc" },
  { delay: 8900, text: "[ 09:41:12 ] PRICING — Pulling Manheim comps (last 30 days)...", color: "#ffffff88" },
  { delay: 9700, text: "[ 09:41:13 ] 14 comparable units found in region", color: "#ffffff88" },
  { delay: 10400, text: "[ 09:41:14 ] Wholesale band: $22,400 – $24,100", color: LIME },
  { delay: 11200, text: "[ 09:41:15 ] Retail target: $25,999 (confidence: 91.4%)", color: LIME },
  { delay: 11900, text: "[ 09:41:16 ] PIPELINE COMPLETE — 4/4 stages passed ✓", color: LIME },
];

export default function PDLCPage() {
  const [activeNode, setActiveNode] = useState(0);
  const [completedNodes, setCompletedNodes] = useState([]);
  const [running, setRunning] = useState(false);
  const [logLines, setLogLines] = useState([]);
  const [done, setDone] = useState(false);
  const [flash, setFlash] = useState(false);

  function triggerFlash() {
    setFlash(true);
    setTimeout(() => setFlash(false), 120);
  }

  function startPipeline() {
    triggerFlash();
    setRunning(true);
    setCompletedNodes([]);
    setActiveNode(0);
    setLogLines([]);
    setDone(false);

    // Advance nodes
    PIPELINE_NODES.forEach((_, idx) => {
      setTimeout(() => {
        setActiveNode(idx);
      }, idx * 3000);
      setTimeout(() => {
        setCompletedNodes((prev) => [...prev, idx]);
        if (idx === PIPELINE_NODES.length - 1) {
          setRunning(false);
          setDone(true);
        }
      }, idx * 3000 + 2400);
    });

    // Stream log lines
    LOG_LINES.forEach(({ delay, text, color }) => {
      setTimeout(() => {
        setLogLines((prev) => [...prev, { text, color, id: delay }]);
      }, delay);
    });
  }

  function reset() {
    triggerFlash();
    setRunning(false);
    setCompletedNodes([]);
    setActiveNode(0);
    setLogLines([]);
    setDone(false);
  }

  return (
    <div className="flex h-screen" style={{ background: "#000", fontFamily: "'Courier New', monospace" }}>
      <Sidebar />

      {/* Haptic flash */}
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
          <div className="text-xs uppercase tracking-widest mb-0.5" style={{ color: "#deff9a66" }}>
            AGENTIC PIPELINE
          </div>
          <div className="text-lg font-bold tracking-wide" style={{ color: "#fff" }}>
            PDLC — PRODUCT DELIVERY LIFECYCLE
          </div>
        </div>

        <div className="px-8 py-6 space-y-8">
          {/* Pipeline nodes */}
          <section>
            <div className="text-xs uppercase tracking-widest mb-5" style={{ color: "#ffffff33" }}>
              PIPELINE STAGES
            </div>
            <div className="flex flex-col gap-0">
              {PIPELINE_NODES.map((node, idx) => {
                const isCompleted = completedNodes.includes(idx);
                const isActive = activeNode === idx && running;
                const isPending = !isCompleted && !isActive;

                return (
                  <div key={node.id} className="flex items-stretch gap-4">
                    {/* Connector track */}
                    <div className="flex flex-col items-center">
                      <motion.div
                        animate={isActive ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                        transition={isActive ? { duration: 1, repeat: Infinity } : {}}
                        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10"
                        style={{
                          background: isCompleted ? LIME + "22" : isActive ? LIME + "18" : "#111",
                          border: `1.5px solid ${isCompleted ? LIME : isActive ? LIME + "cc" : "#deff9a33"}`,
                          boxShadow: isActive ? `0 0 12px ${LIME}55` : "none",
                          transition: "all 0.3s",
                        }}
                      >
                        {isCompleted ? (
                          <CheckCircle2 size={14} color={LIME} />
                        ) : isActive ? (
                          <Loader2 size={14} color={LIME} className="animate-spin" />
                        ) : (
                          <Circle size={14} color="#deff9a33" />
                        )}
                      </motion.div>
                      {idx < PIPELINE_NODES.length - 1 && (
                        <div
                          className="w-px flex-1 my-1"
                          style={{
                            background: isCompleted ? LIME + "66" : "#deff9a18",
                            minHeight: 28,
                            transition: "background 0.4s",
                          }}
                        />
                      )}
                    </div>

                    {/* Card */}
                    <motion.div
                      className="flex-1 rounded-lg p-4 mb-3"
                      animate={{
                        borderColor: isActive ? LIME + "66" : isCompleted ? LIME + "33" : "#deff9a18",
                        background: isActive ? "#deff9a08" : "#080808",
                      }}
                      transition={{ duration: 0.3 }}
                      style={{ border: "1px solid #deff9a18" }}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="text-xs font-bold uppercase tracking-widest"
                          style={{ color: isCompleted || isActive ? LIME : "#ffffff66" }}
                        >
                          {node.label}
                        </span>
                        {isCompleted && (
                          <span
                            className="text-xs px-1.5 py-0.5 rounded uppercase"
                            style={{ background: LIME + "18", color: LIME, fontSize: "9px", letterSpacing: "0.08em" }}
                          >
                            COMPLETE
                          </span>
                        )}
                        {isActive && (
                          <span
                            className="text-xs px-1.5 py-0.5 rounded uppercase"
                            style={{ background: "#7dd3fc18", color: "#7dd3fc", fontSize: "9px", letterSpacing: "0.08em" }}
                          >
                            PROCESSING
                          </span>
                        )}
                      </div>
                      <div className="text-xs mb-1" style={{ color: "#ffffff55" }}>
                        {node.sublabel}
                      </div>
                      <div className="text-xs" style={{ color: "#ffffff33" }}>
                        {node.detail}
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Controls */}
          <section className="flex gap-3">
            <button
              onClick={startPipeline}
              disabled={running}
              className="flex items-center gap-2 px-5 py-2.5 rounded text-xs font-bold uppercase tracking-widest transition-all duration-150"
              style={{
                background: running ? "#deff9a22" : LIME,
                color: running ? LIME : "#000",
                border: `1px solid ${LIME}`,
                cursor: running ? "not-allowed" : "pointer",
                opacity: running ? 0.6 : 1,
              }}
            >
              {running ? <Loader2 size={13} className="animate-spin" /> : null}
              {running ? "RUNNING PIPELINE..." : "▶ RUN PIPELINE"}
            </button>
            {(done || logLines.length > 0) && (
              <button
                onClick={reset}
                className="px-5 py-2.5 rounded text-xs font-bold uppercase tracking-widest transition-all duration-150"
                style={{
                  background: "transparent",
                  color: "#ffffff55",
                  border: "1px solid #deff9a22",
                  cursor: "pointer",
                }}
              >
                RESET
              </button>
            )}
          </section>

          {/* Terminal log */}
          {logLines.length > 0 && (
            <section>
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
                AGENT TERMINAL LOG
              </div>
              <div
                className="rounded-lg overflow-hidden"
                style={{ border: "1px solid #deff9a18", background: "#050505" }}
              >
                <div
                  className="px-4 py-2 flex items-center gap-2"
                  style={{ background: "#0a0a0a", borderBottom: "1px solid #deff9a14" }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: running ? LIME : "#ffffff33" }} />
                  <span className="text-xs" style={{ color: "#deff9a66" }}>
                    pdlc-engine · stdout
                  </span>
                </div>
                <div className="p-4 max-h-64 overflow-y-auto space-y-1">
                  <AnimatePresence initial={false}>
                    {logLines.map((line) => (
                      <motion.div
                        key={line.id}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.18 }}
                        className="text-xs leading-relaxed"
                        style={{ color: line.color, fontFamily: "'Courier New', monospace" }}
                      >
                        {line.text}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {done && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-2 text-xs font-bold"
                      style={{ color: LIME }}
                    >
                      ◈ PIPELINE EXECUTION SUCCESSFUL
                    </motion.div>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
