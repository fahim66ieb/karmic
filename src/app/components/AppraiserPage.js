"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, AlertTriangle, CheckCircle2 } from "lucide-react";
import Sidebar from "./Sidebar";
import { useDealJacketStore } from "@/store/dealJacketStore";

const LIME = "#deff9a";

const SCAN_ANGLES = [
  "FRONT — 0°",
  "FRONT-RIGHT — 45°",
  "RIGHT — 90°",
  "REAR-RIGHT — 135°",
  "REAR — 180°",
  "REAR-LEFT — 225°",
  "LEFT — 270°",
  "FRONT-LEFT — 315°",
  "UNDERCARRIAGE SCAN",
  "ROOF SCAN",
  "INTERIOR — DRIVER",
  "INTERIOR — REAR",
];

const SAMPLE_VEHICLES = [
  { label: "2023 Ford F-150 XLT 4x4", vin: "1FTFW1E5XPFA04321", miles: "28,400", equity: "+$4,200 positive" },
  { label: "2021 Tesla Model 3 LR AWD", vin: "5YJ3E1EB8MF123456", miles: "41,200", equity: "+$1,800 positive" },
  { label: "2022 Toyota Camry SE", vin: "4T1G11AK9NU012345", miles: "19,800", equity: "+$2,600 positive" },
  { label: "2024 Chevrolet Silverado 1500 WT", vin: "1GCPAAED5RZ001122", miles: "6,200", equity: "+$6,100 positive" },
];

const DEFECT_POOL = [
  { severity: "minor", desc: "Curb rash — right rear wheel" },
  { severity: "minor", desc: "Paint chip — hood leading edge" },
  { severity: "minor", desc: "Light scuff — front bumper lower" },
  { severity: "moderate", desc: "Dent — passenger door panel" },
  { severity: "info", desc: "Windshield — hairline crack top edge" },
];

const BASE_VALUES = {
  "2023 Ford F-150 XLT 4x4":          { wholesale: [29800, 31400], retail: [33999, 35500], recon: 1240 },
  "2021 Tesla Model 3 LR AWD":         { wholesale: [24600, 26200], retail: [27999, 29500], recon: 680 },
  "2022 Toyota Camry SE":              { wholesale: [18200, 19800], retail: [21499, 22999], recon: 920 },
  "2024 Chevrolet Silverado 1500 WT":  { wholesale: [36400, 38900], retail: [40999, 43500], recon: 1540 },
};

function generateAppraisal(vehicle) {
  const base = BASE_VALUES[vehicle.label] || { wholesale: [18000, 20000], retail: [22000, 24000], recon: 1000 };
  const offer = Math.round((base.wholesale[0] + base.wholesale[1]) / 2 / 100) * 100;
  const confidence = (87 + Math.floor(Math.random() * 9)).toFixed(1);
  const numDefects = 1 + Math.floor(Math.random() * 3);
  const defects = DEFECT_POOL.slice(0, numDefects);
  const grade = (3.2 + Math.random() * 1.4).toFixed(1);
  const elapsed = (3 * 60 + 12 + Math.floor(Math.random() * 90));
  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  return { ...base, offer, confidence, defects, grade, elapsed: `${mins}m ${String(secs).padStart(2, "0")}s` };
}

const defectColors = { minor: "#fbbf24", moderate: "#fca5a5", info: "#7dd3fc" };

