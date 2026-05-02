"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ChevronRight, Check } from "lucide-react";
import { useDealJacketStore } from "@/store/dealJacketStore";
import type { PurchaseType } from "@/types/deal-jacket";

// ─── Design tokens ────────────────────────────────────────────────────────────

const GOLD = "#e8c87a";
const BG_DEEP = "#080b0f";
const BORDER_DIM = "rgba(255,255,255,0.07)";
const TEXT_MID = "#ffffff88";
const TEXT_DIM = "#ffffff44";

// ─── Constants ────────────────────────────────────────────────────────────────

type TermOption = 36 | 48 | 60 | 72;

const TERM_OPTIONS: TermOption[] = [36, 48, 60, 72];

const CREDIT_TIERS = [
  { label: "Excellent",  sublabel: "720+",    apr: 3.9  },
  { label: "Good",       sublabel: "680–719", apr: 5.9  },
  { label: "Fair",       sublabel: "620–679", apr: 8.9  },
  { label: "Rebuilding", sublabel: "< 620",   apr: 12.9 },
];

const MILEAGE_OPTIONS = [
  { label: "10,000 / yr", value: 10_000, residualDelta: +0.02 },
  { label: "12,000 / yr", value: 12_000, residualDelta:  0.00 },
  { label: "15,000 / yr", value: 15_000, residualDelta: -0.03 },
];

const LEASE_TERM        = 36;
const BASE_RESIDUAL_PCT = 0.52;
const BASE_MONEY_FACTOR = 0.00125;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function calcFinancePayment(principal: number, apr: number, termMonths: number): number {
  if (principal <= 0 || termMonths <= 0) return 0;
  const r = apr / 100 / 12;
  if (r === 0) return principal / termMonths;
  return (principal * r * Math.pow(1 + r, termMonths)) / (Math.pow(1 + r, termMonths) - 1);
}

function calcLeasePayment(capCost: number, residual: number, moneyFactor: number, termMonths: number): number {
  if (capCost <= 0 || termMonths <= 0) return 0;
  return Math.max(0, (capCost - residual) / termMonths + (capCost + residual) * moneyFactor);
}

// ─── Tiny primitives ──────────────────────────────────────────────────────────

function SecLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 9, color: `${GOLD}88`, letterSpacing: "0.2em", fontWeight: 700, marginBottom: 12 }}>
      {children}
    </div>
  );
}

function Hr() {
  return <div style={{ height: 1, background: BORDER_DIM, margin: "22px 0" }} />;
}

function BRow({
  label, value, green, bold,
}: { label: string; value: string; green?: boolean; bold?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0" }}>
      <span style={{ fontSize: 11, color: bold ? "#f0ead6" : TEXT_MID, letterSpacing: "0.04em" }}>{label}</span>
      <span style={{ fontSize: 11, color: green ? "#6ee7b7" : bold ? "#f0ead6" : TEXT_MID, fontWeight: bold ? 700 : 400 }}>
        {value}
      </span>
    </div>
  );
}

function SRow({
  label, value, green, bold,
}: { label: string; value: string; green?: boolean; bold?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0" }}>
      <span style={{ fontSize: 10, color: bold ? "#f0ead6" : TEXT_MID, letterSpacing: "0.06em" }}>{label}</span>
      <span style={{ fontSize: 11, color: green ? "#6ee7b7" : bold ? "#f0ead6" : TEXT_MID, fontWeight: bold ? 700 : 400 }}>
        {value}
      </span>
    </div>
  );
}

// ─── Cash panel ───────────────────────────────────────────────────────────────

