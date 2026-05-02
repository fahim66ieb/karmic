"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronDown, Loader2, BadgeCheck, TrendingDown, TrendingUp, ArrowRight } from "lucide-react";
import { useDealJacketStore } from "@/store/dealJacketStore";
import type { TradeCondition, TradeIn } from "@/types/deal-jacket";

// ─── Design tokens ────────────────────────────────────────────────────────────

const GOLD = "#e8c87a";
const BG_CARD = "#0e1117";
const BORDER_DIM = "rgba(255,255,255,0.07)";
const BORDER_INPUT = "rgba(255,255,255,0.1)";

// ─── Static data ──────────────────────────────────────────────────────────────

const YEARS = Array.from({ length: 11 }, (_, i) => 2025 - i); // 2025 → 2015

const MAKES = [
  "Acura", "Audi", "BMW", "Buick", "Cadillac", "Chevrolet", "Chrysler",
  "Dodge", "Ford", "GMC", "Honda", "Hyundai", "Infiniti", "Jaguar", "Jeep",
  "Kia", "Land Rover", "Lexus", "Lincoln", "Mazda", "Mercedes-Benz",
  "Mitsubishi", "Nissan", "Porsche", "Ram", "Subaru", "Tesla", "Toyota",
  "Volkswagen", "Volvo",
];

const CONDITIONS: { value: TradeCondition; label: string; desc: string }[] = [
  { value: "excellent", label: "Excellent", desc: "No visible wear. Like new interior and exterior." },
  { value: "good",      label: "Good",      desc: "Minor blemishes only. Well maintained." },
  { value: "fair",      label: "Fair",       desc: "Some dents, scratches, or mechanical issues." },
  { value: "poor",      label: "Poor",       desc: "Significant damage or high mechanical need." },
];

// ─── Appraisal logic ──────────────────────────────────────────────────────────

const BASE_BY_YEAR: Record<number, number> = {
  2015: 8_000,  2016: 9_000,  2017: 11_000, 2018: 13_000, 2019: 15_000,
  2020: 18_000, 2021: 22_000, 2022: 26_000, 2023: 30_000, 2024: 34_000,
  2025: 38_000,
};

const CONDITION_MULTIPLIER: Record<TradeCondition, number> = {
  excellent: 1.00,
  good:      0.88,
  fair:      0.72,
  poor:      0.55,
};

interface AppraisalBreakdown {
  baseValue: number;
  conditionAdjustment: number;
  mileageAdjustment: number;
  bindableOffer: number;
  elapsedMs: number;
}

function appraise(year: number, condition: TradeCondition, mileage: number): AppraisalBreakdown {
  const base = BASE_BY_YEAR[year] ?? 10_000;
  const expectedMiles = (2026 - year) * 12_000;
  const excessMiles = Math.max(0, mileage - expectedMiles);
  const mileagePenalty = Math.round(excessMiles * 0.08);
  const conditionMultiplier = CONDITION_MULTIPLIER[condition];
  const afterCondition = Math.round(base * conditionMultiplier);
  const conditionAdjustment = afterCondition - base;
  const bindableOffer = Math.max(500, afterCondition - mileagePenalty);
  // Round to nearest $50 for a realistic look
  const roundedOffer = Math.round(bindableOffer / 50) * 50;

  return {
    baseValue: base,
    conditionAdjustment,
    mileageAdjustment: -mileagePenalty,
    bindableOffer: roundedOffer,
    elapsedMs: 1_800 + Math.floor(Math.random() * 600),
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function fmtSigned(n: number) {
  return (n >= 0 ? "+" : "") + fmt(n);
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 9, color: `${GOLD}88`, letterSpacing: "0.18em", marginBottom: 7, fontWeight: 700 }}>
      {children}
    </div>
  );
}

