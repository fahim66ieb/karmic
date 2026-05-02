"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#000",
          fontFamily: "'Courier New', monospace",
          gap: 16,
          margin: 0,
        }}
      >
        <div style={{ fontSize: 11, color: "#ff7777", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          Critical Error
        </div>
        <div style={{ fontSize: 12, color: "#ffffff44", letterSpacing: "0.08em" }}>
          {error?.message || "Application failed to load"}
        </div>
        <button
          onClick={reset}
          style={{
            marginTop: 8,
            padding: "6px 16px",
            background: "#deff9a12",
            border: "1px solid #deff9a55",
            color: "#deff9a",
            fontSize: 10,
            fontFamily: "'Courier New', monospace",
            letterSpacing: "0.12em",
            cursor: "pointer",
            borderRadius: 4,
            textTransform: "uppercase",
          }}
        >
          Reload
        </button>
      </body>
    </html>
  );
}
