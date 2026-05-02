"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, LogOut } from "lucide-react";
import { useDealJacketStore } from "@/store/dealJacketStore";
import DealProgress from "@/components/deal-jacket/DealProgress";
import VehicleSelection from "@/components/deal-jacket/steps/VehicleSelection";
import TradeInAppraiser from "@/components/deal-jacket/steps/TradeInAppraiser";
import FinanceCalculator from "@/components/deal-jacket/steps/FinanceCalculator";
import FIProducts from "@/components/deal-jacket/steps/FIProducts";
import DealReview from "@/components/deal-jacket/steps/DealReview";

// ─── Design tokens ────────────────────────────────────────────────────────────

const GOLD = "#e8c87a";

// ─── Trust Signals bar ────────────────────────────────────────────────────────

function TrustSignals() {
  const items = [
    { icon: "🔒", label: "256-bit Encrypted" },
    { icon: "✓",  label: "No Obligation"     },
    { icon: "⏱",  label: "Your Deal Saves Automatically" },
  ];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "8px 28px",
        padding: "10px 20px",
        marginBottom: 20,
        background: "rgba(232,200,122,0.04)",
        border: "1px solid rgba(232,200,122,0.10)",
        borderRadius: 6,
      }}
    >
      {items.map((item, i) => (
        <span
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 10,
            color: `${GOLD}99`,
            letterSpacing: "0.06em",
            fontFamily: "'Courier New', Courier, monospace",
          }}
        >
          <span style={{ fontSize: 11 }}>{item.icon}</span>
          {item.label}
        </span>
      ))}
    </div>
  );
}

// ─── Floating deal summary ────────────────────────────────────────────────────