function StyledSelect({
  value, onChange, children, placeholder,
}: {
  value: string; onChange: (v: string) => void; children: React.ReactNode; placeholder?: string;
}) {
  return (
    <div style={{ position: "relative" }}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "9px 32px 9px 12px",
          background: "#060810",
          border: `1px solid ${value ? `${GOLD}44` : BORDER_INPUT}`,
          borderRadius: 5,
          color: value ? "#f0ead6" : "#ffffff33",
          fontSize: 12,
          fontFamily: "'Courier New', Courier, monospace",
          letterSpacing: "0.04em",
          cursor: "pointer",
          appearance: "none",
          outline: "none",
          transition: "border-color 0.15s",
        }}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {children}
      </select>
      <ChevronDown
        size={13}
        style={{
          position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
          color: "#ffffff33", pointerEvents: "none",
        }}
      />
    </div>
  );
}

function StyledInput({
  value, onChange, placeholder, type = "text",
}: {
  value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%",
        padding: "9px 12px",
        background: "#060810",
        border: `1px solid ${value ? `${GOLD}44` : BORDER_INPUT}`,
        borderRadius: 5,
        color: "#f0ead6",
        fontSize: 12,
        fontFamily: "'Courier New', Courier, monospace",
        letterSpacing: "0.04em",
        outline: "none",
        transition: "border-color 0.15s",
        boxSizing: "border-box",
      }}
      onFocus={(e) => { e.currentTarget.style.borderColor = `${GOLD}88`; }}
      onBlur={(e) => { e.currentTarget.style.borderColor = value ? `${GOLD}44` : BORDER_INPUT; }}
    />
  );
}

