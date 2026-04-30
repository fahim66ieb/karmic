"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, CheckCircle2, DollarSign, AlertTriangle } from "lucide-react";
import Sidebar from "./Sidebar";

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
  { label: "2023 Ford F-150 XLT 4x4", vin: "1FTFW1E5XPFA04321", miles: "28,400" },
  { label: "2021 Tesla Model 3 LR AWD", vin: "5YJ3E1EB8MF123456", miles: "41,200" },
  { label: "2022 Toyota Camry SE", vin: "4T1G11AK9NU012345", miles: "19,800" },
  { label: "2024 Chevrolet Silverado 1500 WT", vin: "1GCPAAED5RZ001122", miles: "6,200" },
];

const DEFECT_POOL = [
  { severity: "minor", desc: "Curb rash — right rear wheel" },
  { severity: "minor", desc: "Paint chip — hood leading edge" },
  { severity: "minor", desc: "Light scuff — front bumper lower" },
  { severity: "moderate", desc: "Dent — passenger door panel" },
  { severity: "info", desc: "Windshield — hairline crack top edge" },
];

function generateAppraisal(vehicle) {
  const baseValues = {
    "2023 Ford F-150 XLT 4x4": { wholesale: [29800, 31400], retail: [33999, 35500] },
    "2021 Tesla Model 3 LR AWD": { wholesale: [24600, 26200], retail: [27999, 29500] },
    "2022 Toyota Camry SE": { wholesale: [18200, 19800], retail: [21499, 22999] },
    "2024 Chevrolet Silverado 1500 WT": { wholesale: [36400, 38900], retail: [40999, 43500] },
  };
  const base = baseValues[vehicle.label] || { wholesale: [18000, 20000], retail: [22000, 24000] };
  const wLow = base.wholesale[0], wHigh = base.wholesale[1];
  const rLow = base.retail[0], rHigh = base.retail[1];
  const offer = Math.round((wLow + wHigh) / 2 / 100) * 100;
  const confidence = (87 + Math.floor(Math.random() * 9)).toFixed(1);
  const numDefects = 1 + Math.floor(Math.random() * 3);
  const defects = DEFECT_POOL.slice(0, numDefects);
  const grade = (3.2 + Math.random() * 1.4).toFixed(1);
  return { wLow, wHigh, rLow, rHigh, offer, confidence, defects, grade };
}

