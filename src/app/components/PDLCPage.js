"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import Sidebar from "./Sidebar";

const LIME = "#deff9a";

const PIPELINE_NODES = [
  {
    id: "synthesis",
    label: "01 · AUTONOMOUS SYNTHESIS",
    sublabel: "LLM-generated code from product specs",
    detail: "1 Squad Architect = 15 developers. Engineers become architects and reviewers. 10× throughput on greenfield development. Enables the product team cadence Imperative 2 demands.",
    stat: "10× throughput",
  },
  {
    id: "qa",
    label: "02 · SELF-HEALING QA",
    sublabel: "AI test generation & regression detection",
    detail: "Zero manual test authoring. Defect detection at commit time. Continuous delivery with confidence — not sprint-review surprise. 1,800+ regression tests in under 5 minutes.",
    stat: "0 manual tests",
  },
  {
    id: "security",
    label: "03 · SECURITY MESH",
    sublabel: "SAST/DAST embedded in every release",
    detail: "Zero-trust by default. PCI-DSS and SOC 2 compliance automated in the pipeline. AI-generated code reviewed for injection vectors. Security is not a gate — it is a continuous posture.",
    stat: "SOC 2 · PCI-DSS",
  },
  {
    id: "deploy",
    label: "04 · ZERO-TOUCH DEPLOY",
    sublabel: "Blue/green + AI-monitored canary releases",
    detail: "Automated rollback on anomaly. This is how we 'Transform While We Perform' — new capability ships without touching production stability. 300 locations, zero disruption.",
    stat: "99.97% uptime",
  },
];

const LOG_LINES = [
  { delay: 0,     text: "[ AGENTIC PDLC v3.2.1 ] — ENGINE BOOT COMPLETE", color: LIME },
  { delay: 500,   text: "[ 01 SYNTHESIS ] Reading product spec: Deal Jacket API v2.4", color: "#ffffff88" },
  { delay: 1100,  text: "[ 01 SYNTHESIS ] LLM model: claude-sonnet-4-6 · context: 42,800 tokens", color: "#ffffff88" },
  { delay: 1800,  text: "[ 01 SYNTHESIS ] Generating: routes, handlers, Drive ID hooks, unit tests...", color: "#ffffff88" },
  { delay: 2600,  text: "[ 01 SYNTHESIS ] ✓ 1,247 lines generated · 38 functions · 12 endpoints", color: LIME },
  { delay: 3200,  text: "[ 02 SELF-HEALING QA ] Analyzing diff — generating regression suite...", color: "#ffffff88" },
  { delay: 4000,  text: "[ 02 SELF-HEALING QA ] 1,847 tests generated in 4m 12s", color: "#ffffff88" },
  { delay: 4700,  text: "[ 02 SELF-HEALING QA ] Running: unit (pass) · integration (pass) · e2e (pass)", color: "#ffffff88" },
  { delay: 5400,  text: "[ 02 SELF-HEALING QA ] ✓ 1,847/1,847 passed · 0 regressions detected", color: LIME },
  { delay: 6100,  text: "[ 03 SECURITY MESH ] SAST scan initiated — checking injection vectors...", color: "#ffffff88" },
  { delay: 6800,  text: "[ 03 SECURITY MESH ] DAST: Drive ID API endpoints scanned (12 routes)", color: "#ffffff88" },
  { delay: 7400,  text: "[ 03 SECURITY MESH ] PCI-DSS controls: verified · SOC 2 evidence: captured", color: "#7dd3fc" },
  { delay: 8100,  text: "[ 03 SECURITY MESH ] ✓ 0 critical · 0 high · 2 medium (auto-remediated)", color: LIME },
  { delay: 8700,  text: "[ 04 ZERO-TOUCH DEPLOY ] Blue/green swap queued for 300-location fleet", color: "#ffffff88" },
  { delay: 9400,  text: "[ 04 ZERO-TOUCH DEPLOY ] Canary: 5% traffic → monitoring anomaly threshold...", color: "#ffffff88" },
  { delay: 10100, text: "[ 04 ZERO-TOUCH DEPLOY ] Canary health: ✓ p99 latency 48ms · error rate 0.00%", color: "#ffffff88" },
  { delay: 10800, text: "[ 04 ZERO-TOUCH DEPLOY ] Full traffic cutover — 300 locations · uptime: 99.97%", color: "#ffffff88" },
  { delay: 11500, text: "[ 04 ZERO-TOUCH DEPLOY ] ✓ Deal Jacket API v2.4 LIVE — Transform While We Perform", color: LIME },
  { delay: 12200, text: "[ AGENTIC PDLC ] ◈ PIPELINE COMPLETE — 4/4 stages · release shipped", color: LIME },
];