function BreakdownRow({
  label, amount, icon, highlight,
}: {
  label: string; amount: number; icon?: React.ReactNode; highlight?: boolean;
}) {
  const isNegative = amount < 0;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "9px 0",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 7, color: "#8096AD", fontSize: 11 }}>
        {icon}
        {label}
      </div>
      <span
        style={{
          fontSize: 12,
          fontWeight: highlight ? 700 : 400,
          color: highlight ? GOLD : isNegative ? "#fca5a5" : "#6ee7b7",
          letterSpacing: "0.02em",
        }}
      >
        {highlight ? fmt(amount) : fmtSigned(amount)}
      </span>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function TradeInAppraiser() {
  const { vehicle, tradeIn, setTradeIn, setStatus } = useDealJacketStore();

  // Form state
  const [year, setYear]       = useState<string>("");
  const [make, setMake]       = useState<string>("");
  const [model, setModel]     = useState<string>("");
  const [mileage, setMileage] = useState<string>("");
  const [condition, setCondition] = useState<TradeCondition | "">("");

  // Appraisal state
  const [loading, setLoading]           = useState(false);
  const [breakdown, setBreakdown]       = useState<AppraisalBreakdown | null>(null);
  const [applied, setApplied]           = useState(false);
  const startTimeRef = useRef<number>(0);

  const formComplete = year && make && model.trim() && mileage && condition;

  // Pre-populate from a trade-in already set by CV Appraiser
  useEffect(() => {
    if (tradeIn && !breakdown) {
      setYear(String(tradeIn.year));
      setMake(tradeIn.make);
      setModel(tradeIn.model);
      setMileage(String(tradeIn.mileage));
      setCondition(tradeIn.condition as TradeCondition);
      setBreakdown({
        baseValue: tradeIn.aiEstimatedValue,
        conditionAdjustment: 0,
        mileageAdjustment: 0,
        bindableOffer: tradeIn.bindableOffer,
        elapsedMs: tradeIn.appraisalElapsedMs ?? 0,
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleAppraise() {
    if (!formComplete) return;
    setLoading(true);
    setBreakdown(null);
    startTimeRef.current = Date.now();

    const result = appraise(Number(year), condition as TradeCondition, Number(mileage));

    setTimeout(() => {
      setLoading(false);
      setBreakdown({ ...result, elapsedMs: Date.now() - startTimeRef.current });
    }, 2000);
  }

  function handleApply() {
    if (!breakdown) return;
    const tradeIn: TradeIn = {
      year: Number(year),
      make,
      model: model.trim(),
      trim: "",
      mileage: Number(mileage),
      condition: condition as TradeCondition,
      aiEstimatedValue: breakdown.baseValue + breakdown.conditionAdjustment,
      bindableOffer: breakdown.bindableOffer,
      isBindable: true,
      appraisalElapsedMs: breakdown.elapsedMs,
    };
    setTradeIn(tradeIn);
    setApplied(true);
    setTimeout(() => setStatus("finance"), 600);
  }

  function handleSkip() {
    setStatus("finance");
  }

  return (
    <div style={{ fontFamily: "'Courier New', Courier, monospace" }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.22em", marginBottom: 5 }}>
          STEP 2 OF 5 · PILLAR 01 — CV APPRAISER
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#f0ead6", letterSpacing: "0.06em" }}>
          TRADE-IN APPRAISAL
        </div>
        <div style={{ fontSize: 11, color: "#4E6070", marginTop: 5 }}>
          Get a bindable cash offer in under 2 minutes. No obligation.
          {vehicle && (
            <span style={{ color: `${GOLD}77`, marginLeft: 8 }}>
              Applying toward your {vehicle.year} {vehicle.make} {vehicle.model}.
            </span>
          )}
        </div>
      </div>

      {tradeIn && breakdown && (
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 16px", marginBottom: 20,
          background: `${GOLD}08`, border: `1px solid ${GOLD}33`,
          borderRadius: 6,
        }}>
          <span style={{ fontSize: 13, color: GOLD }}>◈</span>
          <span style={{ fontSize: 10, color: `${GOLD}cc`, letterSpacing: "0.08em" }}>
            CV APPRAISER OFFER IMPORTED — Review below and apply to your deal
          </span>
        </div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
        {/* ── LEFT: Form ─────────────────────────────────────────────────── */}
        <div
          style={{
            flex: "1 1 300px",
            minWidth: 0,
            background: BG_CARD,
            border: `1px solid ${BORDER_DIM}`,
            borderRadius: 8,
            padding: "24px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ fontSize: 10, color: `${GOLD}88`, letterSpacing: "0.15em", fontWeight: 700 }}>
            YOUR TRADE-IN VEHICLE
          </div>

          {/* Year + Make row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <Label>YEAR</Label>
              <StyledSelect value={year} onChange={setYear} placeholder="Select year">
                {YEARS.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </StyledSelect>
            </div>
            <div>
              <Label>MAKE</Label>
              <StyledSelect value={make} onChange={setMake} placeholder="Select make">
                {MAKES.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </StyledSelect>
            </div>
          </div>

          {/* Model */}
          <div>
            <Label>MODEL</Label>
            <StyledInput
              value={model}
              onChange={setModel}
              placeholder="e.g. Camry LE, F-150 XLT"
            />
          </div>

          {/* Mileage */}
          <div>
            <Label>CURRENT MILEAGE</Label>
            <StyledInput
              value={mileage}
              onChange={(v) => setMileage(v.replace(/\D/g, ""))}
              placeholder="e.g. 42000"
              type="text"
            />
            {mileage && (
              <div style={{ fontSize: 9, color: "#4E6070", marginTop: 5 }}>
                {Number(mileage).toLocaleString()} miles
              </div>
            )}
          </div>

          {/* Condition */}
          <div>
            <Label>CONDITION</Label>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {CONDITIONS.map((c) => {
                const active = condition === c.value;
                return (
                  <button
                    key={c.value}
                    onClick={() => setCondition(c.value)}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      padding: "10px 12px",
                      borderRadius: 5,
                      border: `1px solid ${active ? `${GOLD}66` : BORDER_INPUT}`,
                      background: active ? `${GOLD}0e` : "transparent",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.15s",
                      fontFamily: "inherit",
                    }}
                  >
                    {/* Radio dot */}
                    <div
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        border: `1.5px solid ${active ? GOLD : "#ffffff33"}`,
                        background: active ? GOLD : "transparent",
                        flexShrink: 0,
                        marginTop: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.15s",
                      }}
                    >
                      {active && (
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#0a0c10" }} />
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: active ? 700 : 400, color: active ? GOLD : "#8096AD", letterSpacing: "0.04em" }}>
                        {c.label}
                      </div>
                      <div style={{ fontSize: 10, color: "#4E6070", marginTop: 2, letterSpacing: "0.02em" }}>
                        {c.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={handleAppraise}
            disabled={!formComplete || loading}
            style={{
              width: "100%",
              padding: "12px 0",
              borderRadius: 6,
              border: `1px solid ${formComplete && !loading ? GOLD : "rgba(255,255,255,0.1)"}`,
              background: formComplete && !loading ? GOLD : "transparent",
              color: formComplete && !loading ? "#0a0c10" : "#ffffff22",
              fontSize: 11,
              fontWeight: 700,
              fontFamily: "inherit",
              letterSpacing: "0.14em",
              cursor: formComplete && !loading ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              transition: "all 0.18s",
              marginTop: 4,
            }}
          >
            {loading ? (
              <>
                <Loader2 size={13} style={{ animation: "spin 1s linear infinite" }} />
                ANALYZING VEHICLE...
              </>
            ) : (
              "GET INSTANT OFFER"
            )}
          </button>

          {!formComplete && !loading && (
            <div style={{ textAlign: "center", fontSize: 10, color: "#4E6070", marginTop: -8 }}>
              Complete all fields to get your offer
            </div>
          )}
        </div>

        {/* ── RIGHT: Result / idle state ─────────────────────────────────── */}
        <div style={{ flex: "1 1 280px", minWidth: 0 }}>
          <AnimatePresence mode="wait">
            {/* Loading skeleton */}
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  background: BG_CARD,
                  border: `1px solid ${BORDER_DIM}`,
                  borderRadius: 8,
                  padding: "32px 24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: 340,
                  gap: 16,
                }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Loader2 size={28} color={GOLD} />
                </motion.div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: GOLD, letterSpacing: "0.15em", marginBottom: 6 }}>
                    AI APPRAISING YOUR VEHICLE
                  </div>
                  <LoadingStep label="Pulling market comparables..." delay={0} />
                  <LoadingStep label="Applying condition & mileage model..." delay={0.5} />
                  <LoadingStep label="Generating bindable offer..." delay={1.1} />
                </div>
              </motion.div>
            )}

            {/* Offer result */}
            {!loading && breakdown && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: BG_CARD,
                  border: `1px solid ${applied ? `${GOLD}88` : `${GOLD}44`}`,
                  borderRadius: 8,
                  overflow: "hidden",
                }}
              >
                {/* Offer header */}
                <div
                  style={{
                    background: `${GOLD}0a`,
                    borderBottom: `1px solid ${GOLD}22`,
                    padding: "20px 24px",
                  }}
                >
                  <div style={{ fontSize: 9, color: `${GOLD}88`, letterSpacing: "0.2em", marginBottom: 6 }}>
                    BINDABLE CASH OFFER
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 12, marginBottom: 10 }}>
                    <motion.div
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                      style={{ fontSize: 42, fontWeight: 700, color: GOLD, letterSpacing: "-0.02em", lineHeight: 1 }}
                    >
                      {fmt(breakdown.bindableOffer)}
                    </motion.div>
                  </div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "4px 10px",
                      borderRadius: 4,
                      background: `${GOLD}18`,
                      border: `1px solid ${GOLD}44`,
                    }}
                  >
                    <BadgeCheck size={11} color={GOLD} />
                    <span style={{ fontSize: 9, color: GOLD, letterSpacing: "0.12em", fontWeight: 700 }}>
                      BINDABLE OFFER — VALID 7 DAYS
                    </span>
                  </div>
                  <div style={{ fontSize: 9, color: "#4E6070", marginTop: 8 }}>
                    {year} {make} {model} · {Number(mileage).toLocaleString()} mi · {condition.charAt(0).toUpperCase() + condition.slice(1)}
                    <span style={{ marginLeft: 8 }}>
                      · Appraised in {(breakdown.elapsedMs / 1000).toFixed(1)}s
                    </span>
                  </div>
                </div>

                {/* Breakdown */}
                <div style={{ padding: "16px 24px" }}>
                  <div style={{ fontSize: 9, color: "#4E6070", letterSpacing: "0.15em", marginBottom: 4 }}>
                    OFFER BREAKDOWN
                  </div>
                  <BreakdownRow
                    label="Base Market Value"
                    amount={breakdown.baseValue}
                    icon={<TrendingUp size={11} />}
                    highlight
                  />
                  <BreakdownRow
                    label={`Condition Adjustment (${condition})`}
                    amount={breakdown.conditionAdjustment}
                    icon={<TrendingDown size={11} />}
                  />
                  <BreakdownRow
                    label="Mileage Adjustment"
                    amount={breakdown.mileageAdjustment}
                    icon={<TrendingDown size={11} />}
                  />
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingTop: 12,
                      marginTop: 4,
                    }}
                  >
                    <span style={{ fontSize: 11, color: "#8096AD", fontWeight: 700, letterSpacing: "0.06em" }}>
                      BINDABLE OFFER
                    </span>
                    <span style={{ fontSize: 18, fontWeight: 700, color: GOLD }}>
                      {fmt(breakdown.bindableOffer)}
                    </span>
                  </div>
                </div>

                {/* Apply CTA */}
                <div style={{ padding: "0 24px 20px" }}>
                  <button
                    onClick={handleApply}
                    disabled={applied}
                    style={{
                      width: "100%",
                      padding: "11px 0",
                      borderRadius: 6,
                      border: `1px solid ${applied ? `${GOLD}44` : GOLD}`,
                      background: applied ? `${GOLD}18` : GOLD,
                      color: applied ? GOLD : "#0a0c10",
                      fontSize: 11,
                      fontWeight: 700,
                      fontFamily: "inherit",
                      letterSpacing: "0.14em",
                      cursor: applied ? "default" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      transition: "all 0.2s",
                    }}
                  >
                    {applied ? (
                      <>
                        <BadgeCheck size={13} />
                        APPLIED TO DEAL · CONTINUING...
                      </>
                    ) : (
                      <>
                        APPLY TO MY DEAL
                        <ArrowRight size={13} strokeWidth={2.5} />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Idle placeholder */}
            {!loading && !breakdown && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  background: BG_CARD,
                  border: `1px solid ${BORDER_DIM}`,
                  borderRadius: 8,
                  padding: 32,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: 340,
                  gap: 12,
                }}
              >
                <div style={{ fontSize: 32, color: `${GOLD}22` }}>◈</div>
                <div style={{ fontSize: 10, color: "#4E6070", letterSpacing: "0.12em", textAlign: "center", maxWidth: 200 }}>
                  Complete the form to receive your AI-generated bindable offer.
                </div>
                <div
                  style={{
                    marginTop: 8,
                    padding: "10px 16px",
                    borderRadius: 6,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    fontSize: 10,
                    color: "#4E6070",
                    letterSpacing: "0.06em",
                    textAlign: "center",
                  }}
                >
                  No hard credit pull · No obligation
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Skip option */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24 }}>
        <button
          onClick={handleSkip}
          style={{
            background: "transparent",
            border: "none",
            color: "#4E6070",
            fontSize: 11,
            fontFamily: "inherit",
            letterSpacing: "0.06em",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: 0,
          }}
        >
          Skip — No Trade-In
          <ChevronRight size={13} />
        </button>
        <div style={{ fontSize: 10, color: "#4E6070", letterSpacing: "0.04em" }}>
          You can add a trade-in at the dealership too.
        </div>
      </div>
    </div>
  );
}

// ─── Loading step sub-component ───────────────────────────────────────────────

function LoadingStep({ label, delay }: { label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3 }}
      style={{
        fontSize: 10,
        color: "#4E6070",
        letterSpacing: "0.04em",
        marginTop: 7,
        display: "flex",
        alignItems: "center",
        gap: 7,
      }}
    >
      <div style={{ width: 4, height: 4, borderRadius: "50%", background: `${GOLD}66`, flexShrink: 0 }} />
      {label}
    </motion.div>
  );
}

// ─── Global spin keyframe (injected once) ─────────────────────────────────────

if (typeof document !== "undefined") {
  const id = "dj-spin-kf";
  if (!document.getElementById(id)) {
    const s = document.createElement("style");
    s.id = id;
    s.textContent = "@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }";
    document.head.appendChild(s);
  }
}
