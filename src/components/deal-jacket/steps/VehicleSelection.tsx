"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, X, Fuel, Gauge, Users } from "lucide-react";
import { useDealJacketStore } from "@/store/dealJacketStore";
import type { VehicleSelection as VehicleSelectionShape } from "@/types/deal-jacket";

// ─── Design tokens ────────────────────────────────────────────────────────────

const GOLD = "#e8c87a";
const BG_CARD = "#0e1117";
const BG_PAGE = "#0a0c10";
const BORDER_DIM = "rgba(255,255,255,0.07)";
const BORDER_ACTIVE = `${GOLD}88`;

// ─── Inventory data ───────────────────────────────────────────────────────────

interface ColorOption {
  name: string;
  hex: string;
}

interface InventoryVehicle {
  vin: string;
  stockNumber: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  msrp: number;
  sellingPrice: number;
  mpgCity: number;
  mpgHwy: number;
  seating: number;
  engine: string;
  colors: ColorOption[];
  highlights: string[];
  badge: string;
}

const INVENTORY: InventoryVehicle[] = [
  {
    vin: "1HGCV2F34PA012345",
    stockNumber: "AN-29841",
    year: 2025,
    make: "Honda",
    model: "Accord",
    trim: "Sport-L 2.0T",
    msrp: 37_550,
    sellingPrice: 35_990,
    mpgCity: 29,
    mpgHwy: 37,
    seating: 5,
    engine: "2.0L Turbo 4-cyl · 192 hp",
    badge: "BEST SELLER",
    highlights: ["Honda Sensing Suite", "10.2\" Touchscreen", "Wireless CarPlay", "Heated Front Seats"],
    colors: [
      { name: "Platinum White Pearl", hex: "#F4F3EE" },
      { name: "Sonic Gray Pearl",     hex: "#6B6F74" },
      { name: "Meteorite Gray",       hex: "#3D3D3D" },
      { name: "Aegean Blue Metallic", hex: "#3B5F8A" },
      { name: "Radiant Red Metallic", hex: "#9B1C1C" },
    ],
  },
  {
    vin: "1FTFW1E55PFA88221",
    stockNumber: "AN-30012",
    year: 2025,
    make: "Ford",
    model: "F-150",
    trim: "XLT 4x4 SuperCrew",
    msrp: 52_800,
    sellingPrice: 49_995,
    mpgCity: 20,
    mpgHwy: 26,
    seating: 6,
    engine: "3.5L EcoBoost V6 · 400 hp",
    badge: "HIGH DEMAND",
    highlights: ["Pro Power Onboard", "SYNC 4 · 12\" Screen", "FordPass Connect 4G", "Trailer Tow Package"],
    colors: [
      { name: "Oxford White",         hex: "#F0EDE6" },
      { name: "Antimatter Blue",      hex: "#1C3A5A" },
      { name: "Rapid Red Metallic",   hex: "#8B2020" },
      { name: "Agate Black Metallic", hex: "#1A1A1A" },
      { name: "Atlas Blue Metallic",  hex: "#2E4A6B" },
    ],
  },
  {
    vin: "5YJ3E1EB4PF112233",
    stockNumber: "AN-30187",
    year: 2025,
    make: "Tesla",
    model: "Model 3",
    trim: "Long Range AWD",
    msrp: 45_990,
    sellingPrice: 44_490,
    mpgCity: 0,
    mpgHwy: 0,
    seating: 5,
    engine: "Dual Motor AWD · 358 hp · 358 mi range",
    badge: "EV · INSTANT SAVINGS",
    highlights: ["358-Mile EPA Range", "Autopilot Included", "15.4\" Cinematic Display", "$7,500 Fed. Tax Credit"],
    colors: [
      { name: "Pearl White Multi-Coat", hex: "#F5F4F0" },
      { name: "Stealth Grey",           hex: "#4A4A4A" },
      { name: "Deep Blue Metallic",     hex: "#1B3A6B" },
      { name: "Ultra Red",              hex: "#8B1A1A" },
      { name: "Quicksilver",            hex: "#9A9A9A" },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function savings(v: InventoryVehicle) {
  return v.msrp - v.sellingPrice;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ContinueBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22 }}
      style={{
        background: `${GOLD}12`,
        border: `1px solid ${GOLD}44`,
        borderRadius: 6,
        padding: "12px 16px",
        marginBottom: 28,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ color: GOLD, fontSize: 14 }}>◈</span>
        <span style={{ fontSize: 12, color: "#f0ead6", letterSpacing: "0.03em" }}>
          <strong style={{ color: GOLD }}>Welcome back</strong> — your deal is saved.
          Pick up where you left off.
        </span>
      </div>
      <button
        onClick={onDismiss}
        aria-label="Dismiss"
        style={{
          background: "transparent",
          border: "none",
          color: `${GOLD}88`,
          cursor: "pointer",
          padding: 4,
          display: "flex",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        <X size={14} />
      </button>
    </motion.div>
  );
}

interface VehicleCardProps {
  vehicle: InventoryVehicle;
  isSelected: boolean;
  selectedColor: ColorOption;
  onSelect: () => void;
  onColorChange: (c: ColorOption) => void;
}

function VehicleCard({ vehicle, isSelected, selectedColor, onSelect, onColorChange }: VehicleCardProps) {
  const saved = savings(vehicle);
  const isEV = vehicle.make === "Tesla";

  return (
    <motion.div
      layout
      animate={{
        borderColor: isSelected ? BORDER_ACTIVE : BORDER_DIM,
        boxShadow: isSelected ? `0 0 0 1px ${GOLD}44, 0 8px 32px ${GOLD}0a` : "none",
      }}
      transition={{ duration: 0.2 }}
      style={{
        background: BG_CARD,
        border: `1px solid ${BORDER_DIM}`,
        borderRadius: 8,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Courier New', Courier, monospace",
      }}
    >
      {/* Image placeholder */}
      <div
        style={{
          position: "relative",
          height: 160,
          background: `linear-gradient(135deg, #0e1520 0%, #141c28 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {/* Color wash overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse at 50% 70%, ${selectedColor.hex}18 0%, transparent 70%)`,
            transition: "background 0.3s",
          }}
        />

        {/* Vehicle silhouette placeholder */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 120,
              height: 48,
              borderRadius: "50% 50% 10px 10px / 30% 30% 10px 10px",
              background: selectedColor.hex,
              opacity: 0.85,
              boxShadow: `0 4px 24px ${selectedColor.hex}44`,
              transition: "all 0.3s",
              position: "relative",
            }}
          >
            {/* Windshield */}
            <div
              style={{
                position: "absolute",
                top: 6,
                left: "20%",
                right: "20%",
                height: 18,
                borderRadius: "4px 4px 0 0",
                background: "rgba(150,200,255,0.15)",
                border: "1px solid rgba(150,200,255,0.1)",
              }}
            />
            {/* Wheels */}
            {[18, 82].map((left) => (
              <div
                key={left}
                style={{
                  position: "absolute",
                  bottom: -8,
                  left: `${left}%`,
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: "#1a1a1a",
                  border: "2px solid #333",
                  transform: "translateX(-50%)",
                }}
              />
            ))}
          </div>
          <span style={{ fontSize: 9, color: `${GOLD}55`, letterSpacing: "0.15em" }}>
            {vehicle.stockNumber}
          </span>
        </div>

        {/* Badge */}
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            background: isSelected ? GOLD : "#ffffff12",
            color: isSelected ? "#0a0c10" : `${GOLD}cc`,
            fontSize: 8,
            fontWeight: 700,
            letterSpacing: "0.12em",
            padding: "3px 7px",
            borderRadius: 3,
            fontFamily: "inherit",
            transition: "all 0.2s",
          }}
        >
          {vehicle.badge}
        </div>

        {/* Selected check */}
        <AnimatePresence>
          {isSelected && (
            <motion.div
              key="check"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: GOLD,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Check size={13} color="#0a0c10" strokeWidth={3} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Body */}
      <div style={{ padding: "16px 18px 18px", flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Name */}
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#f0ead6", letterSpacing: "0.05em", lineHeight: 1.2 }}>
            {vehicle.year} {vehicle.make} {vehicle.model}
          </div>
          <div style={{ fontSize: 10, color: `${GOLD}99`, letterSpacing: "0.12em", marginTop: 2 }}>
            {vehicle.trim}
          </div>
        </div>

        {/* Specs row */}
        <div style={{ display: "flex", gap: 12 }}>
          {isEV ? (
            <SpecPill icon={<Gauge size={10} />} label="358 mi" />
          ) : (
            <SpecPill icon={<Fuel size={10} />} label={`${vehicle.mpgCity}/${vehicle.mpgHwy} mpg`} />
          )}
          <SpecPill icon={<Users size={10} />} label={`${vehicle.seating} seats`} />
        </div>

        {/* Engine */}
        <div style={{ fontSize: 10, color: "#ffffff44", letterSpacing: "0.04em", lineHeight: 1.5 }}>
          {vehicle.engine}
        </div>

        {/* Highlights */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {vehicle.highlights.map((h) => (
            <span
              key={h}
              style={{
                fontSize: 9,
                padding: "3px 7px",
                borderRadius: 3,
                background: "rgba(255,255,255,0.05)",
                color: "#ffffff55",
                letterSpacing: "0.06em",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {h}
            </span>
          ))}
        </div>

        {/* Color selector */}
        <div>
          <div style={{ fontSize: 9, color: "#ffffff33", letterSpacing: "0.15em", marginBottom: 7 }}>
            EXTERIOR COLOR — {selectedColor.name.toUpperCase()}
          </div>
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
            {vehicle.colors.map((c) => (
              <button
                key={c.name}
                onClick={(e) => { e.stopPropagation(); onColorChange(c); }}
                title={c.name}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: c.hex,
                  border: `2px solid ${selectedColor.name === c.name ? GOLD : "transparent"}`,
                  outline: `1px solid ${selectedColor.name === c.name ? `${GOLD}66` : "rgba(255,255,255,0.12)"}`,
                  outlineOffset: 1,
                  cursor: "pointer",
                  transition: "all 0.15s",
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            paddingTop: 10,
            borderTop: "1px solid rgba(255,255,255,0.06)",
            marginTop: "auto",
          }}
        >
          <div>
            <div style={{ fontSize: 9, color: "#ffffff33", letterSpacing: "0.12em", marginBottom: 2 }}>
              SELLING PRICE
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#f0ead6", letterSpacing: "-0.02em" }}>
              {fmt(vehicle.sellingPrice)}
            </div>
            <div style={{ fontSize: 9, color: "#ffffff33", marginTop: 2 }}>
              MSRP {fmt(vehicle.msrp)}
              {saved > 0 && (
                <span style={{ color: "#6ee7b7", marginLeft: 6 }}>
                  Save {fmt(saved)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Select button */}
        <button
          onClick={onSelect}
          style={{
            width: "100%",
            padding: "10px 0",
            borderRadius: 5,
            border: `1px solid ${isSelected ? GOLD : "rgba(255,255,255,0.12)"}`,
            background: isSelected ? `${GOLD}18` : "transparent",
            color: isSelected ? GOLD : "#ffffff66",
            fontSize: 10,
            fontWeight: 700,
            fontFamily: "inherit",
            letterSpacing: "0.12em",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            transition: "all 0.18s",
          }}
        >
          {isSelected ? (
            <>
              <Check size={11} />
              VEHICLE SELECTED
            </>
          ) : (
            "SELECT THIS VEHICLE"
          )}
        </button>
      </div>
    </motion.div>
  );
}

function SpecPill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "3px 8px",
        borderRadius: 4,
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.06)",
        color: "#ffffff55",
        fontSize: 10,
        letterSpacing: "0.04em",
      }}
    >
      {icon}
      {label}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function VehicleSelection() {
  const { vehicle, isStateful, setVehicle, setStatus, markStateful } = useDealJacketStore();

  const [showBanner, setShowBanner] = useState(isStateful);
  const [selectedVin, setSelectedVin] = useState<string | null>(vehicle?.vin ?? null);

  // Per-vehicle color state — starts on first color of each vehicle
  const [colorMap, setColorMap] = useState<Record<string, ColorOption>>(() =>
    Object.fromEntries(INVENTORY.map((v) => [v.vin, v.colors[0]!]))
  );

  function handleColorChange(vin: string, color: ColorOption) {
    setColorMap((prev) => ({ ...prev, [vin]: color }));
    // If this vehicle is already selected, update the store too
    if (selectedVin === vin) {
      const inv = INVENTORY.find((v) => v.vin === vin);
      if (inv) {
        setVehicle(buildVehicleShape(inv, color));
      }
    }
  }

  function handleSelect(inv: InventoryVehicle) {
    const color = colorMap[inv.vin] ?? inv.colors[0]!;
    setSelectedVin(inv.vin);
    setVehicle(buildVehicleShape(inv, color));
  }

  function buildVehicleShape(inv: InventoryVehicle, color: ColorOption): VehicleSelectionShape {
    return {
      vin: inv.vin,
      year: inv.year,
      make: inv.make,
      model: inv.model,
      trim: inv.trim,
      exteriorColor: color.name,
      msrp: inv.msrp,
      sellingPrice: inv.sellingPrice,
      stockNumber: inv.stockNumber,
    };
  }

  function handleBuildDeal() {
    markStateful();
    setStatus("trade_in");
  }

  return (
    <div style={{ fontFamily: "'Courier New', Courier, monospace" }}>
      {/* Continue deal banner */}
      <AnimatePresence>
        {showBanner && (
          <ContinueBanner onDismiss={() => setShowBanner(false)} />
        )}
      </AnimatePresence>

      {/* Section header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 9, color: `${GOLD}77`, letterSpacing: "0.22em", marginBottom: 5 }}>
          STEP 1 OF 5
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#f0ead6", letterSpacing: "0.06em" }}>
          SELECT YOUR VEHICLE
        </div>
        <div style={{ fontSize: 11, color: "#ffffff44", marginTop: 5, letterSpacing: "0.04em" }}>
          Choose from available inventory. Your selection is saved automatically.
        </div>
      </div>

      {/* Vehicle grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 18,
          marginBottom: 28,
        }}
      >
        {INVENTORY.map((inv) => (
          <VehicleCard
            key={inv.vin}
            vehicle={inv}
            isSelected={selectedVin === inv.vin}
            selectedColor={colorMap[inv.vin] ?? inv.colors[0]!}
            onSelect={() => handleSelect(inv)}
            onColorChange={(c) => handleColorChange(inv.vin, c)}
          />
        ))}
      </div>

      {/* Build Your Deal CTA */}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <motion.button
          onClick={handleBuildDeal}
          disabled={!selectedVin}
          whileHover={selectedVin ? { scale: 1.02 } : {}}
          whileTap={selectedVin ? { scale: 0.98 } : {}}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 28px",
            borderRadius: 6,
            border: `1px solid ${selectedVin ? GOLD : "rgba(255,255,255,0.1)"}`,
            background: selectedVin ? GOLD : "transparent",
            color: selectedVin ? "#0a0c10" : "#ffffff22",
            fontSize: 11,
            fontWeight: 700,
            fontFamily: "inherit",
            letterSpacing: "0.14em",
            cursor: selectedVin ? "pointer" : "not-allowed",
            transition: "all 0.2s",
          }}
        >
          BUILD YOUR DEAL
          <ChevronRight size={14} strokeWidth={2.5} />
        </motion.button>
      </div>

      {!selectedVin && (
        <div
          style={{
            textAlign: "right",
            marginTop: 8,
            fontSize: 10,
            color: "#ffffff22",
            letterSpacing: "0.06em",
          }}
        >
          Select a vehicle above to continue
        </div>
      )}
    </div>
  );
}