export default function AppraiserPage() {
  const [selectedVehicle, setSelectedVehicle] = useState(SAMPLE_VEHICLES[0]);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [currentAngle, setCurrentAngle] = useState("");
  const [result, setResult] = useState(null);
  const [flash, setFlash] = useState(false);
  const [hapticFlash, setHapticFlash] = useState(false);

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

  const defectColors = { minor: "#fbbf24", moderate: "#fca5a5", info: "#7dd3fc" };

  return (
    <div className="flex h-screen" style={{ background: "#000", fontFamily: "'Courier New', monospace" }}>
      <Sidebar />

      {/* Haptic flash */}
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
        {/* Header */}
        <div
          className="sticky top-0 z-10 px-8 py-4"
          style={{ background: "rgba(0,0,0,0.9)", borderBottom: "1px solid #deff9a14" }}
        >
          <div className="text-xs uppercase tracking-widest mb-0.5" style={{ color: "#deff9a66" }}>
            USE CASE — CV VISION
          </div>
          <div className="text-lg font-bold tracking-wide" style={{ color: "#fff" }}>
            VISUAL VEHICLE APPRAISER
          </div>
        </div>

        <div className="px-8 py-6 space-y-8">
          {/* Vehicle selector */}
          <section>
            <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
              SELECT VEHICLE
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
                  <div className="text-xs" style={{ color: "#ffffff44" }}>
                    {v.miles} mi · {v.vin.slice(-6)}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Scan visualizer */}
          <section className="flex flex-col lg:flex-row gap-6">
            {/* Scanner */}
            <div className="flex-1">
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
                360° SCAN VISUALIZER
              </div>
              <div
                className="relative rounded-lg overflow-hidden flex flex-col items-center justify-center"
                style={{
                  background: "#050505",
                  border: "1px solid #deff9a18",
                  minHeight: 280,
                }}
              >
                {/* Rotating ring */}
                <div className="relative flex items-center justify-center" style={{ width: 180, height: 180 }}>
                  {/* Outer ring */}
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
                  {/* Inner ring */}
                  <motion.div
                    animate={scanning ? { rotate: -360 } : { rotate: 0 }}
                    transition={scanning ? { duration: 2.4, repeat: Infinity, ease: "linear" } : { duration: 0.5 }}
                    className="absolute rounded-full"
                    style={{
                      width: 120,
                      height: 120,
                      border: `1.5px solid ${LIME}55`,
                      borderBottomColor: "transparent",
                      borderRightColor: "transparent",
                    }}
                  />
                  {/* Car icon */}
                  <div
                    className="flex flex-col items-center justify-center"
                    style={{
                      width: 72,
                      height: 72,
                      background: "#0a0a0a",
                      border: `1px solid ${scanning ? LIME + "66" : "#deff9a22"}`,
                      borderRadius: "50%",
                      transition: "border-color 0.3s",
                    }}
                  >
                    <Camera size={22} color={scanning ? LIME : "#ffffff44"} />
                    <div
                      className="text-xs mt-1"
                      style={{ color: scanning ? LIME : "#ffffff33", fontSize: "8px", letterSpacing: "0.1em" }}
                    >
                      {scanning ? "SCAN" : "READY"}
                    </div>
                  </div>

                  {/* Progress arc overlay */}
                  {scanning && (
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ pointerEvents: "none" }}
                    >
                      <svg width="180" height="180" viewBox="0 0 180 180" style={{ position: "absolute", top: 0, left: 0 }}>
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
                    </div>
                  )}
                </div>

                {/* Status text */}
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
                    <div className="text-xs" style={{ color: "#deff9a99" }}>
                      SCAN COMPLETE — {SCAN_ANGLES.length} FRAMES CAPTURED
                    </div>
                  ) : (
                    <div className="text-xs" style={{ color: "#ffffff33" }}>
                      360° PHOTOGRAMMETRY READY
                    </div>
                  )}
                  {scanning && (
                    <div className="mt-1 text-xs" style={{ color: "#ffffff44" }}>
                      {scanProgress}% complete
                    </div>
                  )}
                </div>

                {/* CTA button */}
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
                      className="px-6 py-2.5 rounded text-xs font-bold uppercase tracking-widest transition-all duration-150"
                      style={{
                        background: "transparent",
                        color: "#ffffff55",
                        border: "1px solid #deff9a22",
                        cursor: "pointer",
                      }}
                    >
                      RESCAN
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Result panel */}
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
                  <div
                    className="rounded-lg p-5"
                    style={{ background: "#deff9a0a", border: `1.5px solid ${LIME}44` }}
                  >
                    <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "#deff9a88" }}>
                      BINDABLE CASH OFFER
                    </div>
                    <div
                      className="text-4xl font-bold tracking-tight"
                      style={{ color: LIME, fontFamily: "'Courier New', monospace" }}
                    >
                      ${result.offer.toLocaleString()}
                    </div>
                    <div className="mt-1 text-xs" style={{ color: "#ffffff55" }}>
                      Confidence: {result.confidence}% · Condition Grade: {result.grade}/5.0
                    </div>
                    <div className="mt-3 flex gap-4 text-xs" style={{ color: "#ffffff44" }}>
                      <span>Wholesale: ${result.wLow.toLocaleString()}–${result.wHigh.toLocaleString()}</span>
                      <span>Retail: ${result.rLow.toLocaleString()}–${result.rHigh.toLocaleString()}</span>
                    </div>
                    <button
                      onClick={triggerHaptic}
                      className="mt-4 w-full py-2.5 rounded text-xs font-bold uppercase tracking-widest transition-all duration-150"
                      style={{ background: LIME, color: "#000", border: "none", cursor: "pointer" }}
                    >
                      ACCEPT OFFER
                    </button>
                  </div>

                  {/* Defects */}
                  <div
                    className="rounded-lg p-4"
                    style={{ background: "#050505", border: "1px solid #deff9a18" }}
                  >
                    <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "#ffffff33" }}>
                      DEFECTS DETECTED
                    </div>
                    <div className="space-y-2">
                      {result.defects.map((d, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <AlertTriangle size={12} color={defectColors[d.severity]} />
                          <span className="text-xs" style={{ color: "#ffffffcc" }}>
                            {d.desc}
                          </span>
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
