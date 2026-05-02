// ─── Enums ────────────────────────────────────────────────────────────────────

export type DealStatus =
  | "discovery"
  | "trade_in"
  | "finance"
  | "fi_products"
  | "review"
  | "complete";

export type PurchaseType = "cash" | "finance" | "lease";

export type TradeCondition = "excellent" | "good" | "fair" | "poor";

export type FIProductId =
  | "extended_warranty"
  | "gap"
  | "paint_protection"
  | "tire_wheel"
  | "key_replacement";

// ─── Sub-shapes ───────────────────────────────────────────────────────────────

export interface DriveId {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface VehicleSelection {
  vin: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  exteriorColor: string;
  msrp: number;
  sellingPrice: number;
  stockNumber: string;
  imageUrl?: string;
}

export interface TradeIn {
  year: number;
  make: string;
  model: string;
  trim: string;
  mileage: number;
  condition: TradeCondition;
  aiEstimatedValue: number;
  bindableOffer: number;
  isBindable: boolean;
  appraisalElapsedMs?: number;
  vin?: string;
}

export interface FinanceTerms {
  purchaseType: PurchaseType;
  downPayment: number;
  tradeAllowance: number;
  monthlyPaymentEstimate: number;
  termMonths: number;
  apr: number;
  residualValue?: number;
  moneyFactor?: number;
}

export interface FIProduct {
  id: FIProductId;
  name: string;
  description: string;
  price: number;
  termMonths: number;
  selected: boolean;
}

// ─── Root deal shape ──────────────────────────────────────────────────────────

export interface DealJacket {
  dealId: string;
  status: DealStatus;
  isStateful: boolean;

  customer: DriveId | null;
  vehicle: VehicleSelection | null;
  tradeIn: TradeIn | null;
  finance: FinanceTerms | null;
  fiProducts: FIProduct[];

  createdAt: string;
  lastUpdated: string;
  completedAt: string | null;
}

// ─── Store action shapes ───────────────────────────────────────────────────────

export type DealJacketActions = {
  setCustomer: (customer: DriveId) => void;
  setVehicle: (vehicle: VehicleSelection) => void;
  setTradeIn: (tradeIn: TradeIn) => void;
  setFinance: (finance: FinanceTerms) => void;
  toggleFIProduct: (id: FIProductId) => void;
  setStatus: (status: DealStatus) => void;
  markStateful: () => void;
  completeDeal: () => void;
  resetDeal: () => void;
};
