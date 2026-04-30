"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const CORRECT_PASSWORD = "PEGASUS_BOARD_2026";

const BOOT_LINES = [
  "MERIDIAN SECURE SHELL v4.1.0",
  "Initializing quantum-encrypted channel...",
  "Authenticating board-level credentials...",
  "Connecting to Project Pegasus grid...",
  "Neural inference nodes: ONLINE",
  "Market intelligence feeds: LIVE",
  "Awaiting authorization key.",
  "",
];

export default function PegasusGateway() {
  const router = useRouter();
  const [bootLines, setBootLines] = useState([]);
  const [bootDone, setBootDone] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [flash, setFlash] = useState(false);
  const [authenticating, setAuthenticating] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < BOOT_LINES.length) {
        setBootLines((prev) => [...prev, BOOT_LINES[i]]);
        i++;
      } else {
        clearInterval(interval);
        setBootDone(true);
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    }, 210);
    return () => clearInterval(interval);
  }, []);

  function triggerHaptic() {
    setFlash(true);
    setTimeout(() => setFlash(false), 120);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      triggerHaptic();
      if (input === CORRECT_PASSWORD) {
        setAuthenticating(true);
        setError("");
        sessionStorage.setItem("pegasus_auth", "Board Member");
        setTimeout(() => router.push("/dashboard"), 900);
      } else {
        setError("ACCESS DENIED — Invalid authorization key.");
        setInput("");
        triggerHaptic();
      }
    }
  }

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#000" }}
    >
      {/* Scan line */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div
          className="absolute left-0 right-0 h-px opacity-10 scan-line"
          style={{ background: "#deff9a" }}
        />
      </div>

      {/* Haptic flash overlay */}
      <AnimatePresence>
        {flash && (
          <motion.div
            key="flash"
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="pointer-events-none fixed inset-0 z-50"
            style={{ background: "#deff9a" }}
          />
        )}
      </AnimatePresence>

      {/* Terminal card */}
      <div
        className="w-full max-w-2xl px-4"
        style={{ fontFamily: "'Courier New', monospace" }}
      >
        {/* Logo */}
        <div className="mb-8 text-center">
          <div
            className="inline-block text-3xl font-bold tracking-widest uppercase"
            style={{ color: "#deff9a", letterSpacing: "0.35em" }}
          >
            ◈ PEGASUS
          </div>
          <div
            className="mt-1 text-xs tracking-widest uppercase"
            style={{ color: "#ffffff44", letterSpacing: "0.3em" }}
          >
            AUTOMOTIVE INTELLIGENCE PLATFORM
          </div>
        </div>

        {/* Terminal window */}
        <div
          className="rounded-lg border p-6"
          style={{
            background: "#0a0a0a",
            borderColor: "#deff9a22",
            boxShadow: "0 0 40px #deff9a11",
          }}
        >
          {/* Title bar */}
          <div
            className="flex items-center gap-2 mb-4 pb-3"
            style={{ borderBottom: "1px solid #deff9a22" }}
          >
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#ff5f57" }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#febc2e" }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28c840" }} />
            <span
              className="ml-2 text-xs uppercase tracking-widest"
              style={{ color: "#ffffff33" }}
            >
              secure-shell — pegasus@meridian
            </span>
          </div>

          {/* Boot lines */}
          <div className="space-y-1 mb-4 min-h-[180px]">
            {bootLines.map((line, idx) => (
              <div
                key={idx}
                className="text-sm leading-relaxed"
                style={{ color: line === "" ? "transparent" : "#deff9a99" }}
              >
                {line === "" ? "·" : `> ${line}`}
              </div>
            ))}
          </div>

          {/* Auth prompt */}
          <AnimatePresence>
            {bootDone && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div
                  className="text-sm mb-2"
                  style={{ color: "#deff9a" }}
                >
                  AUTHORIZATION KEY:
                </div>
                <div
                  className="flex items-center gap-2 rounded px-3 py-2"
                  style={{ background: "#111", border: "1px solid #deff9a44" }}
                >
                  <span style={{ color: "#deff9a" }}>$</span>
                  <input
                    ref={inputRef}
                    type="password"
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value);
                      setError("");
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="Enter access code..."
                    className="flex-1 bg-transparent outline-none text-sm tracking-widest"
                    style={{
                      color: "#deff9a",
                      caretColor: "#deff9a",
                      fontFamily: "'Courier New', monospace",
                    }}
                    autoComplete="off"
                    spellCheck={false}
                  />
                  <span
                    className="cursor-blink"
                    style={{ color: "#deff9a", opacity: 0.8 }}
                  >
                    █
                  </span>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mt-2 text-xs"
                    style={{ color: "#ff4444" }}
                  >
                    ✗ {error}
                  </motion.div>
                )}

                {authenticating && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-3 text-sm"
                    style={{ color: "#deff9a" }}
                  >
                    ◈ Authentication confirmed. Launching command center...
                  </motion.div>
                )}

                <div
                  className="mt-4 text-xs"
                  style={{ color: "#ffffff22" }}
                >
                  Press ENTER to authenticate. Unauthorized access is monitored and prosecuted.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom badge */}
        <div
          className="mt-6 text-center text-xs tracking-widest uppercase"
          style={{ color: "#ffffff1a", letterSpacing: "0.25em" }}
        >
          PROJECT PEGASUS · BOARD PRESENTATION · APRIL 2026
        </div>
      </div>
    </div>
  );
}