function CashPanel({
  sellingPrice, tradeCredit, cashTotal, onProceed,
}: {
  sellingPrice: number;
  tradeCredit: number;
  cashTotal: number;
  onProceed: () => void;
}) {
  return (
    <div>
      <div style={{
        background: BG_DEEP, border: `1px solid ${BORDER_DIM}`,
        borderRadius: 8, padding: "24px 22px", marginBottom: 24,
      }}>
        <SecLabel>CASH PURCHASE SUMMARY</SecLabel>
        <BRow label="Vehicle Selling Price" value={fmt(sellingPrice)} />
        {tradeCredit > 0 && (
          <BRow label="Trade-In Equity Applied" value={`-${fmt(tradeCredit)}`} green />
        )}
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "14px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "#f0ead6", fontWeight: 700, letterSpacing: "0.1em" }}>
            TOTAL DUE AT SIGNING
          </span>
          <span style={{ fontSize: 28, fontWeight: 700, color: GOLD }}>{fmt(cashTotal)}</span>
        </div>
      </div>

      <p style={{ fontSize: 11, color: TEXT_DIM, letterSpacing: "0.04em", lineHeight: 1.7, marginBottom: 28 }}>
        No financing required. Pay the full amount at contract signing.
        {tradeCredit > 0 && " Your trade-in equity is applied directly to reduce the balance."}
      </p>

      <motion.button
        onClick={onProceed}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "center",
          gap: 10, padding: "13px 0", borderRadius: 6, border: `1px solid ${GOLD}`,
          background: GOLD, color: "#0a0c10", fontSize: 11, fontWeight: 700,
          fontFamily: "inherit", letterSpacing: "0.14em", cursor: "pointer",
        }}
      >
        <Check size={13} strokeWidth={2.5} />
        PROCEED TO PROTECTION PRODUCTS
        <ChevronRight size={14} strokeWidth={2.5} />
      </motion.button>
    </div>
  );
}

// ─── Finance panel ────────────────────────────────────────────────────────────

interface FinancePanelProps {
  sellingPrice: number;
  tradeCredit: number;
  downPayment: number;
  maxDown: number;
  onDownChange: (v: number) => void;
  termMonths: TermOption;
  onTermChange: (t: TermOption) => void;
  tierIdx: number;
  onTierChange: (i: number) => void;
  monthly: number;
  totalInterest: number;
  totalCost: number;
  netFinanced: number;
}