export default function PDLCPage() {
  const [activeNode, setActiveNode] = useState(-1);
  const [completedNodes, setCompletedNodes] = useState([]);
  const [running, setRunning] = useState(false);
  const [logLines, setLogLines] = useState([]);
  const [done, setDone] = useState(false);
  const [flash, setFlash] = useState(false);
  const timerRefs = useRef([]);
  const runRef = useRef(0);

  function clearTimers() {
    timerRefs.current.forEach(clearTimeout);
    timerRefs.current = [];
  }

  function triggerFlash() {
    setFlash(true);
    setTimeout(() => setFlash(false), 120);
  }

  function startPipeline() {
    clearTimers();
    runRef.current += 1;
    const run = runRef.current;
    triggerFlash();
    setRunning(true);
    setCompletedNodes([]);
    setActiveNode(0);
    setLogLines([]);
    setDone(false);

    PIPELINE_NODES.forEach((_, idx) => {
      timerRefs.current.push(setTimeout(() => setActiveNode(idx), idx * 3200));
      timerRefs.current.push(setTimeout(() => {
        setCompletedNodes((prev) => [...prev, idx]);
        if (idx === PIPELINE_NODES.length - 1) {
          setRunning(false);
          setDone(true);
        }
      }, idx * 3200 + 2600));
    });

    LOG_LINES.forEach(({ delay, text, color }) => {
      timerRefs.current.push(
        setTimeout(() => setLogLines((prev) => [...prev, { text, color, id: `run-${run}-${delay}` }]), delay)
      );
    });
  }

  function reset() {
    clearTimers();
    triggerFlash();
    setRunning(false);
    setCompletedNodes([]);
    setActiveNode(-1);
    setLogLines([]);
    setDone(false);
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
        <div
          className="sticky top-0 z-10 px-8 py-4"
          style={{ background: "rgba(0,0,0,0.9)", borderBottom: "1px solid #deff9a14" }}
        >
          <div className="text-xs uppercase tracking-widest mb-0.5" style={{ color: "#deff9a66" }}>
            SECTION 06 · ENGINEERING MODEL
          </div>
          <div className="text-lg font-bold tracking-wide" style={{ color: "#fff" }}>
            AGENTIC PDLC — MACHINE-SPEED CONTINUOUS FLOW
          </div>
        </div>

        <div className="px-8 py-6 space-y-8">
          {/* Context callout */}
          <div className="rounded-lg px-5 py-4" style={{ background: "#deff9a08", border: "1px solid #deff9a22" }}>
            <p className="text-sm leading-relaxed" style={{ color: "#ffffffcc" }}>
              Replacing human-bottlenecked sprints with{" "}
              <span style={{ color: LIME }}>1 Squad Architect = 15 Developers</span>. Continuous release. No sprints.
              Imperative 2 (product-led teams) runs on this infrastructure — enabling the product team cadence EagleDealer
              needs to Transform While We Perform.
            </p>
          </div>

          {/* Pipeline nodes */}
          <section>
            <div className="text-xs uppercase tracking-widest mb-5" style={{ color: "#ffffff33" }}>
              PIPELINE STAGES
            </div>
            <div className="flex flex-col gap-0">
              {PIPELINE_NODES.map((node, idx) => {
                const isCompleted = completedNodes.includes(idx);
                const isActive = activeNode === idx && running;

                return (
                  <div key={node.id} className="flex items-stretch gap-4">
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

                    <motion.div
                      className="flex-1 rounded-lg p-4 mb-3"
                      animate={{
                        borderColor: isActive ? LIME + "66" : isCompleted ? LIME + "33" : "#deff9a18",
                        background: isActive ? "#deff9a08" : "#080808",
                      }}
                      transition={{ duration: 0.3 }}
                      style={{ border: "1px solid #deff9a18" }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-xs font-bold uppercase tracking-widest"
                            style={{ color: isCompleted || isActive ? LIME : "#ffffff66" }}
                          >
                            {node.label}
                          </span>
                          {isCompleted && (
                            <span
                              className="text-xs px-1.5 py-0.5 rounded uppercase"
                              style={{ background: LIME + "18", color: LIME, fontSize: "9px" }}
                            >
                              COMPLETE
                            </span>
                          )}
                          {isActive && (
                            <span
                              className="text-xs px-1.5 py-0.5 rounded uppercase"
                              style={{ background: "#7dd3fc18", color: "#7dd3fc", fontSize: "9px" }}
                            >
                              PROCESSING
                            </span>
                          )}
                        </div>
                        <span className="text-xs" style={{ color: "#deff9a55" }}>{node.stat}</span>
                      </div>
                      <div className="text-xs mb-1" style={{ color: "#ffffff55" }}>{node.sublabel}</div>
                      <div className="text-xs leading-relaxed" style={{ color: "#ffffff33" }}>{node.detail}</div>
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
              {running && <Loader2 size={13} className="animate-spin" />}
              {running ? "PIPELINE RUNNING..." : "▶ RUN AGENTIC PDLC"}
            </button>
            {(done || logLines.length > 0) && (
              <button
                onClick={reset}
                className="px-5 py-2.5 rounded text-xs font-bold uppercase tracking-widest"
                style={{ background: "transparent", color: "#ffffff55", border: "1px solid #deff9a22", cursor: "pointer" }}
              >
                RESET
              </button>
            )}
          </section>

          {/* Terminal log */}
          {logLines.length > 0 && (
            <section>
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
                AGENT TERMINAL — stdout
              </div>
              <div className="rounded-lg overflow-hidden" style={{ border: "1px solid #deff9a18", background: "#050505" }}>
                <div
                  className="px-4 py-2 flex items-center gap-2"
                  style={{ background: "#0a0a0a", borderBottom: "1px solid #deff9a14" }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: running ? LIME : "#ffffff33" }} />
                  <span className="text-xs" style={{ color: "#deff9a66" }}>
                    agentic-pdlc · deal-jacket-api-v2.4 · eagledealer-platform
                  </span>
                </div>
                <div className="p-4 max-h-72 overflow-y-auto space-y-1">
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
                      ◈ TRANSFORM WHILE WE PERFORM — RELEASE SHIPPED, OPERATIONS UNINTERRUPTED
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
