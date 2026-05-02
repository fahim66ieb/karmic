"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, ChevronRight, Pencil, Mail, Calendar, X,
  ShieldCheck, Banknote, Sparkles, CircleDot,
} from "lucide-react";
import { useDealJacketStore } from "@/store/dealJacketStore";
import type { DealStatus, FIProductId } from "@/types/deal-jacket";

// ─── Design tokens ────────────────────────────────────────────────────────────

const GOLD       = "#e8c87a";
const BG_DEEP    = "#080b0f";
const BG_CARD    = "#0e1117";
const BORDER_DIM = "rgba(255,255,255,0.07)";
const TEXT_MID   = "#ffffff88";
const TEXT_DIM   = "#ffffff44";

// ─── F&I marketing names (mirrors FIProducts step) ───────────────────────────

const FI_MARKETING: Record<FIProductId, { name: string; price: number; color: string }> = {
  extended_warranty: { name: "AutoNation Guard",              price: 2400, color: GOLD       },
  gap:               { name: "Loan/Lease Payoff Protection",  price: 695,  color: "#7dd3fc"  },
  paint_protection:  { name: "Interior & Exterior Shield",    price: 899,  color: "#6ee7b7"  },
  tire_wheel:        { name: "Road Hazard Coverage",          price: 499,  color: "#c4b5fd"  },
  key_replacement:   { name: "Key Replacement",               price: 295,  color: "#fb923c"  },
};

function FIIcon({ id, color, size = 13 }: { id: FIProductId; color: string; size?: number }) {
  const p = { size, color, strokeWidth: 1.5 };
  switch (id) {
    case "extended_warranty": return <ShieldCheck {...p} />;
    case "gap":               return <Banknote {...p} />;
    case "paint_protection":  return <Sparkles {...p} />;
    case "tire_wheel":        return <CircleDot {...p} />;
    default:                  return <ShieldCheck {...p} />;
  }
}

// ─── Appointment slots ────────────────────────────────────────────────────────

const APPT_SLOTS = [
  { id: "a", day: "Today",    time: "3:00 PM – 4:00 PM"   },
  { id: "b", day: "Tomorrow", time: "10:00 AM – 11:00 AM" },
  { id: "c", day: "Tomorrow", time: "2:30 PM – 3:30 PM"   },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function generateDealCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

// ─── Primitives ───────────────────────────────────────────────────────────────

function DRow({
  label, value, sub, green, bold, dim, large,
}: {
  label: string; value: string; sub?: string;
  green?: boolean; bold?: boolean; dim?: boolean; large?: boolean;
}) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0" }}>
      <div>
        <span style={{ fontSize: 11, color: bold ? "#f0ead6" : dim ? TEXT_DIM : TEXT_MID, letterSpacing: "0.04em" }}>
          {label}
        </span>
        {sub && (
          <div style={{ fontSize: 9, color: TEXT_DIM, letterSpacing: "0.08em", marginTop: 1 }}>{sub}</div>
        )}
      </div>
      <span style={{
        fontSize: large ? 22 : 11,
        color: green ? "#6ee7b7" : bold ? "#f0ead6" : dim ? TEXT_DIM : TEXT_MID,
        fontWeight: bold || large ? 700 : 400,
        letterSpacing: large ? "-0.01em" : "0.02em",
      }}>
        {value}
      </span>
    </div>
  );
}

function Hr({ gold }: { gold?: boolean }) {
  return (
    <div style={{
      height: 1,
      background: gold ? `${GOLD}33` : BORDER_DIM,
      margin: "12px 0",
    }} />
  );
}

function ReviewSection({
  title, targetStatus, onEdit, children, accent,
}: {
  title: string;
  targetStatus: DealStatus;
  onEdit: (s: DealStatus) => void;
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div style={{
      background: accent ? `${GOLD}05` : BG_CARD,
      border: `1px solid ${accent ? `${GOLD}22` : BORDER_DIM}`,
      borderRadius: 8,
      marginBottom: 14,
      overflow: "hidden",
    }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "13px 20px",
        borderBottom: `1px solid ${accent ? `${GOLD}18` : BORDER_DIM}`,
      }}>
        <span style={{
          fontSize: 9, color: accent ? `${GOLD}bb` : `${GOLD}77`,
          letterSpacing: "0.2em", fontWeight: 700,
        }}>
          {title}
        </span>
        <button
          onClick={() => onEdit(targetStatus)}
          style={{
            display: "flex", alignItems: "center", gap: 5,
            background: "transparent", border: "none",
            color: TEXT_DIM, fontSize: 9, letterSpacing: "0.12em",
            cursor: "pointer", fontFamily: "inherit",
            padding: "3px 8px", borderRadius: 3,
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = TEXT_MID)}
          onMouseLeave={(e) => (e.currentTarget.style.color = TEXT_DIM)}
        >
          <Pencil size={9} />
          EDIT
        </button>
      </div>
      <div style={{ padding: "16px 20px" }}>{children}</div>
    </div>
  );
}