export default function AppraiserPage() {
  const [selectedVehicle, setSelectedVehicle] = useState(SAMPLE_VEHICLES[0]);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [currentAngle, setCurrentAngle] = useState("");
  const [result, setResult] = useState(null);
  const [hapticFlash, setHapticFlash] = useState(false);

  const router = useRouter();
  const { setTradeIn } = useDealJacketStore();

  function triggerHaptic() {
    setHapticFlash(true);
    setTimeout(() => setHapticFlash(false), 120);
  }

  function startScan() {
    triggerHaptic();
    setScanning(true);
    setScanProgress(0);
    setResult(null);
    const total = SCAN_ANGLES.length;
    SCAN_ANGLES.forEach((angle, idx) => {
      setTimeout(() => {
        setCurrentAngle(angle);
        setScanProgress(Math.round(((idx + 1) / total) * 100));
        if (idx === total - 1) {
          setTimeout(() => {
            setScanning(false);
            setResult(generateAppraisal(selectedVehicle));
            triggerHaptic();
          }, 600);
        }
      }, idx * 420);
    });
  }

  function reset() {
    triggerHaptic();
    setScanning(false);
    setScanProgress(0);
    setCurrentAngle("");
    setResult(null);
  }

  function handleAcceptOffer() {
    triggerHaptic();
    const parts = selectedVehicle.label.split(" ");
    const year  = parseInt(parts[0], 10);
    const make  = parts[1];
    const model = parts.slice(2).join(" ");
    const mileage = parseInt(selectedVehicle.miles.replace(/,/g, ""), 10);
    const grade = parseFloat(result.grade);
    const condition =
      grade >= 4.0 ? "excellent" :
      grade >= 3.0 ? "good" :
      grade >= 2.0 ? "fair" : "poor";

    setTradeIn({
      year,
      make,
      model,
      trim: "",
      mileage,
      condition,
      aiEstimatedValue: Math.round((result.wholesale[0] + result.wholesale[1]) / 2),
      bindableOffer: result.offer,
      isBindable: true,
      appraisalElapsedMs: 0,
      vin: selectedVehicle.vin,
    });
    setTimeout(() => router.push("/deal-jacket"), 200);
  }

  return (
    <div className="flex h-screen" style={{ background: "#000", fontFamily: "'Courier New', monospace" }}>
      <Sidebar />

      <AnimatePresence>
        {hapticFlash && (
          <motion.div
            key="hflash"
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
            PILLAR 01 · TRANSACTIONAL AI
          </div>
          <div className="text-lg font-bold tracking-wide" style={{ color: "#fff" }}>
            CV APPRAISER — BINDABLE TRADE-IN IN &lt;5 MINUTES
          </div>
        </div>

        <div className="px-8 py-6 space-y-8">
          {/* Context */}
          <div className="rounded-lg px-5 py-4" style={{ background: "#deff9a08", border: "1px solid #deff9a22" }}>
            <p className="text-sm leading-relaxed" style={{ color: "#ffffffcc" }}>
              <span style={{ color: LIME }}>Pillar 01 of the 20-Pillar AI Use Case Portfolio.</span> Bindable trade-in
              offers via 360° smartphone video. AI appraisal in under 5 minutes.{" "}
              Drive ID pre-populates equity position and ownership history for an instant, contextualized offer —
              targeting <span style={{ color: LIME }}>Carvana parity</span> on deal velocity.
            </p>
            <div className="mt-2 flex flex-wrap gap-4 text-xs" style={{ color: "#ffffff44" }}>
              <span>Target: ≤5 min appraisal</span>
              <span>·</span>
              <span>Contributes to ≤45-min total transaction</span>
              <span>·</span>
              <span>Drive ID equity pre-load: zero re-entry</span>
            </div>
          </div>

          {/* Vehicle selector */}
          <section>
            <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
              SELECT VEHICLE — DRIVE ID PRE-LOADED
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {SAMPLE_VEHICLES.map((v) => (
                <button
                  key={v.vin}
                  onClick={() => { setSelectedVehicle(v); reset(); triggerHaptic(); }}
                  className="rounded-lg p-3 text-left transition-all duration-150"
                  style={{
                    background: selectedVehicle.vin === v.vin ? "#deff9a0e" : "#0a0a0a",
                    border: `1px solid ${selectedVehicle.vin === v.vin ? LIME + "55" : "#deff9a18"}`,
                    cursor: "pointer",
                  }}
                >
                  <div className="text-xs font-bold mb-1" style={{ color: selectedVehicle.vin === v.vin ? LIME : "#ffffffcc" }}>
                    {v.label}
                  </div>
                  <div className="text-xs mb-1" style={{ color: "#ffffff44" }}>
                    {v.miles} mi · {v.vin.slice(-6)}
                  </div>
                  <div className="text-xs" style={{ color: "#86efac" }}>
                    Equity: {v.equity}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Scanner + result */}
          <section className="flex flex-col lg:flex-row gap-6">
            {/* Scanner */}
            <div className="flex-1">
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
                360° CV PHOTOGRAMMETRY SCAN
              </div>
              <div
                className="relative rounded-lg overflow-hidden flex flex-col items-center justify-center"
                style={{ background: "#050505", border: "1px solid #deff9a18", minHeight: 300 }}
              >
                <div className="relative flex items-center justify-center" style={{ width: 180, height: 180 }}>
                  <motion.div
                    animate={scanning ? { rotate: 360 } : { rotate: 0 }}
                    transition={scanning ? { duration: 4, repeat: Infinity, ease: "linear" } : { duration: 0.5 }}
                    className="absolute inset-0 rounded-full"
                    style={{
                      border: `2px solid ${LIME}`,
                      borderTopColor: "transparent",
                      borderLeftColor: "transparent",
                      opacity: scanning ? 0.8 : 0.3,
                    }}
                  />
                  <motion.div
                    animate={scanning ? { rotate: -360 } : { rotate: 0 }}
                    transition={scanning ? { duration: 2.4, repeat: Infinity, ease: "linear" } : { duration: 0.5 }}
                    className="absolute rounded-full"
                    style={{
                      width: 120, height: 120,
                      border: `1.5px solid ${LIME}55`,
                      borderBottomColor: "transparent",
                      borderRightColor: "transparent",
                    }}
                  />
                  <div
                    className="flex flex-col items-center justify-center"
                    style={{
                      width: 72, height: 72,
                      background: "#0a0a0a",
                      border: `1px solid ${scanning ? LIME + "66" : "#deff9a22"}`,
                      borderRadius: "50%",
                      transition: "border-color 0.3s",
                    }}
                  >
                    <Camera size={22} color={scanning ? LIME : result ? LIME : "#ffffff44"} />
                    <div className="text-xs mt-1" style={{ color: scanning ? LIME : result ? LIME : "#ffffff33", fontSize: "8px", letterSpacing: "0.1em" }}>
                      {scanning ? "SCAN" : result ? "DONE" : "READY"}
                    </div>
                  </div>

                  {scanning && (
                    <svg width="180" height="180" viewBox="0 0 180 180" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
                      <circle
                        cx="90" cy="90" r="86"
                        fill="none"
                        stroke={LIME}
                        strokeWidth="2"
                        strokeOpacity="0.25"
                        strokeDasharray={`${scanProgress * 5.4} 540`}
                        strokeLinecap="round"
                        transform="rotate(-90 90 90)"
                      />
                    </svg>
                  )}
                </div>

                <div className="mt-6 text-center px-4">
                  {scanning ? (
                    <motion.div
                      key={currentAngle}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs font-bold tracking-widest uppercase"
                      style={{ color: LIME }}
                    >
                      {currentAngle}
                    </motion.div>
                  ) : result ? (
                    <div className="flex items-center justify-center gap-1.5 text-xs" style={{ color: LIME }}>
                      <CheckCircle2 size={12} />
                      <span>12 FRAMES · APPRAISAL COMPLETE</span>
                    </div>
                  ) : (
                    <div className="text-xs" style={{ color: "#ffffff33" }}>
                      360° PHOTOGRAMMETRY READY
                    </div>
                  )}
                  {scanning && (
                    <div className="mt-1 text-xs" style={{ color: "#ffffff44" }}>{scanProgress}% complete</div>
                  )}
                </div>

                <div className="mt-5 pb-6">
                  {!result && (
                    <button
                      onClick={startScan}
                      disabled={scanning}
                      className="px-6 py-2.5 rounded text-xs font-bold uppercase tracking-widest transition-all duration-150"
                      style={{
                        background: scanning ? "#deff9a22" : LIME,
                        color: scanning ? LIME : "#000",
                        border: `1px solid ${LIME}`,
                        cursor: scanning ? "not-allowed" : "pointer",
                        opacity: scanning ? 0.6 : 1,
                      }}
                    >
                      {scanning ? "SCANNING..." : "▶ INITIATE 360° SCAN"}
                    </button>
                  )}
                  {result && (
                    <button
                      onClick={reset}
                      className="px-6 py-2.5 rounded text-xs font-bold uppercase tracking-widest"
                      style={{ background: "transparent", color: "#ffffff55", border: "1px solid #deff9a22", cursor: "pointer" }}
                    >
                      RESCAN
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Result */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 space-y-4"
                >
                  {/* Cash offer */}
                  <div className="rounded-lg p-5" style={{ background: "#deff9a0a", border: `1.5px solid ${LIME}44` }}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-xs uppercase tracking-widest" style={{ color: "#deff9a88" }}>
                        BINDABLE CASH OFFER
                      </div>
                      <div className="text-xs" style={{ color: LIME }}>
                        ⏱ {result.elapsed}
                      </div>
                    </div>
                    <div className="text-4xl font-bold tracking-tight" style={{ color: LIME, fontFamily: "'Courier New', monospace" }}>
                      ${result.offer.toLocaleString()}
                    </div>
                    <div className="mt-1 text-xs" style={{ color: "#ffffff55" }}>
                      Confidence: {result.confidence}% · Condition Grade: {result.grade}/5.0
                    </div>
                    <div className="mt-3 flex gap-4 text-xs" style={{ color: "#ffffff44" }}>
                      <span>Wholesale: ${result.wholesale[0].toLocaleString()}–${result.wholesale[1].toLocaleString()}</span>
                      <span>Retail: ${result.retail[0].toLocaleString()}–${result.retail[1].toLocaleString()}</span>
                    </div>
                    <div className="mt-2 text-xs" style={{ color: "#86efac" }}>
                      Drive ID equity position: {selectedVehicle.equity}
                    </div>
                    <button
                      onClick={handleAcceptOffer}
                      className="mt-4 w-full py-2.5 rounded text-xs font-bold uppercase tracking-widest transition-all duration-150"
                      style={{ background: LIME, color: "#000", border: "none", cursor: "pointer" }}
                    >
                      ACCEPT OFFER — PROCEED TO DEAL JACKET
                    </button>
                  </div>

                  {/* Recon estimate */}
                  <div className="rounded-lg p-4" style={{ background: "#050505", border: "1px solid #deff9a18" }}>
                    <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "#ffffff33" }}>
                      RECON ESTIMATE (AUTO-QUOTED)
                    </div>
                    <div className="text-lg font-bold" style={{ color: "#fff", fontFamily: "'Courier New', monospace" }}>
                      ${result.recon.toLocaleString()}
                    </div>
                    <div className="text-xs mt-1" style={{ color: "#ffffff44" }}>
                      Labor rates pulled for local market · Parts catalog cross-referenced · Detail package included
                    </div>
                  </div>

                  {/* Defects */}
                  <div className="rounded-lg p-4" style={{ background: "#050505", border: "1px solid #deff9a18" }}>
                    <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
                      CV DEFECTS DETECTED
                    </div>
                    <div className="space-y-2">
                      {result.defects.map((d, i) => (
                        <div key={d.desc} className="flex items-center gap-3">
                          <AlertTriangle size={12} color={defectColors[d.severity]} />
                          <span className="text-xs" style={{ color: "#ffffffcc" }}>{d.desc}</span>
                          <span
                            className="ml-auto text-xs uppercase"
                            style={{ color: defectColors[d.severity], fontSize: "9px", letterSpacing: "0.08em" }}
                          >
                            {d.severity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>
    </div>
  );
}