function FloatingDealSummary() {
  const { vehicle, finance, tradeIn } = useDealJacketStore();
  const [open, setOpen] = useState(true);

  if (!vehicle) return null;

  const vehicleName = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
  const monthly     = finance?.monthlyPaymentEstimate ?? 0;
  const tradeCredit = tradeIn?.bindableOffer ?? 0;
  const hasNumbers  = monthly > 0 || tradeCredit > 0;

  return (
    <div
      className="dj-float"
      style={{
        position: "fixed",
        bottom: 48,
        right: 24,
        zIndex: 40,
        fontFamily: "'Courier New', Courier, monospace",
      }}
    >
      {/* Expanded panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            style={{
              marginBottom: 8,
              background: "rgba(10,12,16,0.98)",
              border: `1px solid ${GOLD}33`,
              borderRadius: 8,
              padding: "14px 16px",
              minWidth: 210,
              boxShadow: `0 8px 32px rgba(0,0,0,0.7), 0 0 0 1px ${GOLD}12`,
            }}
          >
            <div style={{
              fontSize: 8, color: `${GOLD}66`, letterSpacing: "0.2em",
              marginBottom: 10,
            }}>
              ◈ DEAL SUMMARY
            </div>

            <div style={{ marginBottom: hasNumbers ? 10 : 0 }}>
              <div style={{
                fontSize: 12, fontWeight: 700, color: "#f0ead6",
                letterSpacing: "0.03em", lineHeight: 1.25,
              }}>
                {vehicleName}
              </div>
              <div style={{
                fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.1em", marginTop: 2,
              }}>
                {vehicle.trim}
              </div>
            </div>

            {hasNumbers && (
              <div style={{
                borderTop: "1px solid rgba(255,255,255,0.06)",
                paddingTop: 8,
                display: "flex", flexDirection: "column", gap: 5,
              }}>
                {monthly > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 9, color: "rgba(255,255,255,0.38)", letterSpacing: "0.08em" }}>
                      Monthly
                    </span>
                    <span style={{ fontSize: 11, color: GOLD, fontWeight: 700 }}>
                      ${Math.round(monthly).toLocaleString()}/mo
                    </span>
                  </div>
                )}
                {tradeCredit > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 9, color: "rgba(255,255,255,0.38)", letterSpacing: "0.08em" }}>
                      Trade-In
                    </span>
                    <span style={{ fontSize: 11, color: "#6ee7b7", fontWeight: 600 }}>
                      -${tradeCredit.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle pill */}
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: 6, padding: "7px 14px",
          background: open ? `${GOLD}1a` : "rgba(10,12,16,0.97)",
          border: `1px solid ${GOLD}44`,
          borderRadius: 6, cursor: "pointer",
          color: GOLD, fontSize: 9, fontWeight: 700,
          fontFamily: "inherit", letterSpacing: "0.1em",
          boxShadow: "0 4px 16px rgba(0,0,0,0.55)",
          transition: "all 0.15s",
          width: "100%",
        }}
      >
        <span style={{ fontSize: 13 }}>◈</span>
        {!open && <span>DEAL</span>}
        {open ? <ChevronDown size={10} /> : <ChevronUp size={10} />}
      </button>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DealJacketPage() {
  const { dealId, status, isStateful, resetDeal } = useDealJacketStore();
  const router = useRouter();

  // Rehydrate from localStorage after mount to avoid SSR/client mismatch
  useEffect(() => {
    useDealJacketStore.persist.rehydrate();
  }, []);

  // Last 8 chars of the timestamp portion make a compact deal reference
  const codeDisplay = isStateful
    ? (dealId?.slice(-8).toUpperCase() ?? "--------")
    : "NEW DEAL";

  function handleSaveExit() {
    router.push("/dashboard");
  }

  return (
    <div
      className="min-h-screen pb-20"
      style={{ background: "#0a0c10", fontFamily: "'Courier New', Courier, monospace" }}
    >
      <style>{`
        @media (max-width: 640px) {
          .dj-float {
            position: fixed !important;
            bottom: 0 !important;
            right: 0 !important;
            left: 0 !important;
            width: 100% !important;
          }
          .dj-float > button {
            border-radius: 0 !important;
            border-left: none !important;
            border-right: none !important;
            border-bottom: none !important;
          }
        }
      `}</style>
      {/* ── Sticky header ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          padding: "0 24px",
          height: 54,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(10,12,16,0.97)",
          backdropFilter: "blur(8px)",
        }}
      >
        {/* Left — branding */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 28, height: 28, border: `1.5px solid ${GOLD}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: GOLD, fontSize: 13, flexShrink: 0,
            }}
          >
            ◈
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#f0ead6", letterSpacing: "0.15em" }}>
              YOUR DEAL JACKET
            </div>
            <div style={{ fontSize: 8, color: "#30384a", letterSpacing: "0.12em" }}>
              MERIDIAN · POWERED BY AI
            </div>
          </div>
        </div>

        {/* Center — deal code */}
        <div style={{ textAlign: "center" }}>
          <div style={{
            display: "inline-block",
            padding: "4px 14px",
            background: isStateful ? `${GOLD}0e` : "transparent",
            border: `1px solid ${isStateful ? `${GOLD}33` : "rgba(255,255,255,0.08)"}`,
            borderRadius: 4,
          }}>
            <span suppressHydrationWarning style={{
              fontSize: 10, fontWeight: 700, letterSpacing: "0.2em",
              color: isStateful ? GOLD : "rgba(255,255,255,0.25)",
            }}>
              {codeDisplay}
            </span>
          </div>
        </div>

        {/* Right — actions */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8 }}>
          <button
            onClick={resetDeal}
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.25)",
              padding: "4px 10px", fontSize: 9,
              fontFamily: "inherit", letterSpacing: "0.06em", cursor: "pointer",
              borderRadius: 3,
            }}
          >
            RESET
          </button>
          <button
            onClick={handleSaveExit}
            style={{
              display: "flex", alignItems: "center", gap: 5,
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.5)",
              padding: "5px 12px", fontSize: 9,
              fontFamily: "inherit", letterSpacing: "0.08em", cursor: "pointer",
              borderRadius: 3, transition: "all 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = `${GOLD}44`;
              e.currentTarget.style.color = GOLD;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
              e.currentTarget.style.color = "rgba(255,255,255,0.5)";
            }}
          >
            <LogOut size={10} />
            SAVE & EXIT
          </button>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ maxWidth: 1040, margin: "0 auto", padding: "36px 24px" }}>
        {/* Progress tracker */}
        <div
          style={{
            background: "#0e1117",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 8,
            padding: "22px 28px",
            marginBottom: 16,
            boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
          }}
        >
          <DealProgress currentStatus={status} dealId={dealId} isStateful={isStateful} />
        </div>

        {/* Trust signals */}
        <TrustSignals />

        {/* Step content with transition */}
        <div
          style={{
            background: "#0e1117",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 8,
            padding: "32px 28px",
            minHeight: 300,
            boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={status}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {status === "discovery"   && <VehicleSelection />}
              {status === "trade_in"    && <TradeInAppraiser />}
              {status === "finance"     && <FinanceCalculator />}
              {status === "fi_products" && <FIProducts />}
              {status === "review"      && <DealReview />}

              {/* Fallback for "complete" or any unexpected state */}
              {status === "complete" && (
                <div
                  style={{
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center",
                    minHeight: 220, gap: 12, textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 32, color: GOLD }}>◈</div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: `${GOLD}cc` }}>
                    DEAL COMPLETE
                  </div>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: "0.06em" }}>
                    Your Deal Jacket has been saved.
                  </div>
                  <button
                    onClick={resetDeal}
                    style={{
                      marginTop: 8, padding: "8px 20px",
                      background: "transparent", border: `1px solid ${GOLD}44`,
                      color: GOLD, fontSize: 9, fontFamily: "inherit",
                      letterSpacing: "0.12em", cursor: "pointer", borderRadius: 4,
                    }}
                  >
                    START NEW DEAL
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Floating deal summary ── */}
      <FloatingDealSummary />
    </div>
  );
}
