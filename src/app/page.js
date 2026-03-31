"use client";

import { useState } from "react";
import MeridianAgent from "./components/MeridianAgent";
import FinancialDashboard from "./components/FinancialDashboard";

export default function Home() {
  const [tab, setTab] = useState("research");

  return (
    <div style={{ minHeight: "100vh", background: "#0a0c10", display: "flex", flexDirection: "column" }}>
      <style>{`* { box-sizing: border-box; }`}</style>

      {/* Top nav */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 24px", height: "54px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,12,16,0.97)",
        position: "sticky", top: 0, zIndex: 30,
        fontFamily: "monospace",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: "30px", height: "30px", border: "1.5px solid #e8c87a", display: "flex", alignItems: "center", justifyContent: "center", color: "#e8c87a", fontSize: "14px" }}>◈</div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#f0ead6", letterSpacing: "0.15em" }}>MERIDIAN</div>
            <div style={{ fontSize: "9px", color: "#30384a", letterSpacing: "0.15em" }}>INVESTMENT INTELLIGENCE</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "4px" }}>
          {[
            { id: "research", label: "◈  Research Agent" },
            { id: "dashboard", label: "▦  Financials" },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "6px 16px", cursor: "pointer",
              background: tab === t.id ? "rgba(232,200,122,0.1)" : "transparent",
              border: `1px solid ${tab === t.id ? "#e8c87a" : "rgba(255,255,255,0.07)"}`,
              color: tab === t.id ? "#e8c87a" : "#454d5e",
              fontFamily: "monospace", fontSize: "10px", fontWeight: 700,
              letterSpacing: "0.06em", transition: "all 0.15s",
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      {/* Content — hide inner header of MeridianAgent since we have our own */}
      <div style={{ flex: 1 }}>
        <div style={{ display: tab === "research" ? "flex" : "none", flexDirection: "column", height: "calc(100vh - 54px)" }}>
          <MeridianAgent />
        </div>
        <div style={{ display: tab === "dashboard" ? "block" : "none" }}>
          <FinancialDashboard />
        </div>
      </div>
    </div>
  );
}
