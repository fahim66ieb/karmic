"use client";

import { useDealJacketStore } from "@/store/dealJacketStore";
import DealProgress from "@/components/deal-jacket/DealProgress";

const GOLD = "#e8c87a";

export default function DealJacketPage() {
  const { dealId, status, isStateful, customer, vehicle, resetDeal } =
    useDealJacketStore();

  return (
    <div
      className="min-h-screen pb-20"
      style={{ background: "#0a0c10", fontFamily: "'Courier New', Courier, monospace" }}
    >
      {/* Top nav — matches existing Meridian nav style */}
      <div
        style={{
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

      {/* Page body */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "40px 24px" }}>

        {/* Progress bar */}
        <div
          style={{
            background: "#0e1117",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 8,
            padding: "24px 28px",
            marginBottom: 32,
          }}
        >
          <DealProgress
            currentStatus={status}
            dealId={dealId}
            isStateful={isStateful}
          />
        </div>

        {/* Scaffold placeholder — step content goes here */}
        <div
          style={{
            background: "#0e1117",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 8,
            padding: 40,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 280,
            gap: 12,
          }}
        >
          <div style={{ color: `${GOLD}44`, fontSize: 32 }}>◈</div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: `${GOLD}88`,
              textTransform: "uppercase",
            }}
          >
            {status.replace("_", " ")} STEP
          </div>
          <div style={{ fontSize: 12, color: "#ffffff33", textAlign: "center", maxWidth: 320 }}>
            Step content will be built here. Store and progress bar are wired.
          </div>

          {/* Debug panel — shows live store state */}
          <div
            style={{
              marginTop: 24,
              background: "#060810",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 6,
              padding: "16px 20px",
              width: "100%",
              maxWidth: 480,
            }}
          >
            <div style={{ fontSize: 9, color: `${GOLD}66`, letterSpacing: "0.15em", marginBottom: 10 }}>
              LIVE STORE STATE
            </div>
            <pre
              style={{
                fontSize: 11,
                color: "#ffffff55",
                margin: 0,
                whiteSpace: "pre-wrap",
                wordBreak: "break-all",
                lineHeight: 1.7,
              }}
            >
              {JSON.stringify({ dealId, status, isStateful, customer: customer?.name ?? null, vehicle: vehicle?.model ?? null }, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
