"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, GitBranch, Camera, Layers, Briefcase, ChevronLeft, ChevronRight } from "lucide-react";

const NAV = [
  { href: "/dashboard",          icon: LayoutDashboard, label: "Command Center" },
  { href: "/pdlc",               icon: GitBranch,       label: "PDLC Pipeline"  },
  { href: "/use-cases",          icon: Layers,          label: "20 AI Pillars"  },
  { href: "/use-cases/appraiser",icon: Camera,          label: "CV Appraiser"   },
  { href: "/deal-jacket",        icon: Briefcase,       label: "Deal Jacket"    },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  function triggerHaptic(el) {
    el.classList.add("haptic");
    setTimeout(() => el.classList.remove("haptic"), 120);
  }

  return (
    <motion.aside
      animate={{ width: collapsed ? 60 : 220 }}
      transition={{ duration: 0.22, ease: "easeInOut" }}
      className="relative flex flex-col shrink-0 overflow-hidden"
      style={{
        background: "#050505",
        borderRight: "1px solid #deff9a18",
        height: "100vh",
        zIndex: 20,
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-4 py-5"
        style={{ borderBottom: "1px solid #deff9a14" }}
      >
        <div
          className="flex items-center justify-center w-8 h-8 shrink-0 rounded"
          style={{ border: "1.5px solid #deff9a", color: "#deff9a", fontSize: 16 }}
        >
          ◈
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
              className="text-xs font-bold tracking-widest uppercase whitespace-nowrap"
              style={{ color: "#deff9a", letterSpacing: "0.22em" }}
            >
              PEGASUS
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {NAV.map(({ href, icon: Icon, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={(e) => triggerHaptic(e.currentTarget)}
              className="flex items-center gap-3 rounded px-2 py-2.5 transition-all duration-150"
              style={{
                background: active ? "#deff9a14" : "transparent",
                border: `1px solid ${active ? "#deff9a44" : "transparent"}`,
                color: active ? "#deff9a" : "#ffffff55",
                textDecoration: "none",
              }}
            >
              <Icon size={16} className="shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -6 }}
                    transition={{ duration: 0.15 }}
                    className="text-xs font-semibold tracking-wide whitespace-nowrap uppercase"
                    style={{ letterSpacing: "0.1em" }}
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="flex items-center justify-center py-3 w-full transition-colors duration-150"
        style={{
          borderTop: "1px solid #deff9a14",
          color: "#deff9a55",
          background: "transparent",
          cursor: "pointer",
        }}
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </motion.aside>
  );
}