function FinancePanel({
  sellingPrice, tradeCredit, downPayment, maxDown, onDownChange,
  termMonths, onTermChange, tierIdx, onTierChange,
  monthly, totalInterest, totalCost, netFinanced,
}: FinancePanelProps) {
  const pct = sellingPrice > 0 ? Math.round((downPayment / sellingPrice) * 100) : 0;

  return (
    <div>
      {/* Down payment */}
      <div style={{ marginBottom: 4 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
          <SecLabel>DOWN PAYMENT</SecLabel>
          <span style={{ fontSize: 18, fontWeight: 700, color: "#f0ead6" }}>
            {fmt(downPayment)}{" "}
            <span style={{ fontSize: 10, color: TEXT_DIM, fontWeight: 400 }}>{pct}%</span>
          </span>
        </div>
        <input
          type="range" min={0} max={maxDown} step={500} value={downPayment}
          onChange={(e) => onDownChange(Number(e.target.value))}
          style={{ width: "100%", accentColor: GOLD, cursor: "pointer", display: "block" }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 7 }}>
          <span style={{ fontSize: 9, color: TEXT_DIM }}>$0</span>
          <span style={{ fontSize: 9, color: TEXT_DIM }}>{fmt(maxDown)} (30%)</span>
        </div>
      </div>

      <Hr />

      {/* Term */}
      <div style={{ marginBottom: 4 }}>
        <SecLabel>LOAN TERM</SecLabel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {TERM_OPTIONS.map((t) => (
            <button
              key={t}
              onClick={() => onTermChange(t)}
              style={{
                padding: "10px 0", borderRadius: 5,
                border: `1px solid ${termMonths === t ? GOLD : BORDER_DIM}`,
                background: termMonths === t ? `${GOLD}14` : "transparent",
                color: termMonths === t ? GOLD : TEXT_MID,
                fontSize: 11, fontWeight: 700, fontFamily: "inherit",
                letterSpacing: "0.08em", cursor: "pointer", transition: "all 0.15s",
              }}
            >
              {t} MO
            </button>
          ))}
        </div>
      </div>

      <Hr />

      {/* Credit tier */}
      <div style={{ marginBottom: 4 }}>
        <SecLabel>CREDIT TIER</SecLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {CREDIT_TIERS.map((tier, idx) => {
            const active = tierIdx === idx;
            return (
              <button
                key={tier.label}
                onClick={() => onTierChange(idx)}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "11px 14px", borderRadius: 5,
                  border: `1px solid ${active ? GOLD : BORDER_DIM}`,
                  background: active ? `${GOLD}10` : "transparent",
                  cursor: "pointer", transition: "all 0.15s", fontFamily: "inherit",
                }}
              >
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{
                    width: 16, height: 16, borderRadius: "50%", flexShrink: 0,
                    border: `1.5px solid ${active ? GOLD : "rgba(255,255,255,0.2)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {active && (
                      <div style={{ width: 7, height: 7, borderRadius: "50%", background: GOLD }} />
                    )}
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 11, color: active ? GOLD : "#f0ead6", fontWeight: 700, letterSpacing: "0.08em" }}>
                      {tier.label}
                    </div>
                    <div style={{ fontSize: 9, color: TEXT_DIM, letterSpacing: "0.06em", marginTop: 1 }}>
                      {tier.sublabel}
                    </div>
                  </div>
                </div>
                <span style={{ fontSize: 13, color: active ? GOLD : TEXT_MID, fontWeight: 700 }}>
                  {tier.apr}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Hr />

      {/* Payment breakdown */}
      <div style={{ background: BG_DEEP, border: `1px solid ${BORDER_DIM}`, borderRadius: 8, padding: "20px 22px" }}>
        <SecLabel>PAYMENT BREAKDOWN</SecLabel>
        <div style={{ marginBottom: 16 }}>
          <span style={{ fontSize: 40, fontWeight: 700, color: GOLD, letterSpacing: "-0.03em" }}>
            {fmt(monthly)}
          </span>
          <span style={{ fontSize: 13, color: TEXT_MID, marginLeft: 5 }}>/mo</span>
        </div>
        <BRow label="Principal Financed" value={fmt(netFinanced)} />
        <BRow label={`Interest Over ${termMonths} Months`} value={fmt(totalInterest)} />
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "10px 0" }} />
        <BRow label="Total Cost of Financing" value={fmt(totalCost)} bold />
      </div>
    </div>
  );
}

// ─── Lease panel ──────────────────────────────────────────────────────────────

interface LeasePanelProps {
  msrp: number;
  downPayment: number;
  maxDown: number;
  onDownChange: (v: number) => void;
  moneyFactorStr: string;
  onMFChange: (s: string) => void;
  residualPct: number;
  residualValue: number;
  mileageIdx: number;
  onMileageChange: (i: number) => void;
  monthly: number;
  leaseCapCost: number;
}

function LeasePanel({
  msrp, downPayment, maxDown, onDownChange,
  moneyFactorStr, onMFChange, residualPct, residualValue,
  mileageIdx, onMileageChange, monthly, leaseCapCost,
}: LeasePanelProps) {
  const mfNum = parseFloat(moneyFactorStr) || 0;

  return (
    <div>
      {/* Cap cost reduction */}
      <div style={{ marginBottom: 4 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
          <SecLabel>CAP COST REDUCTION</SecLabel>
          <span style={{ fontSize: 18, fontWeight: 700, color: "#f0ead6" }}>{fmt(downPayment)}</span>
        </div>
        <input
          type="range" min={0} max={maxDown} step={500} value={downPayment}
          onChange={(e) => onDownChange(Number(e.target.value))}
          style={{ width: "100%", accentColor: GOLD, cursor: "pointer", display: "block" }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 7 }}>
          <span style={{ fontSize: 9, color: TEXT_DIM }}>$0</span>
          <span style={{ fontSize: 9, color: TEXT_DIM }}>{fmt(maxDown)} (30%)</span>
        </div>
      </div>

      <Hr />

      {/* Mileage allowance */}
      <div style={{ marginBottom: 4 }}>
        <SecLabel>ANNUAL MILEAGE ALLOWANCE</SecLabel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          {MILEAGE_OPTIONS.map((opt, idx) => (
            <button
              key={opt.value}
              onClick={() => onMileageChange(idx)}
              style={{
                padding: "11px 6px", borderRadius: 5,
                border: `1px solid ${mileageIdx === idx ? GOLD : BORDER_DIM}`,
                background: mileageIdx === idx ? `${GOLD}14` : "transparent",
                color: mileageIdx === idx ? GOLD : TEXT_MID,
                fontSize: 10, fontWeight: 700, fontFamily: "inherit",
                letterSpacing: "0.06em", cursor: "pointer", transition: "all 0.15s",
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <Hr />

      {/* Money factor */}
      <div style={{ marginBottom: 4 }}>
        <SecLabel>MONEY FACTOR</SecLabel>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <input
            type="text"
            value={moneyFactorStr}
            onChange={(e) => onMFChange(e.target.value)}
            placeholder="0.00125"
            style={{
              width: 130, padding: "10px 12px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 5, color: "#f0ead6", fontSize: 13,
              fontFamily: "inherit", letterSpacing: "0.06em", outline: "none",
            }}
          />
          <span style={{ fontSize: 10, color: TEXT_DIM, letterSpacing: "0.04em" }}>
            ≈ {(mfNum * 2400).toFixed(2)}% APR
          </span>
        </div>
      </div>

      <Hr />

      {/* Residual value */}
      <div style={{ marginBottom: 4 }}>
        <SecLabel>RESIDUAL VALUE</SecLabel>
        <div style={{
          background: BG_DEEP, border: `1px solid ${BORDER_DIM}`, borderRadius: 6,
          padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div style={{ fontSize: 10, color: TEXT_DIM, letterSpacing: "0.08em" }}>
            {Math.round(residualPct * 100)}% of MSRP · adjusted for mileage
          </div>
          <span style={{ fontSize: 22, fontWeight: 700, color: "#f0ead6" }}>{fmt(residualValue)}</span>
        </div>
      </div>

      <Hr />

      {/* Lease result */}
      <div style={{ background: BG_DEEP, border: `1px solid ${BORDER_DIM}`, borderRadius: 8, padding: "20px 22px" }}>
        <SecLabel>ESTIMATED LEASE PAYMENT</SecLabel>
        <div style={{ marginBottom: 16 }}>
          <span style={{ fontSize: 40, fontWeight: 700, color: GOLD, letterSpacing: "-0.03em" }}>
            {fmt(monthly)}
          </span>
          <span style={{ fontSize: 13, color: TEXT_MID, marginLeft: 5 }}>/mo</span>
          <span style={{ fontSize: 9, color: TEXT_DIM, marginLeft: 10 }}>{LEASE_TERM} months</span>
        </div>
        <BRow label="Adjusted Cap Cost" value={fmt(leaseCapCost)} />
        <BRow label="Residual Value" value={fmt(residualValue)} />
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "10px 0" }} />
        <BRow label="Total Lease Payments" value={fmt(Math.round(monthly * LEASE_TERM))} bold />
      </div>
    </div>
  );
}

// ─── Summary panel ────────────────────────────────────────────────────────────

function SummaryPanel({
  sellingPrice, tradeCredit, downPayment, netAmount, monthly, purchaseType, termLabel,
}: {
  sellingPrice: number;
  tradeCredit: number;
  downPayment: number;
  netAmount: number;
  monthly: number;
  purchaseType: PurchaseType;
  termLabel: string;
}) {
  return (
    <div style={{
      flex: "0 0 260px", position: "sticky", top: 80,
      background: BG_DEEP, border: `1px solid ${BORDER_DIM}`,
      borderRadius: 8, padding: "22px 20px", alignSelf: "flex-start",
    }}>
      <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.22em", fontWeight: 700, marginBottom: 18 }}>
        ◈ DEAL SUMMARY
      </div>

      <SRow label="Vehicle Price" value={fmt(sellingPrice)} />
      {tradeCredit > 0 && (
        <SRow label="Trade-In Credit" value={`-${fmt(tradeCredit)}`} green />
      )}
      {purchaseType !== "cash" && downPayment > 0 && (
        <SRow label="Down Payment" value={`-${fmt(downPayment)}`} green />
      )}
      <div style={{ height: 1, background: BORDER_DIM, margin: "12px 0" }} />
      <SRow label="Net Amount" value={fmt(netAmount)} bold />

      <div style={{ marginTop: 18 }}>
        {purchaseType === "cash" ? (
          <div style={{
            padding: "16px 14px", background: `${GOLD}10`,
            border: `1px solid ${GOLD}33`, borderRadius: 6, textAlign: "center",
          }}>
            <div style={{ fontSize: 9, color: `${GOLD}88`, letterSpacing: "0.2em", marginBottom: 6 }}>
              CASH PURCHASE
            </div>
            <div style={{ fontSize: 34, fontWeight: 700, color: GOLD, letterSpacing: "-0.02em", lineHeight: 1 }}>
              {fmt(netAmount)}
            </div>
            <div style={{ fontSize: 9, color: TEXT_DIM, marginTop: 6, letterSpacing: "0.06em" }}>
              Due at signing · No financing
            </div>
          </div>
        ) : (
          <div style={{
            padding: "16px 14px", background: `${GOLD}10`,
            border: `1px solid ${GOLD}33`, borderRadius: 6, textAlign: "center",
          }}>
            <div style={{ fontSize: 9, color: `${GOLD}88`, letterSpacing: "0.2em", marginBottom: 6 }}>
              EST. MONTHLY
            </div>
            <div style={{ fontSize: 34, fontWeight: 700, color: GOLD, letterSpacing: "-0.02em", lineHeight: 1 }}>
              {fmt(monthly)}
            </div>
            {termLabel && (
              <div style={{ fontSize: 9, color: TEXT_DIM, marginTop: 6, letterSpacing: "0.06em" }}>
                {termLabel}
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{
        marginTop: 14, padding: "10px 12px",
        background: "rgba(255,255,255,0.02)", border: `1px solid ${BORDER_DIM}`,
        borderRadius: 5, fontSize: 9, color: TEXT_DIM,
        letterSpacing: "0.06em", lineHeight: 1.6, textAlign: "center",
      }}>
        Estimates only. Final terms subject to lender approval.
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function FinanceCalculator() {
  const { vehicle, tradeIn, setFinance, setStatus } = useDealJacketStore();

  const sellingPrice = vehicle?.sellingPrice ?? 0;
  const msrp         = vehicle?.msrp ?? 0;
  const tradeCredit  = tradeIn?.bindableOffer ?? 0;

  // Tab
  const [tab, setTab] = useState<PurchaseType>("finance");

  // Shared down payment (used by both finance and lease tabs)
  const maxDown     = Math.floor((sellingPrice * 0.3) / 500) * 500;
  const initDown    = Math.floor((sellingPrice * 0.1) / 500) * 500;
  const [downPayment, setDownPayment] = useState(initDown);

  // Finance state
  const [termMonths, setTermMonths] = useState<TermOption>(60);
  const [tierIdx, setTierIdx]       = useState(0);

  // Lease state
  const [mileageIdx, setMileageIdx]         = useState(1);
  const [moneyFactor, setMoneyFactor]       = useState(BASE_MONEY_FACTOR);
  const [moneyFactorStr, setMoneyFactorStr] = useState(String(BASE_MONEY_FACTOR));

  function handleMFChange(s: string) {
    setMoneyFactorStr(s);
    const n = parseFloat(s);
    if (!isNaN(n) && n >= 0) setMoneyFactor(n);
  }

  // ── Finance calculations ──
  const apr        = CREDIT_TIERS[tierIdx]?.apr ?? 3.9;
  const netFinanced = Math.max(0, sellingPrice - downPayment - tradeCredit);

  const monthlyFinance = useMemo(
    () => Math.round(calcFinancePayment(netFinanced, apr, termMonths) * 100) / 100,
    [netFinanced, apr, termMonths],
  );
  const totalInterest    = Math.max(0, Math.round((monthlyFinance * termMonths - netFinanced) * 100) / 100);
  const totalCostFinance = downPayment + tradeCredit + netFinanced + totalInterest;

  // ── Lease calculations ──
  const mileageOpt   = MILEAGE_OPTIONS[mileageIdx] ?? MILEAGE_OPTIONS[1];
  const residualPct  = BASE_RESIDUAL_PCT + mileageOpt.residualDelta;
  const residualValue = Math.round(msrp * residualPct);
  const leaseCapCost = Math.max(0, sellingPrice - downPayment - tradeCredit);

  const monthlyLease = useMemo(
    () => Math.round(calcLeasePayment(leaseCapCost, residualValue, moneyFactor, LEASE_TERM) * 100) / 100,
    [leaseCapCost, residualValue, moneyFactor],
  );

  // ── Cash ──
  const cashTotal = Math.max(0, sellingPrice - tradeCredit);

  // ── Summary values (reactive to tab) ──
  const summaryNet     = tab === "cash" ? cashTotal : tab === "finance" ? netFinanced : leaseCapCost;
  const summaryMonthly = tab === "finance" ? monthlyFinance : tab === "lease" ? monthlyLease : 0;
  const summaryDown    = tab === "cash" ? 0 : downPayment;
  const summaryTermLabel =
    tab === "finance"
      ? `${termMonths} months · ${apr}% APR`
      : tab === "lease"
      ? `${LEASE_TERM} months · MF ${moneyFactor.toFixed(5)}`
      : "";

  function handleLockIn() {
    if (tab === "cash") {
      setFinance({
        purchaseType: "cash",
        downPayment: cashTotal,
        tradeAllowance: tradeCredit,
        monthlyPaymentEstimate: 0,
        termMonths: 0,
        apr: 0,
      });
    } else if (tab === "finance") {
      setFinance({
        purchaseType: "finance",
        downPayment,
        tradeAllowance: tradeCredit,
        monthlyPaymentEstimate: monthlyFinance,
        termMonths,
        apr,
      });
    } else {
      setFinance({
        purchaseType: "lease",
        downPayment,
        tradeAllowance: tradeCredit,
        monthlyPaymentEstimate: monthlyLease,
        termMonths: LEASE_TERM,
        apr: parseFloat((moneyFactor * 2400).toFixed(2)),
        residualValue,
        moneyFactor,
      });
    }
    setTimeout(() => setStatus("fi_products"), 300);
  }

  return (
    <div style={{ fontFamily: "'Courier New', Courier, monospace" }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.22em", marginBottom: 5 }}>
          STEP 3 OF 5
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#f0ead6", letterSpacing: "0.06em" }}>
          FINANCE & PAYMENT
        </div>
        <div style={{ fontSize: 11, color: "#ffffff44", marginTop: 5, letterSpacing: "0.04em" }}>
          Structure your deal. All numbers update in real time.
        </div>
      </div>

      {/* Two-column layout */}
      <div style={{ display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap" }}>
        {/* Left: Configurator */}
        <div style={{ flex: "1 1 460px", minWidth: 0 }}>
          {/* Purchase type tabs */}
          <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.08)", marginBottom: 28 }}>
            {(["cash", "finance", "lease"] as PurchaseType[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  padding: "10px 24px", background: "transparent", border: "none",
                  borderBottom: `2px solid ${tab === t ? GOLD : "transparent"}`,
                  color: tab === t ? GOLD : TEXT_MID,
                  fontSize: 11, fontWeight: 700, fontFamily: "inherit",
                  letterSpacing: "0.14em", cursor: "pointer", transition: "all 0.15s",
                  marginBottom: -1, textTransform: "uppercase",
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {tab === "cash" && (
              <motion.div
                key="cash"
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}
              >
                <CashPanel
                  sellingPrice={sellingPrice}
                  tradeCredit={tradeCredit}
                  cashTotal={cashTotal}
                  onProceed={handleLockIn}
                />
              </motion.div>
            )}

            {tab === "finance" && (
              <motion.div
                key="finance"
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}
              >
                <FinancePanel
                  sellingPrice={sellingPrice}
                  tradeCredit={tradeCredit}
                  downPayment={downPayment}
                  maxDown={maxDown}
                  onDownChange={setDownPayment}
                  termMonths={termMonths}
                  onTermChange={setTermMonths}
                  tierIdx={tierIdx}
                  onTierChange={setTierIdx}
                  monthly={monthlyFinance}
                  totalInterest={totalInterest}
                  totalCost={totalCostFinance}
                  netFinanced={netFinanced}
                />
              </motion.div>
            )}

            {tab === "lease" && (
              <motion.div
                key="lease"
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}
              >
                <LeasePanel
                  msrp={msrp}
                  downPayment={downPayment}
                  maxDown={maxDown}
                  onDownChange={setDownPayment}
                  moneyFactorStr={moneyFactorStr}
                  onMFChange={handleMFChange}
                  residualPct={residualPct}
                  residualValue={residualValue}
                  mileageIdx={mileageIdx}
                  onMileageChange={setMileageIdx}
                  monthly={monthlyLease}
                  leaseCapCost={leaseCapCost}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Lock In CTA — cash has its own inline button */}
          {tab !== "cash" && (
            <motion.button
              onClick={handleLockIn}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              style={{
                marginTop: 28, width: "100%", display: "flex",
                alignItems: "center", justifyContent: "center",
                gap: 10, padding: "13px 0", borderRadius: 6,
                border: `1px solid ${GOLD}`, background: GOLD, color: "#0a0c10",
                fontSize: 11, fontWeight: 700, fontFamily: "inherit",
                letterSpacing: "0.14em", cursor: "pointer",
              }}
            >
              <Lock size={13} strokeWidth={2.5} />
              LOCK IN THESE NUMBERS
              <ChevronRight size={14} strokeWidth={2.5} />
            </motion.button>
          )}
        </div>

        {/* Right: Live summary */}
        <SummaryPanel
          sellingPrice={sellingPrice}
          tradeCredit={tradeCredit}
          downPayment={summaryDown}
          netAmount={summaryNet}
          monthly={summaryMonthly}
          purchaseType={tab}
          termLabel={summaryTermLabel}
        />
      </div>
    </div>
  );
}
