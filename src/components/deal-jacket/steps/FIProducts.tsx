"use client";

import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, ChevronRight, ShieldCheck, Banknote, Sparkles, CircleDot,
} from "lucide-react";
import { useDealJacketStore } from "@/store/dealJacketStore";
import type { FIProductId } from "@/types/deal-jacket";

// ─── Design tokens ────────────────────────────────────────────────────────────

const GOLD = "#e8c87a";
const BG_DEEP = "#080b0f";
const BORDER_DIM = "rgba(255,255,255,0.07)";
const TEXT_MID = "#ffffff88";
const TEXT_DIM = "#ffffff44";

// ─── Product metadata (marketing layer) ──────────────────────────────────────

interface ProductMeta {
  id: FIProductId;
  marketingName: string;
  category: string;
  displayPrice: number;
  badge: string | null;
  accentColor: string;
  description: string;
}

const PRODUCTS_META: ProductMeta[] = [
  {
    id: "extended_warranty",
    marketingName: "AutoNation Guard",
    category: "EXTENDED WARRANTY",
    displayPrice: 2400,
    badge: "MOST POPULAR",
    accentColor: GOLD,
    description:
      "Coverage up to 100k miles / 5 years. Covers engine, transmission, all major systems.",
  },
  {
    id: "gap",
    marketingName: "Loan/Lease Payoff Protection",
    category: "GAP INSURANCE",
    displayPrice: 695,
    badge: "RECOMMENDED",
    accentColor: "#7dd3fc",
    description:
      "Covers the difference between what you owe and what your car is worth if totaled.",
  },
  {
    id: "paint_protection",
    marketingName: "Interior & Exterior Shield",
    category: "PAINT & FABRIC PROTECTION",
    displayPrice: 899,
    badge: null,
    accentColor: "#6ee7b7",
    description:
      "Professional-grade ceramic coating + fabric protector. Transferable if you sell.",
  },
  {
    id: "tire_wheel",
    marketingName: "Road Hazard Coverage",
    category: "TIRE & WHEEL PROTECTION",
    displayPrice: 499,
    badge: null,
    accentColor: "#c4b5fd",
    description:
      "Covers flat tires, rim damage, blowouts. Unlimited claims.",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function ProductIcon({ id, color, size = 20 }: { id: FIProductId; color: string; size?: number }) {
  const p = { size, color, strokeWidth: 1.5 };
  switch (id) {
    case "extended_warranty": return <ShieldCheck {...p} />;
    case "gap":               return <Banknote {...p} />;
    case "paint_protection":  return <Sparkles {...p} />;
    case "tire_wheel":        return <CircleDot {...p} />;
    default:                  return <ShieldCheck {...p} />;
  }
}

// ─── Product card ─────────────────────────────────────────────────────────────

function ProductCard({
  meta, selected, onToggle,
}: {
  meta: ProductMeta;
  selected: boolean;
  onToggle: () => void;
}) {
  const ac = meta.accentColor;

  return (
    <motion.div
      layout
      animate={{
        borderColor: selected ? `${ac}66` : BORDER_DIM,
        boxShadow: selected ? `0 0 0 1px ${ac}18, 0 6px 28px ${ac}08` : "none",
      }}
      transition={{ duration: 0.2 }}
      style={{
        background: selected ? `${ac}05` : "#0e1117",
        border: `1px solid ${BORDER_DIM}`,
        borderRadius: 8,
        padding: "20px 20px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        fontFamily: "'Courier New', Courier, monospace",
        position: "relative",
      }}
    >
      {/* Badge / selected check */}
      <div style={{ position: "absolute", top: 14, right: 14 }}>
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div
              key="check"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              style={{
                width: 22, height: 22, borderRadius: "50%",
                background: ac, display: "flex",
                alignItems: "center", justifyContent: "center",
              }}
            >
              <Check size={12} color={ac === GOLD ? "#0a0c10" : "#0a0c10"} strokeWidth={3} />
            </motion.div>
          ) : meta.badge ? (
            <motion.div
              key="badge"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                fontSize: 8, fontWeight: 700, letterSpacing: "0.12em",
                padding: "3px 7px", borderRadius: 3,
                background: `${ac}18`, color: ac,
                border: `1px solid ${ac}44`,
              }}
            >
              {meta.badge}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Icon + name */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 7, flexShrink: 0,
          background: `${ac}12`, border: `1px solid ${ac}22`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <ProductIcon id={meta.id} color={ac} />
        </div>
        <div style={{ paddingRight: 28 }}>
          <div style={{ fontSize: 9, color: TEXT_DIM, letterSpacing: "0.15em" }}>
            {meta.category}
          </div>
          <div style={{
            fontSize: 13, fontWeight: 700, color: "#f0ead6",
            letterSpacing: "0.03em", marginTop: 2, lineHeight: 1.25,
          }}>
            {meta.marketingName}
          </div>
        </div>
      </div>

      {/* Price */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span style={{
          fontSize: 26, fontWeight: 700,
          color: selected ? ac : "#f0ead6",
          letterSpacing: "-0.02em",
          transition: "color 0.2s",
        }}>
          {fmt(meta.displayPrice)}
        </span>
        <span style={{ fontSize: 9, color: TEXT_DIM, letterSpacing: "0.06em" }}>
          ONE-TIME
        </span>
      </div>

      {/* Description */}
      <p style={{
        fontSize: 11, color: TEXT_MID, letterSpacing: "0.03em",
        lineHeight: 1.7, margin: 0,
      }}>
        {meta.description}
      </p>

      {/* Toggle */}
      <motion.button
        onClick={onToggle}
        whileTap={{ scale: 0.97 }}
        style={{
          width: "100%", padding: "9px 0", borderRadius: 5,
          cursor: "pointer", fontFamily: "inherit",
          fontSize: 10, fontWeight: 700, letterSpacing: "0.12em",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
          transition: "all 0.18s",
          border: `1px solid ${selected ? ac : "rgba(255,255,255,0.12)"}`,
          background: selected ? `${ac}18` : "transparent",
          color: selected ? ac : TEXT_MID,
        }}
      >
        <Check
          size={11}
          strokeWidth={2.5}
          style={{ opacity: selected ? 1 : 0, transition: "opacity 0.15s" }}
        />
        {selected ? "ADDED TO DEAL" : "ADD TO DEAL"}
      </motion.button>
    </motion.div>
  );
}

// ─── Protection package panel ─────────────────────────────────────────────────

function PackagePanel({
  selectedMetas, total, monthlyImpact, isFinanced, termMonths, onDone,
}: {
  selectedMetas: ProductMeta[];
  total: number;
  monthlyImpact: number;
  isFinanced: boolean;
  termMonths: number;
  onDone: () => void;
}) {
  const empty = selectedMetas.length === 0;

  return (
    <div style={{
      flex: "0 0 264px", position: "sticky", top: 80,
      background: BG_DEEP, border: `1px solid ${BORDER_DIM}`,
      borderRadius: 8, padding: "22px 20px", alignSelf: "flex-start",
      fontFamily: "'Courier New', Courier, monospace",
    }}>
      <div style={{
        fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.22em",
        fontWeight: 700, marginBottom: 18,
      }}>
        ◈ YOUR PROTECTION PACKAGE
      </div>

      {/* Line items */}
      <div style={{ minHeight: 60 }}>
        <AnimatePresence initial={false}>
          {empty && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              style={{
                padding: "18px 0", textAlign: "center",
                fontSize: 10, color: TEXT_DIM, letterSpacing: "0.08em", lineHeight: 1.7,
              }}
            >
              No products added yet.
              <br />Select coverage on the left.
            </motion.div>
          )}

          {selectedMetas.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: -6, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto", marginBottom: 0 }}
              exit={{ opacity: 0, y: -6, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{ overflow: "hidden" }}
            >
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", padding: "8px 0",
                borderBottom: `1px solid ${BORDER_DIM}`,
              }}>
                <div>
                  <div style={{
                    fontSize: 10, color: "#f0ead6",
                    letterSpacing: "0.04em", fontWeight: 600,
                  }}>
                    {m.marketingName}
                  </div>
                  <div style={{
                    fontSize: 8, color: TEXT_DIM,
                    letterSpacing: "0.1em", marginTop: 2,
                  }}>
                    {m.category}
                  </div>
                </div>
                <span style={{
                  fontSize: 11, fontWeight: 700,
                  color: m.accentColor, flexShrink: 0, marginLeft: 8,
                }}>
                  {fmt(m.displayPrice)}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Totals block */}
      <AnimatePresence>
        {!empty && (
          <motion.div
            key="totals"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            style={{ marginTop: 14 }}
          >
            <div style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "center", paddingBottom: 4,
            }}>
              <span style={{
                fontSize: 10, color: "#f0ead6",
                fontWeight: 700, letterSpacing: "0.12em",
              }}>
                PACKAGE TOTAL
              </span>
              <span style={{ fontSize: 20, fontWeight: 700, color: GOLD }}>
                {fmt(total)}
              </span>
            </div>

            {isFinanced && monthlyImpact > 0 && (
              <div style={{
                marginTop: 10, padding: "9px 12px",
                background: `${GOLD}0c`, border: `1px solid ${GOLD}22`,
                borderRadius: 5, display: "flex",
                alignItems: "center", justifyContent: "space-between",
              }}>
                <span style={{ fontSize: 10, color: `${GOLD}88`, letterSpacing: "0.06em" }}>
                  Monthly impact
                </span>
                <span style={{
                  fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: "0.04em",
                }}>
                  +{fmt(monthlyImpact)}/mo
                </span>
              </div>
            )}

            {isFinanced && termMonths > 0 && (
              <div style={{
                fontSize: 9, color: TEXT_DIM, letterSpacing: "0.04em",
                marginTop: 8, lineHeight: 1.6,
              }}>
                Rolled into your {termMonths}-mo financing.
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Divider */}
      <div style={{ height: 1, background: BORDER_DIM, margin: "20px 0 18px" }} />

      {/* CTA */}
      <motion.button
        onClick={onDone}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          justifyContent: "center", gap: 8, padding: "12px 0",
          borderRadius: 6, border: `1px solid ${GOLD}`,
          background: GOLD, color: "#0a0c10",
          fontSize: 11, fontWeight: 700, fontFamily: "inherit",
          letterSpacing: "0.14em", cursor: "pointer",
        }}
      >
        <Check size={13} strokeWidth={2.5} />
        I&apos;M ALL SET
        <ChevronRight size={14} strokeWidth={2.5} />
      </motion.button>

      {empty && (
        <div style={{
          textAlign: "center", marginTop: 8,
          fontSize: 9, color: TEXT_DIM, letterSpacing: "0.06em",
        }}>
          Proceed without any add-ons
        </div>
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function FIProducts() {
  const { fiProducts, finance, toggleFIProduct, setStatus } = useDealJacketStore();

  const selectedIds = useMemo(
    () => new Set(fiProducts.filter((p) => p.selected).map((p) => p.id)),
    [fiProducts],
  );

  const selectedMetas = useMemo(
    () => PRODUCTS_META.filter((m) => selectedIds.has(m.id)),
    [selectedIds],
  );

  const total = useMemo(
    () => selectedMetas.reduce((sum, m) => sum + m.displayPrice, 0),
    [selectedMetas],
  );

  const isFinanced   = finance?.purchaseType === "finance";
  const termMonths   = finance?.termMonths ?? 0;
  const monthlyImpact =
    isFinanced && termMonths > 0 ? Math.round(total / termMonths) : 0;

  return (
    <div style={{ fontFamily: "'Courier New', Courier, monospace" }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.22em", marginBottom: 5 }}>
          STEP 4 OF 5
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#f0ead6", letterSpacing: "0.06em" }}>
          PROTECTION PRODUCTS
        </div>
        <div style={{ fontSize: 11, color: "#ffffff44", marginTop: 5, letterSpacing: "0.04em" }}>
          Add coverage to protect your investment.
        </div>
      </div>

      {/* AI Recommendation Banner */}
      <div style={{
        display: "flex", alignItems: "flex-start", gap: 14,
        padding: "14px 18px", marginBottom: 28,
        background: `${GOLD}08`, border: `1px solid ${GOLD}2e`,
        borderRadius: 7,
      }}>
        <div style={{
          width: 30, height: 30, borderRadius: 5, flexShrink: 0,
          background: `${GOLD}18`, border: `1px solid ${GOLD}44`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: GOLD, fontSize: 14,
        }}>
          ◈
        </div>
        <div>
          <div style={{
            fontSize: 9, color: `${GOLD}99`, letterSpacing: "0.18em",
            fontWeight: 700, marginBottom: 5,
          }}>
            AI PERSONALIZATION · MERIDIAN INTELLIGENCE
          </div>
          <div style={{
            fontSize: 11, color: "#f0ead6",
            letterSpacing: "0.03em", lineHeight: 1.7,
          }}>
            Based on your vehicle and financing, we recommend{" "}
            <span style={{ color: GOLD, fontWeight: 700 }}>GAP Insurance</span>{" "}
            and the{" "}
            <span style={{ color: GOLD, fontWeight: 700 }}>Extended Warranty</span>.
            {" "}These two products provide the highest protection value for your specific deal structure.
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div style={{ display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap" }}>
        {/* Left: Product cards */}
        <div style={{ flex: "1 1 460px", minWidth: 0 }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 16,
          }}>
            {PRODUCTS_META.map((meta) => (
              <ProductCard
                key={meta.id}
                meta={meta}
                selected={selectedIds.has(meta.id)}
                onToggle={() => toggleFIProduct(meta.id)}
              />
            ))}
          </div>
        </div>

        {/* Right: Package summary */}
        <PackagePanel
          selectedMetas={selectedMetas}
          total={total}
          monthlyImpact={monthlyImpact}
          isFinanced={isFinanced}
          termMonths={termMonths}
          onDone={() => setStatus("review")}
        />
      </div>
    </div>
  );
}
