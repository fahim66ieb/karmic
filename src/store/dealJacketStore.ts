import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  DealJacket,
  DealJacketActions,
  DriveId,
  VehicleSelection,
  TradeIn,
  FinanceTerms,
  FIProductId,
  DealStatus,
} from "@/types/deal-jacket";

// ─── Default F&I product catalogue ───────────────────────────────────────────

const DEFAULT_FI_PRODUCTS: DealJacket["fiProducts"] = [
  {
    id: "extended_warranty",
    name: "Extended Vehicle Service Contract",
    description: "Covers mechanical breakdown beyond the factory warranty. Parts and labor included.",
    price: 2195,
    termMonths: 60,
    selected: false,
  },
  {
    id: "gap",
    name: "GAP Protection",
    description: "Covers the difference between your loan balance and insurance payout if the vehicle is totaled.",
    price: 695,
    termMonths: 0,
    selected: false,
  },
  {
    id: "paint_protection",
    name: "Paint & Interior Protection",
    description: "Ceramic-grade paint sealant and interior fabric guard. Backed by lifetime guarantee.",
    price: 895,
    termMonths: 0,
    selected: false,
  },
  {
    id: "tire_wheel",
    name: "Tire & Wheel Protection",
    description: "Covers repair or replacement of tires and wheels damaged by road hazards.",
    price: 595,
    termMonths: 60,
    selected: false,
  },
  {
    id: "key_replacement",
    name: "Key Replacement",
    description: "Unlimited key/fob replacements for the life of ownership. No deductible.",
    price: 295,
    termMonths: 0,
    selected: false,
  },
];

// ─── Initial state ────────────────────────────────────────────────────────────

function newDealJacket(): DealJacket {
  return {
    dealId: "",
    status: "discovery",
    isStateful: false,
    customer: null,
    vehicle: null,
    tradeIn: null,
    finance: null,
    fiProducts: DEFAULT_FI_PRODUCTS,
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toISOString(),
    completedAt: null,
  };
}

function touch(state: DealJacket): Pick<DealJacket, "lastUpdated"> {
  return { lastUpdated: new Date().toISOString() };
}

// ─── Store ────────────────────────────────────────────────────────────────────

type DealJacketStore = DealJacket & DealJacketActions;

export const useDealJacketStore = create<DealJacketStore>()(
  persist(
    (set) => ({
      ...newDealJacket(),

      setCustomer: (customer: DriveId) =>
        set((s) => ({ ...s, customer, ...touch(s) })),

      setVehicle: (vehicle: VehicleSelection) =>
        set((s) => ({
          ...s,
          vehicle,
          isStateful: true,
          dealId: s.dealId || `DJ-${Date.now()}`,
          ...touch(s),
        })),

      setTradeIn: (tradeIn: TradeIn) =>
        set((s) => ({ ...s, tradeIn, ...touch(s) })),

      setFinance: (finance: FinanceTerms) =>
        set((s) => ({ ...s, finance, ...touch(s) })),

      toggleFIProduct: (id: FIProductId) =>
        set((s) => ({
          ...s,
          fiProducts: s.fiProducts.map((p) =>
            p.id === id ? { ...p, selected: !p.selected } : p
          ),
          ...touch(s),
        })),

      setStatus: (status: DealStatus) =>
        set((s) => ({ ...s, status, ...touch(s) })),

      markStateful: () =>
        set((s) => ({ ...s, isStateful: true, ...touch(s) })),

      completeDeal: () =>
        set((s) => ({
          ...s,
          status: "complete",
          completedAt: new Date().toISOString(),
          ...touch(s),
        })),

      resetDeal: () => set(() => newDealJacket()),
    }),
    {
      name: "meridian-deal-jacket",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);
