"use client";

import { useState } from "react";
import MeridianAgent from "./components/MeridianAgent";
import FinancialDashboard from "./components/FinancialDashboard";

export default function Home() {
  const [tab, setTab] = useState("research");

  return (
    <div className="page-root" style={{ height: "100dvh", background: "#0a0c10", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <style>{`
        * { box-sizing: border-box; }
        html, body { height: 100%; margin: 0; overflow: hidden; }
        @media (max-width: 480px) {
          .nav-wordmark { display: none !important; }
          .nav-tab span.tab-text { display: none !important; }
          .nav-tab { padding: 6px 12px !important; }
        }
        @media print {
          html, body { height: auto !important; overflow: visible !important; }
          .page-root, .page-content, .page-research-tab {
            height: auto !important; min-height: 0 !important; max-height: none !important;
            overflow: visible !important; flex: none !important; display: block !important;
          }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Top nav */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 16px", height: "54px", flexShrink: 0,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,12,16,0.97)",
        zIndex: 30,
        fontFamily: "monospace",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "30px", height: "30px", flexShrink: 0, border: "1.5px solid #e8c87a", display: "flex", alignItems: "center", justifyContent: "center", color: "#e8c87a", fontSize: "14px" }}>◈</div>
          <div className="nav-wordmark">
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#f0ead6", letterSpacing: "0.15em" }}>MERIDIAN</div>
            <div style={{ fontSize: "9px", color: "#30384a", letterSpacing: "0.15em" }}>INVESTMENT INTELLIGENCE</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "4px" }}>
          {[
            { id: "research", icon: "◈", label: "Research Agent" },
            { id: "dashboard", icon: "▦", label: "Financials" },
          ].map(t => (
            <button key={t.id} className="nav-tab" onClick={() => setTab(t.id)} style={{
              padding: "6px 14px", cursor: "pointer",
              background: tab === t.id ? "rgba(232,200,122,0.1)" : "transparent",
              border: `1px solid ${tab === t.id ? "#e8c87a" : "rgba(255,255,255,0.07)"}`,
              color: tab === t.id ? "#e8c87a" : "#454d5e",
              fontFamily: "monospace", fontSize: "10px", fontWeight: 700,
              letterSpacing: "0.06em", transition: "all 0.15s",
              display: "flex", alignItems: "center", gap: "6px",
            }}>
              <span>{t.icon}</span><span className="tab-text">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="page-content" style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div className="page-research-tab" style={{ display: tab === "research" ? "flex" : "none", flexDirection: "column", flex: 1, overflow: "hidden" }}>
          <MeridianAgent />
        </div>
        <div style={{ display: tab === "dashboard" ? "block" : "none", height: "100%", overflowY: "auto" }}>
          <FinancialDashboard />
        </div>
      </div>
    </div>
  );
}
