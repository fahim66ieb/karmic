"use client";

import { Check } from "lucide-react";
import type { DealStatus } from "@/types/deal-jacket";

// ─── Constants ────────────────────────────────────────────────────────────────

const GOLD = "#e8c87a";

interface Step {
  status: DealStatus;
  label: string;
  shortLabel: string;
}

const STEPS: Step[] = [
  { status: "discovery",   label: "Vehicle",    shortLabel: "Vehicle"  },
  { status: "trade_in",    label: "Trade-In",   shortLabel: "Trade"    },
  { status: "finance",     label: "Finance",    shortLabel: "Finance"  },
  { status: "fi_products", label: "Protection", shortLabel: "F&I"      },
  { status: "review",      label: "Review",     shortLabel: "Review"   },
];

const STATUS_ORDER: DealStatus[] = [
  "discovery",
  "trade_in",
  "finance",
  "fi_products",
  "review",
  "complete",
];

function stepIndex(status: DealStatus): number {
  return STATUS_ORDER.indexOf(status);
}

// ─── Component ────────────────────────────────────────────────────────────────

interface DealProgressProps {
  currentStatus: DealStatus;
  dealId?: string;
  isStateful?: boolean;
}

export default function DealProgress({
  currentStatus,
  dealId,
  isStateful,
}: DealProgressProps) {
  const currentIdx = stepIndex(currentStatus);

  return (
    <div
      className="w-full"
      style={{ fontFamily: "'Courier New', Courier, monospace" }}
    >
      {/* Meta row */}
      <div className="flex items-center justify-between mb-4 px-1">
        {dealId && (
          <span className="text-xs uppercase tracking-widest" style={{ color: "#ffffff33" }} suppressHydrationWarning>
            {dealId}
          </span>
        )}
        {isStateful && (
          <span
            className="text-xs px-2 py-0.5 rounded uppercase tracking-widest"
            style={{ background: `${GOLD}18`, color: GOLD, letterSpacing: "0.12em", fontSize: "9px" }}
          >
            ◈ DRIVE ID SYNCED
          </span>
        )}
      </div>

      {/* Step track */}
      <div className="flex items-center">
        {STEPS.map((step, idx) => {
          const stepIdx = STATUS_ORDER.indexOf(step.status);
          const isComplete = currentIdx > stepIdx;
          const isActive   = currentIdx === stepIdx;
          const isPending  = currentIdx < stepIdx;
          const isLast     = idx === STEPS.length - 1;

          return (
            <div key={step.status} className="flex items-center flex-1 last:flex-none">
              {/* Node */}
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className="flex items-center justify-center rounded-full transition-all duration-300"
                  style={{
                    width: 32,
                    height: 32,
                    background: isComplete
                      ? `${GOLD}22`
                      : isActive
                      ? `${GOLD}14`
                      : "#0a0a0a",
                    border: `1.5px solid ${
                      isComplete ? GOLD : isActive ? `${GOLD}cc` : "#ffffff18"
                    }`,
                    boxShadow: isActive ? `0 0 12px ${GOLD}44` : "none",
                  }}
                >
                  {isComplete ? (
                    <Check size={13} color={GOLD} strokeWidth={2.5} />
                  ) : (
                    <span
                      className="text-xs font-bold"
                      style={{
                        color: isActive ? GOLD : "#ffffff33",
                        fontSize: "11px",
                      }}
                    >
                      {idx + 1}
                    </span>
                  )}
                </div>

                {/* Label — hidden on very small screens */}
                <span
                  className="hidden sm:block text-xs text-center uppercase tracking-widest whitespace-nowrap"
                  style={{
                    color: isComplete || isActive ? GOLD : "#ffffff33",
                    fontSize: "9px",
                    letterSpacing: "0.12em",
                    fontWeight: isActive ? 700 : 400,
                  }}
                >
                  {step.label}
                </span>
                {/* Short label for small screens */}
                <span
                  className="sm:hidden text-xs text-center uppercase tracking-widest"
                  style={{
                    color: isComplete || isActive ? GOLD : "#ffffff33",
                    fontSize: "8px",
                  }}
                >
                  {step.shortLabel}
                </span>
              </div>

              {/* Connector */}
              {!isLast && (
                <div
                  className="flex-1 mx-1 transition-all duration-500"
                  style={{
                    height: 1,
                    background: isComplete
                      ? `${GOLD}88`
                      : "#ffffff14",
                    marginBottom: 22, // align with node center (node 32px + label ~18px)
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
