"use client";

export default function GlobalFooter() {
  return (
    <footer
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center py-1"
      style={{ background: "rgba(0,0,0,0.85)", borderTop: "1px solid #deff9a22" }}
    >
      <span
        className="text-xs tracking-widest uppercase"
        style={{ color: "#deff9a", opacity: 0.5, letterSpacing: "0.2em" }}
      >
        CONFIDENTIAL: PROJECT PEGASUS — CHIEF ARCHITECT MODE
      </span>
    </footer>
  );
}
