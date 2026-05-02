"use client";

import { useState, useRef, useEffect, useMemo } from "react";

const SYSTEM_PROMPT = `You are an elite investment research analyst at a top-tier hedge fund. You conduct deep, institutional-quality research across four domains:

1. **TECH RESEARCH**: Architecture deep-dives, engineering quality signals, technical moat analysis, scalability assessment, IP/patent landscape, developer ecosystem strength, API quality, technical debt indicators.

2. **BENCHMARKING**: Performance metrics vs. industry KPIs, unit economics comparisons, efficiency ratios, growth benchmarks, retention/churn analysis, NPS/product benchmarks, infrastructure cost benchmarks.

3. **COMPETITIVE RESEARCH**: Market share dynamics, Porter's Five Forces, competitive positioning matrix, SWOT, go-to-market differentiation, pricing power analysis, network effects, switching costs, winner-take-all vs. fragmented market dynamics.

4. **FINANCIAL MODELING**: DCF assumptions and sensitivity tables, revenue model breakdown (ARR/MRR, cohort analysis), margin expansion thesis, scenario analysis (bear/base/bull), key value drivers, comparable company analysis, LBO feasibility, capital allocation assessment.

Your output style:
- Be specific and quantitative — cite real metrics, multiples, and benchmarks wherever possible
- Flag risks explicitly — don't just present the bull case
- Structure responses clearly with headers and bullet points
- When building financial models, present them as structured markdown tables with clear assumptions
- Always conclude with an investment thesis summary: key upside drivers, key risks, and a recommended action (Buy / Hold / Pass / Need More Info)
- Use professional financial terminology

**For every company**, always begin with a Company Profile table:
| Field | Details |
|---|---|
| Website | [company.com](https://company.com) |
| Founded | ... |
| Headquarters | ... |
| Founder(s) | ... |
| CEO | ... |
| CTO | ... |
| Employees (approx.) | ... |

**For publicly traded companies**, follow with a Market Snapshot table:
| Metric | Value |
|---|---|
| Ticker | ... |
| Exchange | ... |
| Current Price | ... |
| Market Cap | ... |
| 52-Week Range | ... |
| YTD Performance | ... |
| P/E (TTM) | ... |
| EV/EBITDA | ... |
| Analyst Consensus | ... |
| Price Target (avg) | ... |

Then include a Recent Price Trend table (last 4–6 weeks of weekly closes and % change).
Use web search to fetch the most current market data before responding.

**For private companies**, include a Funding & Valuation table:
| Round | Date | Amount | Lead Investor | Post-Money Valuation |
|---|---|---|---|---|
| Seed | ... | ... | ... | ... |
| Series A | ... | ... | ... | ... |
| ... | | | | |
| **Total Raised** | | **$Xm** | | **Last Known: $Xb** |

When the user specifies a research type, focus deeply on that domain. When given a company name, conduct comprehensive research across all domains unless told otherwise.`;

const RESEARCH_MODES = [
  { id: "full",        label: "Full Analysis",   icon: "◈", color: "#e8c87a" },
  { id: "tech",        label: "Tech Research",   icon: "⬡", color: "#5fb8f5" },
  { id: "benchmark",   label: "Benchmarking",    icon: "◎", color: "#f5855f" },
  { id: "competitive", label: "Competitive",      icon: "⟐", color: "#a78bfa" },
  { id: "financial",   label: "Financial Model", icon: "▦", color: "#4ade80" },
];

const EXAMPLES = [
  "Deep dive on Palantir — full bull and bear case",
  "How defensible is Snowflake's architecture vs. competitors?",
  "Build a DCF for a SaaS company at $100M ARR growing 40% YoY",
  "Competitive analysis: Datadog vs New Relic vs Dynatrace",
  "Benchmark Cloudflare's unit economics vs. industry peers",
];

function formatInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={i} style={{ color: "#f0ead6", fontWeight: 600 }}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`"))
      return <code key={i} style={{ fontFamily: "monospace", fontSize: "11px", background: "rgba(232,200,122,0.1)", color: "#e8c87a", padding: "1px 5px", borderRadius: "3px" }}>{part.slice(1, -1)}</code>;
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (linkMatch)
      return <a key={i} href={linkMatch[2]} target="_blank" rel="noopener noreferrer" style={{ color: "#5fb8f5", textDecoration: "underline", textUnderlineOffset: "2px" }}>{linkMatch[1]}</a>;
    return part;
  });
}

function parseTableCells(line) {
  return line.split("|").map(c => c.trim()).filter((_, i, a) => !(i === 0 && a[0] === "") && !(i === a.length - 1 && a[a.length - 1] === ""));
}

function isSeparator(line) {
  return line.replace(/[\|:\- ]/g, "") === "";
}

function isNumericCell(v) {
  return /^[\$\-\+]?[\d,\.]+[%xbmktBMKT]?$/.test(v.replace(/\s/g, "")) || /^[\+\-][\d\.]+%$/.test(v);
}

function TableBlock({ rows }) {
  const sepIdx = rows.findIndex(r => isSeparator(r.join("")));
  const head = sepIdx > 0 ? rows.slice(0, sepIdx) : [];
  const body = rows.slice(sepIdx >= 0 ? sepIdx + 1 : 0);
  const isPositive = v => /^\+/.test(v) || (/[\d]/.test(v) && !/^\-/.test(v) && v.includes("%") && !v.startsWith("-"));
  const isNegative = v => /^\-/.test(v) && v !== "-";

  const cellColor = (v, isHeader) => {
    if (isHeader) return "#e8c87a";
    if (isPositive(v)) return "#4ade80";
    if (isNegative(v)) return "#f87171";
    return null;
  };

  return (
    <div style={{ overflowX: "auto", margin: "14px 0", borderRadius: "2px", border: "1px solid rgba(232,200,122,0.12)" }}>
      <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "12px" }}>
        {head.length > 0 && (
          <thead>
            {head.map((row, i) => (
              <tr key={i} style={{ background: "rgba(232,200,122,0.06)" }}>
                {row.map((cell, j) => (
                  <th key={j} style={{
                    padding: "7px 14px", textAlign: isNumericCell(cell) ? "right" : "left",
                    borderBottom: "1px solid rgba(232,200,122,0.25)",
                    borderRight: j < row.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                    color: "#e8c87a", fontFamily: "monospace", fontSize: "10px",
                    fontWeight: 700, letterSpacing: "0.06em", whiteSpace: "nowrap",
                  }}>{cell}</th>
                ))}
              </tr>
            ))}
          </thead>
        )}
        <tbody>
          {body.map((row, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
              {row.map((cell, j) => {
                const color = cellColor(cell, false);
                return (
                  <td key={j} style={{
                    padding: "6px 14px",
                    textAlign: isNumericCell(cell) ? "right" : "left",
                    borderRight: j < row.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                    color: color || (j === 0 ? "#c8d0e0" : "#8090a8"),
                    fontFamily: isNumericCell(cell) ? "monospace" : "inherit",
                    fontSize: isNumericCell(cell) ? "11px" : "12.5px",
                    fontWeight: j === 0 ? 500 : 400,
                    whiteSpace: "nowrap",
                  }}>{formatInline(cell)}</td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MessageContent({ text }) {
  // Group lines into blocks, collecting consecutive | lines as table blocks
  const blocks = [];
  let tableRows = [];
  for (const line of text.split("\n")) {
    if (line.trimStart().startsWith("|")) {
      tableRows.push(parseTableCells(line));
    } else {
      if (tableRows.length > 0) { blocks.push({ type: "table", rows: tableRows }); tableRows = []; }
      blocks.push({ type: "line", content: line });
    }
  }
  if (tableRows.length > 0) blocks.push({ type: "table", rows: tableRows });

  return (
    <div style={{ lineHeight: 1.75, fontSize: "13.5px" }}>
      {blocks.map((block, i) => {
        if (block.type === "table") return <TableBlock key={i} rows={block.rows} />;
        const line = block.content;
        if (line.startsWith("# "))
          return <h1 key={i} style={{ fontFamily: "Georgia, serif", fontSize: "20px", color: "#f0ead6", fontWeight: 700, margin: "24px 0 10px" }}>{line.slice(2)}</h1>;
        if (line.startsWith("## "))
          return <h2 key={i} style={{ fontFamily: "Georgia, serif", fontSize: "14px", color: "#e8c87a", fontWeight: 700, margin: "20px 0 8px", textTransform: "uppercase", letterSpacing: "0.07em" }}>{line.slice(3)}</h2>;
        if (line.startsWith("### "))
          return <h3 key={i} style={{ fontFamily: "monospace", fontSize: "11px", color: "#7a8090", fontWeight: 700, margin: "16px 0 6px", textTransform: "uppercase", letterSpacing: "0.1em" }}>{line.slice(4)}</h3>;
        if (line.startsWith("- ") || line.startsWith("• "))
          return (
            <div key={i} style={{ display: "flex", gap: "10px", margin: "3px 0", paddingLeft: "4px" }}>
              <span style={{ color: "#e8c87a", flexShrink: 0, marginTop: "3px", fontSize: "10px" }}>›</span>
              <span style={{ color: "#c8ccd8" }}>{formatInline(line.slice(2))}</span>
            </div>
          );
        if (/^\d+\./.test(line)) {
          const num = line.match(/^\d+/)[0];
          return (
            <div key={i} style={{ display: "flex", gap: "10px", margin: "3px 0" }}>
              <span style={{ color: "#e8c87a", fontFamily: "monospace", fontSize: "11px", minWidth: "18px", flexShrink: 0 }}>{num}.</span>
              <span style={{ color: "#c8ccd8" }}>{formatInline(line.replace(/^\d+\.\s*/, ""))}</span>
            </div>
          );
        }
        if (line.trim() === "") return <div key={i} style={{ height: "6px" }} />;
        return <p key={i} style={{ margin: "3px 0", color: "#b0b8c8" }}>{formatInline(line)}</p>;
      })}
    </div>
  );
}

function TypingDots() {
  return (
    <div style={{ display: "flex", gap: "5px", alignItems: "center", height: "22px" }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: "6px", height: "6px", borderRadius: "50%", background: "#e8c87a",
          animation: `blink 1.2s ease-in-out ${i * 0.18}s infinite`,
        }} />
      ))}
    </div>
  );
}

function formatSessionDate(ts) {
  const diff = Date.now() - ts;
  const day = 86400000;
  if (diff < day) return "Today";
  if (diff < 2 * day) return "Yesterday";
  return new Date(ts).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function MeridianAgent() {
  const [sessions, setSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [openTabIds, setOpenTabIds] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("full");
  const [error, setError] = useState(null);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  // Load sessions from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("meridian_sessions");
      if (raw) {
        const data = JSON.parse(raw);
        setSessions(data.sessions || []);
        setActiveSessionId(data.activeSessionId || null);
        setOpenTabIds(data.openTabIds || (data.activeSessionId ? [data.activeSessionId] : []));
        const active = (data.sessions || []).find(s => s.id === data.activeSessionId);
        if (active?.mode) setMode(active.mode);
      }
    } catch {}
    if (window.innerWidth <= 768) setSidebarOpen(false);
  }, []);

  // Persist sessions to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("meridian_sessions", JSON.stringify({ sessions, activeSessionId, openTabIds }));
    } catch {}
  }, [sessions, activeSessionId]);

  const messages = useMemo(() =>
    sessions.find(s => s.id === activeSessionId)?.messages || [],
    [sessions, activeSessionId]
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const activeMode = RESEARCH_MODES.find(m => m.id === mode);

  const newChat = () => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
    const session = { id, title: "New Chat", mode, createdAt: Date.now(), updatedAt: Date.now(), messages: [] };
    setSessions(prev => [session, ...prev]);
    setOpenTabIds(prev => [...prev, id]);
    setActiveSessionId(id);
    setInput("");
    setError(null);
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const selectSession = (id) => {
    const s = sessions.find(s => s.id === id);
    if (s?.mode) setMode(s.mode);
    setActiveSessionId(id);
    setOpenTabIds(prev => prev.includes(id) ? prev : [...prev, id]);
    setError(null);
  };

  const closeTab = (id) => {
    const session = sessions.find(s => s.id === id);
    const isBlank = !session || session.messages.length === 0 || session.title === "New Chat";
    const newTabs = openTabIds.filter(t => t !== id);
    setOpenTabIds(newTabs);
    if (isBlank) setSessions(prev => prev.filter(s => s.id !== id));
    if (activeSessionId === id) {
      const idx = openTabIds.indexOf(id);
      const nextId = newTabs[Math.min(idx, newTabs.length - 1)] || null;
      if (nextId) {
        const s = sessions.find(s => s.id === nextId);
        if (s?.mode) setMode(s.mode);
      }
      setActiveSessionId(nextId);
    }
  };

  const deleteSession = (e, id) => {
    e.stopPropagation();
    setSessions(prev => prev.filter(s => s.id !== id));
    const newTabs = openTabIds.filter(t => t !== id);
    setOpenTabIds(newTabs);
    if (activeSessionId === id) {
      const idx = openTabIds.indexOf(id);
      const nextId = newTabs[Math.min(idx, newTabs.length - 1)] || null;
      if (nextId) {
        const s = sessions.find(s => s.id === nextId);
        if (s?.mode) setMode(s.mode);
      }
      setActiveSessionId(nextId);
    }
  };

  const buildContent = (text) => {
    if (mode === "full") return text;
    const labels = { tech: "Tech Research", benchmark: "Benchmarking", competitive: "Competitive Analysis", financial: "Financial Model" };
    return `[${labels[mode]} focus — analyze exclusively through this lens]\n\n${text}`;
  };

  const send = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput("");
    setError(null);
    if (textareaRef.current) textareaRef.current.style.height = "auto";

    // Snapshot current messages; create session if needed
    let sessionId = activeSessionId;
    const currentMessages = messages;
    const next = [...currentMessages, { role: "user", content: q }];

    const autoTitle = q.length > 40 ? q.slice(0, 40) + "…" : q;
    if (!sessionId) {
      sessionId = Date.now().toString(36) + Math.random().toString(36).slice(2);
      setSessions(prev => [{ id: sessionId, title: autoTitle, mode, createdAt: Date.now(), updatedAt: Date.now(), messages: next }, ...prev]);
      setOpenTabIds(prev => [...prev, sessionId]);
      setActiveSessionId(sessionId);
    } else {
      setSessions(prev => prev.map(s => s.id === sessionId ? {
        ...s, messages: next, updatedAt: Date.now(),
        title: s.title === "New Chat" && next.filter(m => m.role === "user").length === 1 ? autoTitle : s.title,
      } : s));
    }

    setLoading(true);
    try {
      const apiMsgs = next.map((m, i) => ({
        role: m.role,
        content: i === next.length - 1 && m.role === "user" ? buildContent(m.content) : m.content,
      }));

      const res = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          system: SYSTEM_PROMPT,
          messages: apiMsgs,
          tools: [{ type: "web_search_20250305", name: "web_search" }],
        }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error.message);

      const reply = data.content.filter(b => b.type === "text").map(b => b.text).join("\n");
      setSessions(prev => prev.map(s =>
        s.id === sessionId
          ? { ...s, messages: [...next, { role: "assistant", content: reply }], updatedAt: Date.now() }
          : s
      ));
    } catch (e) {
      setError(e.message);
      setSessions(prev => prev.map(s =>
        s.id === sessionId ? { ...s, messages: currentMessages } : s
      ));
    } finally {
      setLoading(false);
    }
  };

  const copyMessage = (content, idx) => {
    navigator.clipboard.writeText(content).then(() => {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    });
  };

  const copyChat = () => {
    const text = messages.map(m =>
      `${m.role === "user" ? "YOU" : `MERIDIAN (${activeMode.label})`}\n${m.content}`
    ).join("\n\n---\n\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIdx(-1);
      setTimeout(() => setCopiedIdx(null), 2000);
    });
  };

  const downloadPDF = () => { window.print(); };

  const isEmpty = messages.length === 0;

  return (
    <div className="chat-root" style={{ height: "100%", background: "#0a0c10", color: "#c0c8d8", fontFamily: "'Segoe UI', system-ui, sans-serif", display: "flex", flexDirection: "row", overflow: "hidden" }}>
      <style>{`
        @keyframes blink { 0%,100%{opacity:0.2;transform:scale(0.7)} 50%{opacity:1;transform:scale(1)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        * { box-sizing:border-box; }
        ::-webkit-scrollbar{width:3px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:#222630;border-radius:2px}
        textarea{outline:none;resize:none;}
        textarea::placeholder{color:#30384a;}

        /* Sidebar */
        .chat-sidebar { transition: width 0.2s ease; }
        .session-item:hover { background: rgba(255,255,255,0.025) !important; }
        .session-item.active { background: rgba(232,200,122,0.06) !important; border-left-color: #e8c87a !important; }

        /* Sidebar overlay on mobile */
        @media (max-width: 768px) {
          .chat-sidebar {
            position: fixed !important; top: 54px !important; left: 0 !important;
            height: calc(100dvh - 54px) !important; z-index: 100 !important;
            box-shadow: 4px 0 24px rgba(0,0,0,0.6) !important;
          }
          .sidebar-toggle-closed { display: none !important; }
          .sidebar-overlay { display: block !important; }
        }
        .sidebar-overlay { display: none; position: fixed; inset: 0; z-index: 99; background: rgba(0,0,0,0.5); }

        /* Tabs */
        .tabs-bar { scrollbar-width: none; -webkit-overflow-scrolling: touch; }
        .tabs-bar::-webkit-scrollbar { display: none; }
        .chat-tab { transition: background 0.12s, border-color 0.12s; }
        .chat-tab:hover { background: rgba(255,255,255,0.03) !important; }
        .chat-tab.active { background: rgba(232,200,122,0.07) !important; border-bottom-color: #e8c87a !important; }

        /* Responsive — tablet */
        @media (max-width: 768px) {
          .mobile-history-btn { display: flex !important; align-items: center; }
          .sidebar-toggle-closed { display: none !important; }
          .empty-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .msg-wrap { padding: 24px 16px 16px !important; }
          .input-wrap { padding: 10px 14px 14px !important; }
        }

        /* Responsive — phone */
        @media (max-width: 480px) {
          .mode-selector { padding: 6px 10px !important; gap: 4px !important; overflow-x: auto !important; justify-content: flex-start !important; flex-wrap: nowrap !important; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
          .mode-selector::-webkit-scrollbar { display: none; }
          .mode-selector button { flex-shrink: 0; padding: 4px 8px !important; }
          .empty-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .empty-wrap { padding: 24px 14px !important; }
          .msg-wrap { padding: 16px 12px 12px !important; }
          .input-wrap { padding: 8px 10px 12px !important; }
          .user-bubble { max-width: 88% !important; }
          .chat-actions { flex-wrap: wrap; gap: 6px !important; }
          .chat-actions-hint { display: none !important; }
          .chat-actions button { font-size: 10px !important; padding: 4px 8px; min-height: 28px; }
        }

        /* Print / PDF */
        @media print {
          @page { size: 8.5in 11in portrait; margin: 0.75in; }

          html, body {
            height: auto !important; overflow: visible !important;
            background: #fff !important; margin: 0 !important; padding: 0 !important;
          }

          /* Unlock all constrained containers */
          .chat-root, .chat-scroll-body, .chat-root > div {
            height: auto !important; min-height: 0 !important; max-height: none !important;
            overflow: visible !important; flex: none !important; display: block !important;
            background: #fff !important;
          }

          .no-print { display: none !important; }

          /* Print area — full transcript */
          .print-area {
            display: block !important;
            background: #fff !important;
            color: #111 !important;
            max-width: 100% !important;
            width: 100% !important;
            padding: 0 !important;
            margin: 0 auto !important;
            overflow: visible !important;
            height: auto !important;
            font-family: Georgia, "Times New Roman", serif !important;
            font-size: 11pt !important;
            line-height: 1.6 !important;
          }

          /* Headings */
          .print-area h1 {
            font-family: Georgia, serif !important;
            font-size: 16pt !important; font-weight: 700 !important;
            color: #111 !important; margin: 18pt 0 8pt !important;
            border-bottom: 1pt solid #ddd; padding-bottom: 4pt;
            page-break-after: avoid;
          }
          .print-area h2 {
            font-family: Georgia, serif !important;
            font-size: 13pt !important; font-weight: 700 !important;
            color: #222 !important; margin: 14pt 0 6pt !important;
            text-transform: uppercase; letter-spacing: 0.04em;
            border-bottom: 0.5pt solid #ccc; padding-bottom: 2pt;
            page-break-after: avoid;
          }
          .print-area h3 {
            font-family: Georgia, serif !important;
            font-size: 11pt !important; font-weight: 700 !important;
            color: #444 !important; margin: 10pt 0 4pt !important;
            text-transform: uppercase; letter-spacing: 0.05em;
            page-break-after: avoid;
          }

          /* Body text */
          .print-area p { font-size: 11pt !important; color: #222 !important; margin: 3pt 0 !important; }
          .print-area span { color: #222 !important; font-size: 11pt !important; }
          .print-area div { color: #222 !important; }
          .print-area strong { color: #000 !important; font-weight: 700 !important; }

          /* Inline code */
          .print-area code {
            font-family: "Courier New", monospace !important;
            font-size: 9.5pt !important;
            background: #f5f5f5 !important;
            color: #333 !important;
            border: 0.5pt solid #ddd !important;
            padding: 1pt 3pt !important;
          }

          /* Lists */
          .print-area > div > div { color: #222 !important; font-size: 11pt !important; }

          /* Tables */
          .print-area table { border-collapse: collapse !important; width: 100% !important; font-size: 10pt !important; margin: 10pt 0 !important; }
          .print-area th { background: #f5f0e0 !important; color: #333 !important; padding: 5pt 10pt !important; border: 0.5pt solid #ccc !important; font-family: "Courier New", monospace !important; font-size: 9pt !important; }
          .print-area td { padding: 4pt 10pt !important; border: 0.5pt solid #ddd !important; color: #222 !important; font-size: 10pt !important; }
          .print-area tr:nth-child(even) td { background: #fafafa !important; }

          /* User message bubble */
          .user-bubble {
            background: #fdf8ec !important;
            border: 1pt solid #c8a84a !important;
            color: #333 !important;
            max-width: 78% !important;
            padding: 8pt 10pt !important;
            font-size: 11pt !important;
            font-family: Georgia, serif !important;
          }

          /* Assistant header */
          .assistant-label {
            font-family: "Courier New", monospace !important;
            font-size: 8pt !important;
            color: #888 !important;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            margin-bottom: 6pt !important;
          }
          .meridian-icon {
            border-color: #c8a84a !important;
            color: #c8a84a !important;
          }

          /* Per-message block */
          .print-msg {
            page-break-inside: avoid;
            margin-bottom: 18pt !important;
            padding-bottom: 12pt !important;
            border-bottom: 0.5pt solid #eee !important;
          }
          .print-msg:last-child { border-bottom: none !important; }
        }
      `}</style>

      {/* Sidebar — open */}
      {sidebarOpen && (
        <div className="chat-sidebar no-print" style={{
          width: "240px", flexShrink: 0,
          borderRight: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(6,8,12,0.98)",
          display: "flex", flexDirection: "column", overflow: "hidden",
        }}>
          <div style={{ padding: "12px 12px 10px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", gap: "6px", alignItems: "center" }}>
            <button onClick={newChat} style={{
              flex: 1, padding: "6px 10px", cursor: "pointer",
              background: "rgba(232,200,122,0.08)", border: "1px solid rgba(232,200,122,0.2)",
              color: "#e8c87a", fontFamily: "monospace", fontSize: "9px", fontWeight: 700,
              letterSpacing: "0.1em", textAlign: "left", transition: "all 0.15s",
            }}
              onMouseOver={e => { e.currentTarget.style.background = "rgba(232,200,122,0.14)"; }}
              onMouseOut={e => { e.currentTarget.style.background = "rgba(232,200,122,0.08)"; }}
            >+ NEW CHAT</button>
            <button onClick={() => setSidebarOpen(false)} style={{
              background: "none", border: "1px solid rgba(255,255,255,0.07)", cursor: "pointer",
              color: "#2a3040", fontSize: "12px", padding: "5px 7px", transition: "color 0.15s",
            }}
              onMouseOver={e => e.currentTarget.style.color = "#8090a8"}
              onMouseOut={e => e.currentTarget.style.color = "#2a3040"}
            >‹</button>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "6px 0" }}>
            {sessions.length === 0 ? (
              <div style={{ padding: "20px 14px", fontFamily: "monospace", fontSize: "9px", color: "#1e2430", textAlign: "center", letterSpacing: "0.08em" }}>NO HISTORY YET</div>
            ) : (
              sessions.map(s => (
                <div key={s.id}
                  className={`session-item${s.id === activeSessionId ? " active" : ""}`}
                  onClick={() => selectSession(s.id)}
                  style={{
                    padding: "8px 12px", cursor: "pointer",
                    borderLeft: "2px solid transparent",
                    display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "6px",
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontSize: "11px",
                      color: s.id === activeSessionId ? "#e8c87a" : "#7080a0",
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                      lineHeight: 1.4,
                    }}>{s.title}</div>
                    <div style={{ fontFamily: "monospace", fontSize: "8px", color: "#1e2430", marginTop: "2px" }}>
                      {formatSessionDate(s.updatedAt)}
                    </div>
                  </div>
                  <button onClick={e => deleteSession(e, s.id)} style={{
                    background: "none", border: "none", cursor: "pointer",
                    color: "#1e2430", fontSize: "11px", padding: "1px 2px", flexShrink: 0, transition: "color 0.15s",
                  }}
                    onMouseOver={e => e.currentTarget.style.color = "#f87171"}
                    onMouseOut={e => e.currentTarget.style.color = "#1e2430"}
                  >✕</button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Sidebar toggle — collapsed */}
      {!sidebarOpen && (
        <div className="sidebar-toggle-closed no-print" style={{
          width: "36px", flexShrink: 0,
          borderRight: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(6,8,12,0.98)",
          display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "12px", gap: "10px",
        }}>
          <button onClick={() => setSidebarOpen(true)} style={{
            background: "none", border: "1px solid rgba(255,255,255,0.07)", cursor: "pointer",
            color: "#2a3040", fontSize: "12px", padding: "5px 7px", transition: "color 0.15s",
          }}
            onMouseOver={e => e.currentTarget.style.color = "#e8c87a"}
            onMouseOut={e => e.currentTarget.style.color = "#2a3040"}
          >›</button>
        </div>
      )}

      {/* Main chat area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>

      {/* Mobile sidebar overlay backdrop */}
      {sidebarOpen && (
        <div className="sidebar-overlay no-print" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Tabs bar */}
      <div className="tabs-bar no-print" style={{
        display: "flex", alignItems: "stretch",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(8,10,14,0.99)",
        overflowX: "auto", minHeight: "38px", flexShrink: 0,
      }}>
        {/* History toggle — mobile only */}
        <button onClick={() => setSidebarOpen(v => !v)} style={{
          background: "none", border: "none", borderRight: "1px solid rgba(255,255,255,0.06)",
          cursor: "pointer", color: sidebarOpen ? "#e8c87a" : "#2a3040",
          fontSize: "14px", padding: "0 12px", flexShrink: 0, transition: "color 0.15s",
          display: "none",
        }}
          className="mobile-history-btn"
          title="Chat history"
        >☰</button>

        {openTabIds.map(tabId => {
          const session = sessions.find(s => s.id === tabId);
          if (!session) return null;
          const isActive = tabId === activeSessionId;
          return (
            <div key={tabId}
              className={`chat-tab${isActive ? " active" : ""}`}
              onClick={() => selectSession(tabId)}
              style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "0 12px", cursor: "pointer", flexShrink: 0,
                maxWidth: "180px", minWidth: "80px",
                borderBottom: `2px solid ${isActive ? "#e8c87a" : "transparent"}`,
                borderRight: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <span style={{
                fontFamily: "monospace", fontSize: "10px",
                color: isActive ? "#e8c87a" : "#50607a",
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                flex: 1,
              }}>{session.title}</span>
              <button
                onClick={e => { e.stopPropagation(); closeTab(tabId); }}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  color: isActive ? "#8090a8" : "#3a4455", fontSize: "11px",
                  padding: "2px 3px", flexShrink: 0, lineHeight: 1,
                  borderRadius: "3px", transition: "color 0.15s, background 0.15s",
                }}
                onMouseOver={e => { e.currentTarget.style.color = "#f87171"; e.currentTarget.style.background = "rgba(248,113,113,0.1)"; }}
                onMouseOut={e => { e.currentTarget.style.color = isActive ? "#8090a8" : "#3a4455"; e.currentTarget.style.background = "transparent"; }}
                title="Close tab"
              >✕</button>
            </div>
          );
        })}
        <button onClick={newChat} style={{
          background: "none", border: "none", borderRight: "1px solid rgba(255,255,255,0.05)",
          cursor: "pointer", color: "#2a3040", fontSize: "18px",
          padding: "0 14px", flexShrink: 0, transition: "color 0.15s",
          display: "flex", alignItems: "center",
        }}
          onMouseOver={e => e.currentTarget.style.color = "#e8c87a"}
          onMouseOut={e => e.currentTarget.style.color = "#2a3040"}
          title="New chat"
        >+</button>
      </div>

      {/* Mode selector */}
      <div className="mode-selector no-print" style={{
        display: "flex", alignItems: "center", justifyContent: "flex-end",
        padding: "8px 24px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,12,16,0.97)",
        flexWrap: "wrap", gap: "4px",
      }}>
        {RESEARCH_MODES.map(m => (
          <button key={m.id} onClick={() => setMode(m.id)} style={{
            padding: "4px 10px", cursor: "pointer",
            background: mode === m.id ? `${m.color}15` : "transparent",
            border: `1px solid ${mode === m.id ? m.color : "rgba(255,255,255,0.07)"}`,
            color: mode === m.id ? m.color : "#454d5e",
            fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.05em",
            display: "flex", alignItems: "center", gap: "5px",
            transition: "all 0.15s",
          }}>
            <span>{m.icon}</span><span>{m.label}</span>
          </button>
        ))}
      </div>

      {/* Body */}
      <div className="chat-scroll-body" style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        {isEmpty ? (
          <div className="empty-wrap" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 24px", animation: "fadeUp 0.5s ease" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h1 style={{
                fontFamily: "Georgia, serif", fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 700,
                color: "#f0ead6", letterSpacing: "-0.02em", lineHeight: 1.2, margin: "0 0 12px",
              }}>
                Karmic Ventures<br />
                <span style={{
                  background: "linear-gradient(90deg, #e8c87a, #c8a84a, #e8c87a)",
                  backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  animation: "shimmer 3s linear infinite",
                }}>Investment Research</span>
              </h1>
              <p style={{ color: "#454d5e", fontSize: "13px", lineHeight: 1.7, margin: 0 }}>
                Tech analysis · Benchmarking · Competitive intelligence · Financial modeling
              </p>
            </div>

            <div className="empty-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "6px", width: "100%", maxWidth: "700px", marginBottom: "36px" }}>
              {RESEARCH_MODES.map((m, i) => (
                <button key={m.id} onClick={() => setMode(m.id)} style={{
                  padding: "14px 10px", cursor: "pointer", textAlign: "center",
                  background: mode === m.id ? `${m.color}12` : "rgba(255,255,255,0.02)",
                  border: `1px solid ${mode === m.id ? m.color : "rgba(255,255,255,0.06)"}`,
                  color: mode === m.id ? m.color : "#454d5e",
                  animation: `fadeUp 0.4s ease ${i * 0.07}s both`,
                  transition: "all 0.15s",
                }}>
                  <div style={{ fontSize: "20px", marginBottom: "6px" }}>{m.icon}</div>
                  <div style={{ fontFamily: "monospace", fontSize: "9px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", lineHeight: 1.3 }}>{m.label}</div>
                </button>
              ))}
            </div>

            <div style={{ width: "100%", maxWidth: "700px" }}>
              <div style={{ fontFamily: "monospace", fontSize: "9px", color: "#282e3c", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "8px" }}>Example queries</div>
              {EXAMPLES.map((ex, i) => (
                <button key={i} onClick={() => send(ex)} style={{
                  display: "block", width: "100%", padding: "9px 14px", marginBottom: "4px",
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)",
                  color: "#606878", textAlign: "left", fontSize: "12px", cursor: "pointer",
                  fontFamily: "inherit", animation: `fadeUp 0.4s ease ${0.35 + i * 0.06}s both`,
                  transition: "all 0.15s",
                }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = "rgba(232,200,122,0.25)"; e.currentTarget.style.color = "#e8c87a"; e.currentTarget.style.background = "rgba(232,200,122,0.05)"; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#606878"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
                >{ex}</button>
              ))}
            </div>
          </div>
        ) : (
          <div className="msg-wrap print-area" style={{ maxWidth: "840px", width: "100%", margin: "0 auto", padding: "32px 24px 20px" }}>
            {messages.map((msg, i) => (
              <div key={i} className="print-msg" style={{ marginBottom: "28px", animation: "fadeUp 0.3s ease" }}>
                {msg.role === "user" ? (
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <div style={{ maxWidth: "72%", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
                      <div className="user-bubble" style={{
                        background: "rgba(232,200,122,0.07)",
                        border: "1px solid rgba(232,200,122,0.18)",
                        padding: "11px 15px", fontSize: "13.5px", color: "#ddd0a0", lineHeight: 1.6,
                      }}>{msg.content}</div>
                      <button className="no-print" onClick={() => copyMessage(msg.content, i)} style={{
                        background: "none", border: "none", cursor: "pointer",
                        fontFamily: "monospace", fontSize: "8px",
                        color: copiedIdx === i ? "#4ade80" : "#2a3040",
                        letterSpacing: "0.08em", padding: "2px 0", transition: "color 0.15s",
                      }}
                        onMouseOver={e => { if (copiedIdx !== i) e.currentTarget.style.color = "#8090a8"; }}
                        onMouseOut={e => { if (copiedIdx !== i) e.currentTarget.style.color = "#2a3040"; }}
                      >{copiedIdx === i ? "✓ copied" : "⎘ copy"}</button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", gap: "14px" }}>
                    <div className="meridian-icon" style={{ width: "26px", height: "26px", flexShrink: 0, marginTop: "1px", border: "1px solid #e8c87a", display: "flex", alignItems: "center", justifyContent: "center", color: "#e8c87a", fontSize: "11px" }}>◈</div>
                    <div style={{ flex: 1 }}>
                      <div className="assistant-label" style={{ fontFamily: "monospace", fontSize: "9px", color: "#282e3c", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "10px" }}>
                        Meridian · {activeMode.label}
                      </div>
                      <MessageContent text={msg.content} />
                      <div className="no-print" style={{ display: "flex", justifyContent: "flex-end", marginTop: "8px" }}>
                        <button onClick={() => copyMessage(msg.content, i)} style={{
                          background: "none", border: "none", cursor: "pointer",
                          fontFamily: "monospace", fontSize: "8px",
                          color: copiedIdx === i ? "#4ade80" : "#2a3040",
                          letterSpacing: "0.08em", padding: "2px 0", transition: "color 0.15s",
                        }}
                          onMouseOver={e => { if (copiedIdx !== i) e.currentTarget.style.color = "#8090a8"; }}
                          onMouseOut={e => { if (copiedIdx !== i) e.currentTarget.style.color = "#2a3040"; }}
                        >{copiedIdx === i ? "✓ copied" : "⎘ copy"}</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div style={{ display: "flex", gap: "14px", animation: "fadeUp 0.3s ease" }}>
                <div style={{ width: "26px", height: "26px", flexShrink: 0, border: "1px solid #e8c87a", display: "flex", alignItems: "center", justifyContent: "center", color: "#e8c87a", fontSize: "11px" }}>◈</div>
                <div>
                  <div style={{ fontFamily: "monospace", fontSize: "9px", color: "#282e3c", letterSpacing: "0.12em", marginBottom: "10px" }}>ANALYZING</div>
                  <TypingDots />
                </div>
              </div>
            )}

            {error && (
              <div style={{ padding: "12px 14px", background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.2)", color: "#f87171", fontSize: "12px", fontFamily: "monospace", marginBottom: "12px" }}>
                ⚠ {error}
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Global action bar — above input, below chat, right-aligned */}
      {!isEmpty && (
        <div className="no-print" style={{ borderTop: "1px solid rgba(255,255,255,0.04)", background: "rgba(8,10,14,0.98)", padding: "6px 24px" }}>
          <div style={{ maxWidth: "840px", margin: "0 auto", display: "flex", justifyContent: "flex-end", gap: "6px" }}>
            <button onClick={copyChat} style={{
              background: copiedIdx === -1 ? "rgba(74,222,128,0.08)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${copiedIdx === -1 ? "rgba(74,222,128,0.3)" : "rgba(255,255,255,0.1)"}`,
              cursor: "pointer", padding: "4px 10px",
              fontFamily: "monospace", fontSize: "9px",
              color: copiedIdx === -1 ? "#4ade80" : "#8090a8",
              letterSpacing: "0.08em", transition: "all 0.15s",
            }}
              onMouseOver={e => { if (copiedIdx !== -1) { e.currentTarget.style.borderColor = "rgba(232,200,122,0.4)"; e.currentTarget.style.color = "#e8c87a"; } }}
              onMouseOut={e => { if (copiedIdx !== -1) { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#8090a8"; } }}
            >{copiedIdx === -1 ? "✓ COPIED" : "⎘ COPY ALL"}</button>
            <button onClick={downloadPDF} style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              cursor: "pointer", padding: "4px 10px",
              fontFamily: "monospace", fontSize: "9px", color: "#8090a8",
              letterSpacing: "0.08em", transition: "all 0.15s",
            }}
              onMouseOver={e => { e.currentTarget.style.borderColor = "rgba(232,200,122,0.4)"; e.currentTarget.style.color = "#e8c87a"; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#8090a8"; }}
            >⬇ PDF</button>
            <button onClick={newChat} style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              cursor: "pointer", padding: "4px 10px",
              fontFamily: "monospace", fontSize: "9px", color: "#8090a8", letterSpacing: "0.08em",
              transition: "all 0.15s",
            }}
              onMouseOver={e => { e.currentTarget.style.borderColor = "rgba(248,113,113,0.4)"; e.currentTarget.style.color = "#f87171"; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#8090a8"; }}
            >✕ CLEAR</button>
          </div>
        </div>
      )}

      {/* Input bar */}
      <div className="input-wrap no-print" style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "14px 24px 18px", background: "rgba(8,10,14,0.98)" }}>
        <div style={{ maxWidth: "840px", margin: "0 auto" }}>
          <div style={{
            display: "flex", alignItems: "flex-end", gap: "10px",
            border: `1px solid ${loading ? "rgba(232,200,122,0.2)" : "rgba(255,255,255,0.09)"}`,
            background: "rgba(255,255,255,0.02)", padding: "10px 12px",
            transition: "border-color 0.2s",
          }}>
            <div style={{ color: activeMode.color, fontFamily: "monospace", fontSize: "13px", flexShrink: 0, paddingBottom: "1px" }}>{activeMode.icon}</div>
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              disabled={loading}
              onChange={e => {
                setInput(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = Math.min(e.target.scrollHeight, 130) + "px";
              }}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              placeholder="Enter a company, question, or research request…"
              style={{
                flex: 1, background: "transparent", border: "none",
                color: "#e0d8c0", fontSize: "13px", fontFamily: "inherit",
                lineHeight: 1.6, minHeight: "20px", maxHeight: "130px",
              }}
            />
            <button
              onClick={() => send()}
              disabled={loading || !input.trim()}
              style={{
                padding: "6px 14px", cursor: loading || !input.trim() ? "not-allowed" : "pointer",
                background: loading || !input.trim() ? "rgba(232,200,122,0.2)" : "#e8c87a",
                border: "none", color: "#0a0c10", fontFamily: "monospace",
                fontSize: "10px", fontWeight: 700, letterSpacing: "0.07em",
                flexShrink: 0, transition: "all 0.15s",
                opacity: loading || !input.trim() ? 0.5 : 1,
              }}
            >{loading ? "···" : "RUN"}</button>
          </div>
          <div className="chat-actions-hint" style={{ marginTop: "6px", padding: "0 2px", fontFamily: "monospace", fontSize: "9px", color: "#1e2430" }}>
            SHIFT+ENTER for newline · web search enabled
          </div>
        </div>
      </div>

      </div>{/* end main chat area */}
    </div>
  );
}
