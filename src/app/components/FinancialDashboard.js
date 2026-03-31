"use client";

import { useState } from "react";

const fmt = (n, decimals = 1) => {
  if (n === null || n === undefined) return "—";
  if (Math.abs(n) >= 1e12) return (n / 1e12).toFixed(decimals) + "T";
  if (Math.abs(n) >= 1e9) return (n / 1e9).toFixed(decimals) + "B";
  if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(decimals) + "M";
  if (Math.abs(n) >= 1e3) return (n / 1e3).toFixed(decimals) + "K";
  return n.toFixed(decimals);
};

const fmtPct = (n) => (n === null || n === undefined ? "—" : n.toFixed(1) + "%");
const fmtX = (n) => (n === null || n === undefined ? "—" : n.toFixed(1) + "x");

function MiniChart({ data, positive }) {
  if (!data || data.length === 0) return null;
  const prices = data.map((d) => d.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;
  const w = 280, h = 60;
  const points = prices.map((p, i) => {
    const x = (i / (prices.length - 1)) * w;
    const y = h - ((p - min) / range) * h * 0.8 - h * 0.1;
    return `${x},${y}`;
  });
  const color = positive ? "#4ade80" : "#f87171";
  const fillPoints = `0,${h} ${points.join(" ")} ${w},${h}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "60px" }}>
      <defs>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={fillPoints} fill="url(#chartFill)" />
      <polyline points={points.join(" ")} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function BarChart({ years, datasets }) {
  if (!years || !datasets) return null;
  const allVals = datasets.flatMap((d) => d.values).filter(Boolean);
  const max = Math.max(...allVals);
  const colors = ["#e8c87a", "#5fb8f5", "#4ade80", "#a78bfa"];
  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "12px", height: "120px", marginBottom: "8px" }}>
        {years.map((year, yi) => (
          <div key={year} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", height: "100%" }}>
            <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: "2px", width: "100%" }}>
              {datasets.map((ds, di) => {
                const val = ds.values[yi];
                const pct = val ? (val / max) * 100 : 0;
                return (
                  <div key={di} style={{ flex: 1, background: colors[di], height: `${pct}%`, minHeight: "2px", opacity: 0.85, transition: "height 0.3s ease" }} title={`${ds.label}: ${fmt(val)}`} />
                );
              })}
            </div>
            <div style={{ fontFamily: "monospace", fontSize: "9px", color: "#454d5e" }}>{year}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        {datasets.map((ds, di) => (
          <div key={di} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "8px", height: "8px", background: colors[di], flexShrink: 0 }} />
            <span style={{ fontFamily: "monospace", fontSize: "9px", color: "#606878" }}>{ds.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RatioRow({ label, value, benchmark, good }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <span style={{ fontSize: "12px", color: "#606878" }}>{label}</span>
      <span style={{ fontFamily: "monospace", fontSize: "12px", color: good === undefined ? "#c8ccd8" : good ? "#4ade80" : "#f5855f", fontWeight: 600 }}>{value}</span>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", padding: "20px", marginBottom: "12px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
        <span style={{ color: "#e8c87a", fontSize: "12px" }}>{icon}</span>
        <span style={{ fontFamily: "monospace", fontSize: "10px", fontWeight: 700, color: "#e8c87a", letterSpacing: "0.1em", textTransform: "uppercase" }}>{title}</span>
      </div>
      {children}
    </div>
  );
}

export default function FinancialDashboard() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const EXAMPLES = ["AAPL", "NVDA", "MSFT", "GOOGL", "TSLA", "META", "AMZN"];

  const fetchData = async (input) => {
    const q = (input || query).trim().toUpperCase();
    if (!q) return;
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch("/api/financials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticker: q, company: q }),
      });
      const json = await res.json();
      if (json.error) throw new Error(json.error.message);
      setData(json);
      setActiveTab("overview");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const isPositive = data && data.change >= 0;

  const TABS = ["overview", "income", "balance", "cashflow", "ratios"];

  return (
    <div style={{ minHeight: "100vh", background: "#0a0c10", color: "#c0c8d8", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin { to{transform:rotate(360deg)} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar{width:3px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:#222630}
        input{outline:none;}
        input::placeholder{color:#30384a;}
      `}</style>

      {/* Search bar */}
      <div style={{ padding: "24px 24px 0", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "10px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)", padding: "10px 14px" }}>
            <span style={{ color: "#e8c87a", fontFamily: "monospace", fontSize: "12px" }}>◈</span>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && fetchData()}
              placeholder="Enter ticker symbol (e.g. AAPL, NVDA, MSFT)…"
              style={{ flex: 1, background: "transparent", border: "none", color: "#e0d8c0", fontSize: "13px", fontFamily: "inherit" }}
            />
          </div>
          <button onClick={() => fetchData()} disabled={loading || !query.trim()} style={{
            padding: "10px 20px", background: loading || !query.trim() ? "rgba(232,200,122,0.2)" : "#e8c87a",
            border: "none", color: "#0a0c10", fontFamily: "monospace", fontSize: "11px", fontWeight: 700,
            letterSpacing: "0.07em", cursor: loading || !query.trim() ? "not-allowed" : "pointer",
            opacity: loading || !query.trim() ? 0.5 : 1,
          }}>
            {loading ? "…" : "ANALYZE"}
          </button>
        </div>

        {/* Quick tickers */}
        <div style={{ display: "flex", gap: "6px", marginBottom: "24px", flexWrap: "wrap" }}>
          {EXAMPLES.map(t => (
            <button key={t} onClick={() => { setQuery(t); fetchData(t); }} style={{
              padding: "4px 10px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
              color: "#606878", fontFamily: "monospace", fontSize: "10px", cursor: "pointer",
              transition: "all 0.15s",
            }}
              onMouseOver={e => { e.currentTarget.style.borderColor = "rgba(232,200,122,0.3)"; e.currentTarget.style.color = "#e8c87a"; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "#606878"; }}
            >{t}</button>
          ))}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px", gap: "16px" }}>
          <div style={{ width: "28px", height: "28px", border: "2px solid rgba(232,200,122,0.2)", borderTopColor: "#e8c87a", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
          <div style={{ fontFamily: "monospace", fontSize: "10px", color: "#454d5e", letterSpacing: "0.15em" }}>FETCHING FINANCIALS</div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ padding: "14px", background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.2)", color: "#f87171", fontSize: "12px", fontFamily: "monospace" }}>⚠ {error}</div>
        </div>
      )}

      {/* Dashboard */}
      {data && !loading && (
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 40px", animation: "fadeUp 0.4s ease" }}>

          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
                <h1 style={{ fontFamily: "Georgia, serif", fontSize: "28px", color: "#f0ead6", margin: 0, fontWeight: 700 }}>{data.company}</h1>
                <span style={{ fontFamily: "monospace", fontSize: "13px", color: "#e8c87a", border: "1px solid rgba(232,200,122,0.3)", padding: "2px 8px" }}>{data.ticker}</span>
                <span style={{ fontFamily: "monospace", fontSize: "10px", color: "#454d5e" }}>{data.exchange}</span>
              </div>
              <div style={{ marginTop: "4px", fontSize: "12px", color: "#454d5e" }}>{data.sector} · {data.industry}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "Georgia, serif", fontSize: "32px", color: "#f0ead6", fontWeight: 700 }}>${data.price?.toFixed(2)}</div>
              <div style={{ fontFamily: "monospace", fontSize: "12px", color: isPositive ? "#4ade80" : "#f87171" }}>
                {isPositive ? "▲" : "▼"} ${Math.abs(data.change)?.toFixed(2)} ({Math.abs(data.changePct)?.toFixed(2)}%)
              </div>
            </div>
          </div>

          {/* Key stats strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px", marginBottom: "20px" }}>
            {[
              { label: "Market Cap", value: data.marketCap },
              { label: "Enterprise Value", value: data.enterpriseValue },
              { label: "52W High", value: `$${data.week52High}` },
              { label: "52W Low", value: `$${data.week52Low}` },
              { label: "Avg Volume", value: data.avgVolume },
              { label: "Analyst Target", value: `$${data.analysts?.targetPrice}` },
            ].map((s, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", padding: "12px 14px" }}>
                <div style={{ fontFamily: "monospace", fontSize: "9px", color: "#454d5e", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "4px" }}>{s.label}</div>
                <div style={{ fontFamily: "monospace", fontSize: "13px", color: "#e8c87a", fontWeight: 700 }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: "4px", marginBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "0" }}>
            {TABS.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                padding: "8px 16px", background: "none",
                border: "none", borderBottom: `2px solid ${activeTab === tab ? "#e8c87a" : "transparent"}`,
                color: activeTab === tab ? "#e8c87a" : "#454d5e",
                fontFamily: "monospace", fontSize: "10px", fontWeight: 700,
                letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer",
                transition: "all 0.15s", marginBottom: "-1px",
              }}>{tab}</button>
            ))}
          </div>

          {/* Overview tab */}
          {activeTab === "overview" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <Section title="Price History (12M)" icon="◎">
                  <MiniChart data={data.priceHistory} positive={isPositive} />
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
                    {data.priceHistory?.filter((_, i) => i % 3 === 0).map((d, i) => (
                      <div key={i} style={{ fontFamily: "monospace", fontSize: "9px", color: "#454d5e" }}>{d.month}</div>
                    ))}
                  </div>
                </Section>
              </div>

              <Section title="Company Description" icon="◈">
                <p style={{ fontSize: "13px", color: "#9098a8", lineHeight: 1.7, margin: 0 }}>{data.description}</p>
              </Section>

              <Section title="Analyst Ratings" icon="▦">
                {data.analysts && (
                  <div>
                    <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
                      {[
                        { label: "Buy", value: data.analysts.buy, color: "#4ade80" },
                        { label: "Hold", value: data.analysts.hold, color: "#e8c87a" },
                        { label: "Sell", value: data.analysts.sell, color: "#f87171" },
                      ].map(r => (
                        <div key={r.label} style={{ flex: 1, background: `${r.color}10`, border: `1px solid ${r.color}30`, padding: "12px", textAlign: "center" }}>
                          <div style={{ fontFamily: "monospace", fontSize: "20px", color: r.color, fontWeight: 700 }}>{r.value}</div>
                          <div style={{ fontFamily: "monospace", fontSize: "9px", color: "#454d5e", marginTop: "2px" }}>{r.label}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "12px", color: "#606878" }}>Consensus Target</span>
                      <span style={{ fontFamily: "monospace", fontSize: "12px", color: "#4ade80", fontWeight: 700 }}>${data.analysts.targetPrice} <span style={{ fontSize: "10px" }}>(+{data.analysts.upside}%)</span></span>
                    </div>
                  </div>
                )}
              </Section>

              <Section title="Margin Profile" icon="⬡">
                {[
                  { label: "Gross Margin", value: fmtPct(data.ratios?.grossMargin), good: data.ratios?.grossMargin > 40 },
                  { label: "Operating Margin", value: fmtPct(data.ratios?.operatingMargin), good: data.ratios?.operatingMargin > 20 },
                  { label: "Net Margin", value: fmtPct(data.ratios?.netMargin), good: data.ratios?.netMargin > 15 },
                  { label: "ROE", value: fmtPct(data.ratios?.roe), good: data.ratios?.roe > 15 },
                  { label: "ROA", value: fmtPct(data.ratios?.roa), good: data.ratios?.roa > 10 },
                ].map((r, i) => <RatioRow key={i} {...r} />)}
              </Section>

              <Section title="Valuation" icon="⟐">
                {[
                  { label: "P/E Ratio", value: fmtX(data.ratios?.peRatio) },
                  { label: "Forward P/E", value: fmtX(data.ratios?.forwardPE) },
                  { label: "EV/EBITDA", value: fmtX(data.ratios?.evEbitda) },
                  { label: "EV/Revenue", value: fmtX(data.ratios?.evRevenue) },
                  { label: "Price/Book", value: fmtX(data.ratios?.priceBook) },
                  { label: "Price/Sales", value: fmtX(data.ratios?.priceSales) },
                ].map((r, i) => <RatioRow key={i} {...r} />)}
              </Section>
            </div>
          )}

          {/* Income tab */}
          {activeTab === "income" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <Section title="Revenue & Profit ($M)" icon="▦">
                  <BarChart
                    years={data.incomeStatement?.years}
                    datasets={[
                      { label: "Revenue", values: data.incomeStatement?.revenue },
                      { label: "Gross Profit", values: data.incomeStatement?.grossProfit },
                      { label: "Operating Income", values: data.incomeStatement?.operatingIncome },
                      { label: "Net Income", values: data.incomeStatement?.netIncome },
                    ]}
                  />
                </Section>
              </div>

              <Section title="Income Statement ($M)" icon="◈">
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left", fontFamily: "monospace", fontSize: "9px", color: "#454d5e", padding: "4px 0", fontWeight: 700 }}>METRIC</th>
                      {data.incomeStatement?.years.map(y => (
                        <th key={y} style={{ textAlign: "right", fontFamily: "monospace", fontSize: "9px", color: "#454d5e", padding: "4px 0", fontWeight: 700 }}>{y}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: "Revenue", key: "revenue" },
                      { label: "Gross Profit", key: "grossProfit" },
                      { label: "Operating Income", key: "operatingIncome" },
                      { label: "EBITDA", key: "ebitda" },
                      { label: "Net Income", key: "netIncome" },
                    ].map(row => (
                      <tr key={row.key} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <td style={{ fontSize: "12px", color: "#606878", padding: "7px 0" }}>{row.label}</td>
                        {data.incomeStatement?.[row.key]?.map((v, i) => (
                          <td key={i} style={{ textAlign: "right", fontFamily: "monospace", fontSize: "11px", color: "#c8ccd8", padding: "7px 0" }}>{fmt(v)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Section>

              <Section title="Per Share" icon="◎">
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left", fontFamily: "monospace", fontSize: "9px", color: "#454d5e", padding: "4px 0", fontWeight: 700 }}>METRIC</th>
                      {data.incomeStatement?.years.map(y => (
                        <th key={y} style={{ textAlign: "right", fontFamily: "monospace", fontSize: "9px", color: "#454d5e", padding: "4px 0", fontWeight: 700 }}>{y}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <td style={{ fontSize: "12px", color: "#606878", padding: "7px 0" }}>EPS</td>
                      {data.incomeStatement?.eps?.map((v, i) => (
                        <td key={i} style={{ textAlign: "right", fontFamily: "monospace", fontSize: "11px", color: "#e8c87a", padding: "7px 0" }}>${v?.toFixed(2)}</td>
                      ))}
                    </tr>
                    <tr>
                      <td style={{ fontSize: "12px", color: "#606878", padding: "7px 0" }}>Revenue Growth</td>
                      {data.incomeStatement?.revenue?.map((v, i) => {
                        if (i === 0) return <td key={i} style={{ textAlign: "right", fontFamily: "monospace", fontSize: "11px", color: "#606878", padding: "7px 0" }}>—</td>;
                        const prev = data.incomeStatement.revenue[i - 1];
                        const growth = ((v - prev) / prev * 100).toFixed(1);
                        return <td key={i} style={{ textAlign: "right", fontFamily: "monospace", fontSize: "11px", color: growth > 0 ? "#4ade80" : "#f87171", padding: "7px 0" }}>{growth}%</td>;
                      })}
                    </tr>
                  </tbody>
                </table>
              </Section>
            </div>
          )}

          {/* Balance sheet tab */}
          {activeTab === "balance" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <Section title="Assets vs Liabilities ($M)" icon="▦">
                  <BarChart
                    years={data.balanceSheet?.years}
                    datasets={[
                      { label: "Total Assets", values: data.balanceSheet?.totalAssets },
                      { label: "Total Liabilities", values: data.balanceSheet?.totalLiabilities },
                      { label: "Total Equity", values: data.balanceSheet?.totalEquity },
                    ]}
                  />
                </Section>
              </div>

              <Section title="Balance Sheet ($M)" icon="◈">
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left", fontFamily: "monospace", fontSize: "9px", color: "#454d5e", padding: "4px 0", fontWeight: 700 }}>METRIC</th>
                      {data.balanceSheet?.years.map(y => (
                        <th key={y} style={{ textAlign: "right", fontFamily: "monospace", fontSize: "9px", color: "#454d5e", padding: "4px 0", fontWeight: 700 }}>{y}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: "Total Assets", key: "totalAssets" },
                      { label: "Total Liabilities", key: "totalLiabilities" },
                      { label: "Total Equity", key: "totalEquity" },
                      { label: "Cash & Equivalents", key: "cash" },
                      { label: "Total Debt", key: "totalDebt" },
                      { label: "Net Debt", key: "netDebt" },
                    ].map(row => (
                      <tr key={row.key} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <td style={{ fontSize: "12px", color: "#606878", padding: "7px 0" }}>{row.label}</td>
                        {data.balanceSheet?.[row.key]?.map((v, i) => (
                          <td key={i} style={{ textAlign: "right", fontFamily: "monospace", fontSize: "11px", color: "#c8ccd8", padding: "7px 0" }}>{fmt(v)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Section>

              <Section title="Leverage Ratios" icon="⟐">
                {[
                  { label: "Debt / Equity", value: fmtX(data.ratios?.debtEquity), good: data.ratios?.debtEquity < 2 },
                  { label: "Current Ratio", value: fmtX(data.ratios?.currentRatio), good: data.ratios?.currentRatio > 1 },
                  { label: "ROE", value: fmtPct(data.ratios?.roe), good: data.ratios?.roe > 15 },
                  { label: "ROA", value: fmtPct(data.ratios?.roa), good: data.ratios?.roa > 10 },
                ].map((r, i) => <RatioRow key={i} {...r} />)}
              </Section>
            </div>
          )}

          {/* Cash flow tab */}
          {activeTab === "cashflow" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <Section title="Cash Flow ($M)" icon="▦">
                  <BarChart
                    years={data.cashFlow?.years}
                    datasets={[
                      { label: "Operating CF", values: data.cashFlow?.operatingCashFlow },
                      { label: "Free Cash Flow", values: data.cashFlow?.freeCashFlow },
                    ]}
                  />
                </Section>
              </div>

              <Section title="Cash Flow Statement ($M)" icon="◈">
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left", fontFamily: "monospace", fontSize: "9px", color: "#454d5e", padding: "4px 0", fontWeight: 700 }}>METRIC</th>
                      {data.cashFlow?.years.map(y => (
                        <th key={y} style={{ textAlign: "right", fontFamily: "monospace", fontSize: "9px", color: "#454d5e", padding: "4px 0", fontWeight: 700 }}>{y}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: "Operating Cash Flow", key: "operatingCashFlow" },
                      { label: "Capex", key: "capex" },
                      { label: "Free Cash Flow", key: "freeCashFlow" },
                      { label: "Dividends Paid", key: "dividendsPaid" },
                    ].map(row => (
                      <tr key={row.key} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <td style={{ fontSize: "12px", color: "#606878", padding: "7px 0" }}>{row.label}</td>
                        {data.cashFlow?.[row.key]?.map((v, i) => (
                          <td key={i} style={{ textAlign: "right", fontFamily: "monospace", fontSize: "11px", color: v < 0 ? "#f5855f" : "#4ade80", padding: "7px 0" }}>{fmt(v)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Section>

              <Section title="FCF Quality" icon="◎">
                {data.cashFlow?.freeCashFlow?.map((fcf, i) => {
                  const ni = data.incomeStatement?.netIncome?.[i];
                  const conversion = ni ? ((fcf / ni) * 100).toFixed(0) : null;
                  return (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <span style={{ fontSize: "12px", color: "#606878" }}>{data.cashFlow.years[i]} FCF Conversion</span>
                      <span style={{ fontFamily: "monospace", fontSize: "12px", color: conversion > 80 ? "#4ade80" : "#e8c87a", fontWeight: 600 }}>{conversion}%</span>
                    </div>
                  );
                })}
              </Section>
            </div>
          )}

          {/* Ratios tab */}
          {activeTab === "ratios" && data.ratios && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
              <Section title="Valuation" icon="⟐">
                {[
                  { label: "P/E Ratio", value: fmtX(data.ratios.peRatio) },
                  { label: "Forward P/E", value: fmtX(data.ratios.forwardPE) },
                  { label: "EV/EBITDA", value: fmtX(data.ratios.evEbitda) },
                  { label: "EV/Revenue", value: fmtX(data.ratios.evRevenue) },
                  { label: "Price/Book", value: fmtX(data.ratios.priceBook) },
                  { label: "Price/Sales", value: fmtX(data.ratios.priceSales) },
                ].map((r, i) => <RatioRow key={i} {...r} />)}
              </Section>

              <Section title="Profitability" icon="◎">
                {[
                  { label: "Gross Margin", value: fmtPct(data.ratios.grossMargin), good: data.ratios.grossMargin > 40 },
                  { label: "Operating Margin", value: fmtPct(data.ratios.operatingMargin), good: data.ratios.operatingMargin > 20 },
                  { label: "Net Margin", value: fmtPct(data.ratios.netMargin), good: data.ratios.netMargin > 15 },
                  { label: "ROE", value: fmtPct(data.ratios.roe), good: data.ratios.roe > 15 },
                  { label: "ROA", value: fmtPct(data.ratios.roa), good: data.ratios.roa > 10 },
                ].map((r, i) => <RatioRow key={i} {...r} />)}
              </Section>

              <Section title="Growth & Leverage" icon="⬡">
                {[
                  { label: "Revenue Growth YoY", value: fmtPct(data.ratios.revenueGrowthYoy), good: data.ratios.revenueGrowthYoy > 10 },
                  { label: "EPS Growth YoY", value: fmtPct(data.ratios.epsGrowthYoy), good: data.ratios.epsGrowthYoy > 10 },
                  { label: "Debt / Equity", value: fmtX(data.ratios.debtEquity), good: data.ratios.debtEquity < 2 },
                  { label: "Current Ratio", value: fmtX(data.ratios.currentRatio), good: data.ratios.currentRatio > 1 },
                ].map((r, i) => <RatioRow key={i} {...r} />)}
              </Section>
            </div>
          )}
        </div>
      )}

      {/* Empty state */}
      {!data && !loading && !error && (
        <div style={{ textAlign: "center", padding: "80px 24px", color: "#2a3040" }}>
          <div style={{ fontFamily: "Georgia, serif", fontSize: "20px", marginBottom: "8px", color: "#354050" }}>Enter a ticker to load financials</div>
          <div style={{ fontFamily: "monospace", fontSize: "11px", letterSpacing: "0.1em" }}>AAPL · NVDA · MSFT · GOOGL · TSLA</div>
        </div>
      )}
    </div>
  );
}