// ─── Toast ────────────────────────────────────────────────────────────────────

function Toast({ visible, onDismiss }: { visible: boolean; onDismiss: () => void }) {
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(onDismiss, 3200);
    return () => clearTimeout(t);
  }, [visible, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.22 }}
          style={{
            position: "fixed", bottom: 36,
            left: "50%", x: "-50%",
            background: BG_CARD,
            border: `1px solid ${GOLD}44`,
            borderRadius: 8,
            padding: "12px 22px",
            display: "flex", alignItems: "center", gap: 10,
            zIndex: 9999,
            boxShadow: `0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px ${GOLD}18`,
            fontFamily: "'Courier New', Courier, monospace",
            whiteSpace: "nowrap",
          }}
        >
          <div style={{
            width: 22, height: 22, borderRadius: "50%",
            background: `${GOLD}22`, border: `1px solid ${GOLD}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}>
            <Check size={11} color={GOLD} strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: 11, color: "#f0ead6", letterSpacing: "0.06em" }}>
            Deal saved! Check your email.
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Appointment modal ────────────────────────────────────────────────────────

function AppointmentModal({
  dealCode, onClose,
}: {
  dealCode: string;
  onClose: () => void;
}) {
  const [selectedSlotId, setSelectedSlotId] = useState("b");
  const [confirmed, setConfirmed] = useState(false);

  const slot = APPT_SLOTS.find((s) => s.id === selectedSlotId)!;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      style={{
        position: "fixed", inset: 0, zIndex: 9000,
        background: "rgba(0,0,0,0.78)",
        backdropFilter: "blur(4px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24,
        fontFamily: "'Courier New', Courier, monospace",
      }}
      onClick={(e) => { if (e.target === e.currentTarget && !confirmed) onClose(); }}
    >
      <AnimatePresence mode="wait">
        {!confirmed ? (
          /* ── Slot selection ── */
          <motion.div
            key="select"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -16 }}
            transition={{ duration: 0.22 }}
            style={{
              background: BG_CARD,
              border: `1px solid ${BORDER_DIM}`,
              borderRadius: 12,
              padding: "32px 32px 28px",
              width: "100%", maxWidth: 440,
              boxShadow: "0 24px 64px rgba(0,0,0,0.7)",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
              <div>
                <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.22em", marginBottom: 6 }}>
                  ◈ SCHEDULE APPOINTMENT
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#f0ead6", letterSpacing: "0.06em" }}>
                  Choose a Time
                </div>
              </div>
              <button
                onClick={onClose}
                style={{
                  background: "transparent", border: "none",
                  color: TEXT_DIM, cursor: "pointer",
                  display: "flex", alignItems: "flex-start", padding: 2,
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ fontSize: 11, color: TEXT_MID, letterSpacing: "0.04em", marginBottom: 20, lineHeight: 1.6 }}>
              Your advisor will have your complete Deal Jacket ready before you arrive.
            </div>

            {/* Slots */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 28 }}>
              {APPT_SLOTS.map((s) => {
                const active = selectedSlotId === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSlotId(s.id)}
                    style={{
                      display: "flex", alignItems: "center", gap: 14,
                      padding: "14px 16px", borderRadius: 7,
                      border: `1px solid ${active ? GOLD : BORDER_DIM}`,
                      background: active ? `${GOLD}0e` : "transparent",
                      cursor: "pointer", fontFamily: "inherit",
                      transition: "all 0.15s",
                    }}
                  >
                    <div style={{
                      width: 18, height: 18, borderRadius: "50%", flexShrink: 0,
                      border: `1.5px solid ${active ? GOLD : "rgba(255,255,255,0.2)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {active && (
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: GOLD }} />
                      )}
                    </div>
                    <div style={{ textAlign: "left" }}>
                      <div style={{ fontSize: 12, color: active ? GOLD : "#f0ead6", fontWeight: 700, letterSpacing: "0.06em" }}>
                        {s.day}
                      </div>
                      <div style={{ fontSize: 10, color: TEXT_MID, marginTop: 2, letterSpacing: "0.04em" }}>
                        {s.time}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Confirm */}
            <motion.button
              onClick={() => setConfirmed(true)}
              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
              style={{
                width: "100%", display: "flex", alignItems: "center",
                justifyContent: "center", gap: 8, padding: "13px 0",
                borderRadius: 7, border: `1px solid ${GOLD}`,
                background: GOLD, color: "#0a0c10",
                fontSize: 11, fontWeight: 700, fontFamily: "inherit",
                letterSpacing: "0.14em", cursor: "pointer",
              }}
            >
              <Calendar size={13} strokeWidth={2.5} />
              CONFIRM APPOINTMENT
              <ChevronRight size={14} strokeWidth={2.5} />
            </motion.button>
          </motion.div>

        ) : (
          /* ── Success state ── */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
              background: BG_DEEP,
              border: `1px solid ${GOLD}22`,
              borderRadius: 14,
              padding: "44px 36px 36px",
              width: "100%", maxWidth: 480,
              textAlign: "center",
              boxShadow: `0 0 0 1px ${GOLD}12, 0 32px 80px rgba(0,0,0,0.8), 0 0 80px ${GOLD}0c`,
            }}
          >
            {/* Diamond glow */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 280, damping: 18 }}
              style={{ marginBottom: 28 }}
            >
              <div style={{
                display: "inline-flex",
                alignItems: "center", justifyContent: "center",
                width: 80, height: 80, borderRadius: "50%",
                background: `${GOLD}14`,
                border: `2px solid ${GOLD}`,
                boxShadow: `0 0 48px ${GOLD}55, 0 0 96px ${GOLD}22, inset 0 0 20px ${GOLD}0c`,
                fontSize: 34, color: GOLD, lineHeight: 1,
              }}>
                ◈
              </div>
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
            >
              <div style={{
                fontSize: 24, fontWeight: 700, color: "#f0ead6",
                letterSpacing: "0.1em", marginBottom: 12,
              }}>
                YOU&apos;RE ALL SET
              </div>
              <div style={{
                fontSize: 12, color: TEXT_MID, letterSpacing: "0.04em",
                lineHeight: 1.75, maxWidth: 320, margin: "0 auto 30px",
              }}>
                Your Deal Jacket is saved. Show this code at the dealership —
                your advisor will have everything ready.
              </div>
            </motion.div>

            {/* Deal Code */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.44 }}
              style={{ marginBottom: 20 }}
            >
              <div style={{
                fontSize: 9, color: `${GOLD}77`,
                letterSpacing: "0.24em", marginBottom: 10,
              }}>
                DEAL CODE
              </div>
              <div style={{
                display: "inline-block",
                padding: "16px 32px",
                background: `${GOLD}0c`,
                border: `1px solid ${GOLD}44`,
                borderRadius: 10,
                boxShadow: `0 0 24px ${GOLD}1a, inset 0 0 12px ${GOLD}08`,
                fontSize: 30, fontWeight: 700, color: GOLD,
                letterSpacing: "0.28em",
              }}>
                {dealCode}
              </div>
            </motion.div>

            {/* Appointment row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.56 }}
              style={{ marginBottom: 28 }}
            >
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "9px 18px",
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${BORDER_DIM}`,
                borderRadius: 6,
                fontSize: 11, color: "#f0ead6", letterSpacing: "0.06em",
              }}>
                <Calendar size={12} color={GOLD} strokeWidth={1.5} />
                {slot.day} · {slot.time}
              </div>
            </motion.div>

            {/* Zero re-entry badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.68, type: "spring", stiffness: 260, damping: 22 }}
              style={{
                padding: "18px 24px",
                background: `${GOLD}0a`,
                border: `1px solid ${GOLD}33`,
                borderRadius: 10,
                marginBottom: 32,
                boxShadow: `0 0 40px ${GOLD}0c`,
              }}
            >
              <div style={{
                fontSize: 15, fontWeight: 700, color: GOLD,
                letterSpacing: "0.16em", marginBottom: 8,
              }}>
                ◈ ZERO RE-ENTRY
              </div>
              <div style={{ fontSize: 11, color: TEXT_MID, letterSpacing: "0.04em", lineHeight: 1.7 }}>
                No paperwork on arrival. No re-entering your information.
                <br />Your advisor has your complete deal ready and waiting.
              </div>
            </motion.div>

            {/* Done */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.88 }}
              onClick={onClose}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "12px 48px",
                background: GOLD, color: "#0a0c10",
                border: "none", borderRadius: 7,
                fontSize: 11, fontWeight: 700, fontFamily: "inherit",
                letterSpacing: "0.14em", cursor: "pointer",
              }}
            >
              DONE
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Deal Snapshot panel ──────────────────────────────────────────────────────

