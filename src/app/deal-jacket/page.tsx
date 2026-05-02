"use client";

import { useDealJacketStore } from "@/store/dealJacketStore";
import DealProgress from "@/components/deal-jacket/DealProgress";
import VehicleSelection from "@/components/deal-jacket/steps/VehicleSelection";
import TradeInAppraiser from "@/components/deal-jacket/steps/TradeInAppraiser";
import FinanceCalculator from "@/components/deal-jacket/steps/FinanceCalculator";
import FIProducts from "@/components/deal-jacket/steps/FIProducts";
import DealReview from "@/components/deal-jacket/steps/DealReview";

const GOLD = "#e8c87a";

export default function DealJacketPage() {
  const { dealId, status, isStateful, resetDeal } = useDealJacketStore();

  return (
    <div
      className="min-h-screen pb-20"
      style={{ background: "#0a0c10", fontFamily: "'Courier New', Courier, monospace" }}
    >
      {/* Nav */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          height: 54,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(10,12,16,0.97)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 30,
              height: 30,
              border: `1.5px solid ${GOLD}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: GOLD,
              fontSize: 14,
              flexShrink: 0,
            }}
          >
            ◈
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#f0ead6", letterSpacing: "0.15em" }}>
              MERIDIAN
            </div>
            <div style={{ fontSize: 9, color: "#30384a", letterSpacing: "0.15em" }}>
              DEAL JACKET
            </div>
          </div>
        </div>

        <button
          onClick={resetDeal}
          style={{
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#454d5e",
            padding: "5px 12px",
            fontSize: 10,
            fontFamily: "inherit",
            letterSpacing: "0.06em",
            cursor: "pointer",
          }}
        >
          RESET DEAL
        </button>
      </div>

      {/* Body */}
      <div style={{ maxWidth: 1040, margin: "0 auto", padding: "36px 24px" }}>
        {/* Progress */}
        <div
          style={{
            background: "#0e1117",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 8,
            padding: "22px 28px",
            marginBottom: 32,
          }}
        >
          <DealProgress currentStatus={status} dealId={dealId} isStateful={isStateful} />
        </div>

        {/* Step content */}
        <div
          style={{
            background: "#0e1117",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 8,
            padding: "32px 28px",
          }}
        >
          {status === "discovery" && <VehicleSelection />}

          {status === "trade_in" && <TradeInAppraiser />}

          {status === "finance" && <FinanceCalculator />}

          {status === "fi_products" && <FIProducts />}

          {status === "review" && <DealReview />}

          {status !== "discovery" && status !== "trade_in" && status !== "finance" && status !== "fi_products" && status !== "review" && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 220,
                gap: 10,
              }}
            >
              <div style={{ color: `${GOLD}44`, fontSize: 28 }}>◈</div>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  color: `${GOLD}88`,
                  textTransform: "uppercase",
                }}
              >
                {status.replace("_", " ")}
              </div>
              <div style={{ fontSize: 11, color: "#ffffff33" }}>
                This step is coming next.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