function DealSnapshotPanel({
  dealCode, vehiclePrice, tradeCredit, fiTotal, dealValue,
  monthly, purchaseType, termMonths, apr,
  onEmailDeal,
}: {
  dealCode: string;
  vehiclePrice: number;
  tradeCredit: number;
  fiTotal: number;
  dealValue: number;
  monthly: number;
  purchaseType: string;
  termMonths: number;
  apr: number;
  onEmailDeal: () => void;
}) {
  return (
    <div style={{
      flex: "0 0 260px", position: "sticky", top: 80,
      background: BG_DEEP, border: `1px solid ${BORDER_DIM}`,
      borderRadius: 8, padding: "22px 20px", alignSelf: "flex-start",
      fontFamily: "'Courier New', Courier, monospace",
    }}>
      <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.22em", fontWeight: 700, marginBottom: 18 }}>
        ◈ DEAL SNAPSHOT
      </div>

      {/* Code block */}
      <div style={{
        background: `${GOLD}0a`, border: `1px solid ${GOLD}33`,
        borderRadius: 7, padding: "16px 14px",
        textAlign: "center", marginBottom: 16,
      }}>
        <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.22em", marginBottom: 8 }}>
          DEAL CODE
        </div>
        <div style={{
          fontSize: 20, fontWeight: 700, color: GOLD,
          letterSpacing: "0.22em",
        }}>
          {dealCode}
        </div>
      </div>

      {/* Email button */}
      <button
        onClick={onEmailDeal}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          justifyContent: "center", gap: 7, padding: "10px 0",
          borderRadius: 5, border: `1px solid rgba(255,255,255,0.12)`,
          background: "transparent", color: TEXT_MID,
          fontSize: 10, fontWeight: 700, fontFamily: "inherit",
          letterSpacing: "0.1em", cursor: "pointer",
          transition: "all 0.15s", marginBottom: 22,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = `${GOLD}44`;
          e.currentTarget.style.color = GOLD;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
          e.currentTarget.style.color = TEXT_MID;
        }}
      >
        <Mail size={11} />
        SAVE & EMAIL MY DEAL
      </button>

      {/* Mini summary */}
      <div style={{ borderTop: `1px solid ${BORDER_DIM}`, paddingTop: 16 }}>
        <div style={{ fontSize: 9, color: TEXT_DIM, letterSpacing: "0.16em", marginBottom: 10 }}>
          DEAL SUMMARY
        </div>
        <DRow label="Vehicle" value={fmt(vehiclePrice)} />
        {tradeCredit > 0 && (
          <DRow label="Trade-In" value={`-${fmt(tradeCredit)}`} green />
        )}
        {fiTotal > 0 && (
          <DRow label="Protection" value={`+${fmt(fiTotal)}`} />
        )}
        <Hr />
        <DRow label="Deal Value" value={fmt(dealValue)} bold />

        {purchaseType === "finance" && monthly > 0 && (
          <div style={{
            marginTop: 14, padding: "12px 12px",
            background: `${GOLD}0c`, border: `1px solid ${GOLD}22`,
            borderRadius: 6, textAlign: "center",
          }}>
            <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.16em", marginBottom: 4 }}>
              MONTHLY
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: GOLD, letterSpacing: "-0.01em" }}>
              {fmt(monthly)}
            </div>
            <div style={{ fontSize: 8, color: TEXT_DIM, marginTop: 3, letterSpacing: "0.1em" }}>
              {termMonths} mo · {apr}% APR
            </div>
          </div>
        )}

        {purchaseType === "lease" && monthly > 0 && (
          <div style={{
            marginTop: 14, padding: "12px 12px",
            background: `${GOLD}0c`, border: `1px solid ${GOLD}22`,
            borderRadius: 6, textAlign: "center",
          }}>
            <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.16em", marginBottom: 4 }}>
              MONTHLY LEASE
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: GOLD }}>
              {fmt(monthly)}
            </div>
            <div style={{ fontSize: 8, color: TEXT_DIM, marginTop: 3, letterSpacing: "0.1em" }}>
              {termMonths} months
            </div>
          </div>
        )}

        {purchaseType === "cash" && (
          <div style={{
            marginTop: 14, padding: "12px 12px",
            background: `${GOLD}0c`, border: `1px solid ${GOLD}22`,
            borderRadius: 6, textAlign: "center",
          }}>
            <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.16em", marginBottom: 4 }}>
              DUE AT SIGNING
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: GOLD }}>
              {fmt(dealValue)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function DealReview() {
  const { vehicle, tradeIn, finance, fiProducts, setStatus } = useDealJacketStore();

  const [dealCode]      = useState(() => generateDealCode());
  const [showToast,     setShowToast]     = useState(false);
  const [showApptModal, setShowApptModal] = useState(false);

  // ── Derived values ──
  const vehiclePrice  = vehicle?.sellingPrice ?? 0;
  const msrp          = vehicle?.msrp ?? 0;
  const tradeCredit   = tradeIn?.bindableOffer ?? 0;

  const selectedFI    = fiProducts.filter((p) => p.selected);
  const fiTotal       = selectedFI.reduce((sum, p) => {
    const m = FI_MARKETING[p.id as FIProductId];
    return sum + (m?.price ?? p.price);
  }, 0);

  const dealValue     = vehiclePrice - tradeCredit + fiTotal;
  const purchaseType  = finance?.purchaseType ?? "finance";
  const downPayment   = finance?.purchaseType !== "cash" ? (finance?.downPayment ?? 0) : 0;
  const monthly       = finance?.monthlyPaymentEstimate ?? 0;
  const termMonths    = finance?.termMonths ?? 0;
  const apr           = finance?.apr ?? 0;

  const isFinanced    = purchaseType === "finance";
  const isLeased      = purchaseType === "lease";

  const fiMonthlyImpact = isFinanced && termMonths > 0
    ? Math.round(fiTotal / termMonths)
    : 0;

  const adjustedMonthly = monthly + fiMonthlyImpact;

  function handleEdit(status: DealStatus) {
    setStatus(status);
  }

  return (
    <div style={{ fontFamily: "'Courier New', Courier, monospace" }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.22em", marginBottom: 5 }}>
          STEP 5 OF 5
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#f0ead6", letterSpacing: "0.06em" }}>
          DEAL REVIEW
        </div>
        <div style={{ fontSize: 11, color: "#ffffff44", marginTop: 5, letterSpacing: "0.04em" }}>
          Everything looks right? Lock it in and schedule your appointment.
        </div>
      </div>

      {/* Two-column layout */}
      <div style={{ display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap" }}>
        {/* Left: Review sections */}
        <div style={{ flex: "1 1 460px", minWidth: 0 }}>

          {/* ── Vehicle ── */}
          <ReviewSection title="VEHICLE" targetStatus="discovery" onEdit={handleEdit}>
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#f0ead6", letterSpacing: "0.04em" }}>
                {vehicle ? `${vehicle.year} ${vehicle.make} ${vehicle.model}` : "—"}
              </div>
              {vehicle && (
                <div style={{ fontSize: 10, color: `${GOLD}88`, letterSpacing: "0.1em", marginTop: 3 }}>
                  {vehicle.trim} · {vehicle.exteriorColor}
                </div>
              )}
            </div>
            <Hr />
            {msrp > 0 && <DRow label="MSRP" value={fmt(msrp)} />}
            <DRow label="Selling Price" value={fmt(vehiclePrice)} bold />
            {msrp > vehiclePrice && (
              <DRow
                label="Savings"
                value={`-${fmt(msrp - vehiclePrice)}`}
                green
              />
            )}
            {vehicle && (
              <DRow label="Stock #" value={vehicle.stockNumber} dim />
            )}
          </ReviewSection>

          {/* ── Trade-In ── */}
          <ReviewSection title="TRADE-IN" targetStatus="trade_in" onEdit={handleEdit}>
            {tradeIn ? (
              <>
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#f0ead6", letterSpacing: "0.04em" }}>
                    {tradeIn.year} {tradeIn.make} {tradeIn.model}
                  </div>
                  <div style={{ fontSize: 10, color: TEXT_MID, letterSpacing: "0.06em", marginTop: 3 }}>
                    {tradeIn.mileage.toLocaleString()} miles · {tradeIn.condition.charAt(0).toUpperCase() + tradeIn.condition.slice(1)} condition
                  </div>
                </div>
                <Hr />
                <DRow label="Bindable Offer" value={fmt(tradeIn.bindableOffer)} bold />
                <DRow
                  label="Status"
                  value="✓ Applied to Deal"
                  green
                />
              </>
            ) : (
              <div style={{ fontSize: 11, color: TEXT_DIM, letterSpacing: "0.06em", padding: "4px 0" }}>
                No trade-in — skipped
              </div>
            )}
          </ReviewSection>

          {/* ── Finance ── */}
          <ReviewSection title="FINANCING" targetStatus="finance" onEdit={handleEdit}>
            {finance ? (
              <>
                <DRow
                  label="Purchase Type"
                  value={finance.purchaseType.toUpperCase()}
                  bold
                />
                <Hr />
                {isFinanced && (
                  <>
                    <DRow label="Down Payment" value={fmt(downPayment)} />
                    <DRow label="Net Amount Financed" value={fmt(Math.max(0, vehiclePrice - tradeCredit - downPayment))} />
                    <DRow label="Loan Term" value={`${termMonths} months`} />
                    <DRow label="APR" value={`${apr}%`} />
                    <Hr />
                    <DRow
                      label="Base Monthly Payment"
                      value={`${fmt(monthly)}/mo`}
                      bold
                    />
                  </>
                )}
                {isLeased && (
                  <>
                    <DRow label="Lease Term" value={`${termMonths} months`} />
                    <DRow label="Money Factor" value={finance.moneyFactor?.toFixed(5) ?? "—"} />
                    {finance.residualValue && (
                      <DRow label="Residual Value" value={fmt(finance.residualValue)} />
                    )}
                    <Hr />
                    <DRow
                      label="Monthly Lease Payment"
                      value={`${fmt(monthly)}/mo`}
                      bold
                    />
                  </>
                )}
                {purchaseType === "cash" && (
                  <DRow
                    label="Total Due at Signing"
                    value={fmt(vehiclePrice - tradeCredit)}
                    bold
                  />
                )}
              </>
            ) : (
              <div style={{ fontSize: 11, color: TEXT_DIM, padding: "4px 0" }}>No finance terms selected</div>
            )}
          </ReviewSection>

          {/* ── F&I ── */}
          <ReviewSection title="PROTECTION PRODUCTS" targetStatus="fi_products" onEdit={handleEdit}>
            {selectedFI.length > 0 ? (
              <>
                {selectedFI.map((p) => {
                  const m = FI_MARKETING[p.id as FIProductId];
                  return (
                    <div
                      key={p.id}
                      style={{
                        display: "flex", justifyContent: "space-between",
                        alignItems: "center", padding: "6px 0",
                        borderBottom: `1px solid ${BORDER_DIM}`,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <FIIcon id={p.id as FIProductId} color={m?.color ?? GOLD} />
                        <span style={{ fontSize: 11, color: "#f0ead6", letterSpacing: "0.04em" }}>
                          {m?.name ?? p.name}
                        </span>
                      </div>
                      <span style={{ fontSize: 11, color: m?.color ?? GOLD, fontWeight: 600 }}>
                        {fmt(m?.price ?? p.price)}
                      </span>
                    </div>
                  );
                })}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                  <span style={{ fontSize: 10, color: "#f0ead6", fontWeight: 700, letterSpacing: "0.1em" }}>
                    PACKAGE TOTAL
                  </span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: GOLD }}>{fmt(fiTotal)}</span>
                </div>
                {isFinanced && fiMonthlyImpact > 0 && (
                  <div style={{ textAlign: "right", marginTop: 4, fontSize: 9, color: TEXT_DIM, letterSpacing: "0.06em" }}>
                    +{fmt(fiMonthlyImpact)}/mo rolled into financing
                  </div>
                )}
              </>
            ) : (
              <div style={{ fontSize: 11, color: TEXT_DIM, padding: "4px 0" }}>
                No protection products added
              </div>
            )}
          </ReviewSection>

          {/* ── Grand Total ── */}
          <div style={{
            background: `${GOLD}06`,
            border: `1px solid ${GOLD}22`,
            borderRadius: 8,
            padding: "20px 20px",
            marginBottom: 28,
          }}>
            <div style={{ fontSize: 9, color: `${GOLD}bb`, letterSpacing: "0.2em", fontWeight: 700, marginBottom: 16 }}>
              DEAL TOTALS
            </div>

            <DRow label="Vehicle Selling Price" value={fmt(vehiclePrice)} />
            {tradeCredit > 0 && (
              <DRow label="Trade-In Credit Applied" value={`-${fmt(tradeCredit)}`} green />
            )}
            {fiTotal > 0 && (
              <DRow label="Protection Package" value={`+${fmt(fiTotal)}`} />
            )}
            <Hr gold />

            {purchaseType === "cash" && (
              <DRow label="TOTAL DUE AT SIGNING" value={fmt(dealValue)} bold large />
            )}

            {isFinanced && (
              <>
                <DRow label="Deal Value" value={fmt(dealValue)} />
                {downPayment > 0 && (
                  <DRow label="Down Payment" value={`-${fmt(downPayment)}`} green />
                )}
                <DRow
                  label="Net Financed"
                  value={fmt(Math.max(0, dealValue - downPayment))}
                  bold
                />
                <div style={{ height: 1, background: `${GOLD}22`, margin: "16px 0 12px" }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <div>
                    <div style={{ fontSize: 11, color: "#f0ead6", fontWeight: 700, letterSpacing: "0.08em" }}>
                      ADJUSTED MONTHLY
                    </div>
                    <div style={{ fontSize: 9, color: TEXT_DIM, letterSpacing: "0.06em", marginTop: 2 }}>
                      {termMonths} months · {apr}% APR · incl. protection
                    </div>
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: GOLD, letterSpacing: "-0.02em" }}>
                    {fmt(adjustedMonthly)}<span style={{ fontSize: 13, marginLeft: 3 }}>/mo</span>
                  </div>
                </div>
              </>
            )}

            {isLeased && (
              <>
                <DRow label="Total Lease Value" value={fmt(dealValue)} bold />
                <div style={{ height: 1, background: `${GOLD}22`, margin: "16px 0 12px" }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <div>
                    <div style={{ fontSize: 11, color: "#f0ead6", fontWeight: 700, letterSpacing: "0.08em" }}>
                      MONTHLY LEASE
                    </div>
                    <div style={{ fontSize: 9, color: TEXT_DIM, letterSpacing: "0.06em", marginTop: 2 }}>
                      {termMonths} months
                    </div>
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: GOLD, letterSpacing: "-0.02em" }}>
                    {fmt(monthly)}<span style={{ fontSize: 13, marginLeft: 3 }}>/mo</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* ── Schedule CTA ── */}
          <motion.button
            onClick={() => setShowApptModal(true)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            style={{
              width: "100%", display: "flex", alignItems: "center",
              justifyContent: "center", gap: 12, padding: "16px 0",
              borderRadius: 8, border: `1px solid ${GOLD}`,
              background: GOLD, color: "#0a0c10",
              fontSize: 12, fontWeight: 700, fontFamily: "inherit",
              letterSpacing: "0.16em", cursor: "pointer",
              boxShadow: `0 0 32px ${GOLD}22`,
            }}
          >
            <Calendar size={15} strokeWidth={2.5} />
            SCHEDULE MY APPOINTMENT
            <ChevronRight size={16} strokeWidth={2.5} />
          </motion.button>

          <div style={{ textAlign: "center", marginTop: 10, fontSize: 9, color: TEXT_DIM, letterSpacing: "0.06em" }}>
            Your advisor will have your deal ready — zero re-entry.
          </div>
        </div>

        {/* Right: Deal Snapshot */}
        <DealSnapshotPanel
          dealCode={dealCode}
          vehiclePrice={vehiclePrice}
          tradeCredit={tradeCredit}
          fiTotal={fiTotal}
          dealValue={dealValue}
          monthly={isFinanced ? adjustedMonthly : monthly}
          purchaseType={purchaseType}
          termMonths={termMonths}
          apr={apr}
          onEmailDeal={() => setShowToast(true)}
        />
      </div>

      {/* Appointment modal */}
      <AnimatePresence>
        {showApptModal && (
          <AppointmentModal
            dealCode={dealCode}
            onClose={() => setShowApptModal(false)}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <Toast visible={showToast} onDismiss={() => setShowToast(false)} />
    </div>
  );
}
