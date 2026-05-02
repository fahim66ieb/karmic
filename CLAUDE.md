# Meridian — Deal Jacket Feature

## Component Structure

```
src/
├── app/
│   └── deal-jacket/
│       └── page.tsx              # Page shell: sticky header, progress card, Trust Signals,
│                                 #   step content, FloatingDealSummary
├── components/
│   └── deal-jacket/
│       ├── DealProgress.tsx      # 5-step breadcrumb progress bar (Tailwind, mobile-responsive)
│       └── steps/
│           ├── VehicleSelection.tsx   # Step 1 — vehicle picker grid
│           ├── TradeInAppraiser.tsx   # Step 2 — AI trade-in appraisal form + result
│           ├── FinanceCalculator.tsx  # Step 3 — cash / finance / lease configurator
│           ├── FIProducts.tsx         # Step 4 — F&I product cards + package summary
│           └── DealReview.tsx         # Step 5 — full deal review + appointment scheduler
├── store/
│   └── dealJacketStore.ts        # Zustand v5 + persist middleware → localStorage
└── types/
    └── deal-jacket.ts            # All TypeScript interfaces and enums
```

## Zustand Store Shape

Persisted under `localStorage["meridian-deal-jacket"]`.

```ts
interface DealJacket {
  dealId:      string;        // "DJ-<timestamp>"
  status:      DealStatus;    // current step (see step flow below)
  isStateful:  boolean;       // true once a vehicle is selected

  customer:    DriveId | null;
  vehicle:     VehicleSelection | null;
  tradeIn:     TradeIn | null;
  finance:     FinanceTerms | null;
  fiProducts:  FIProduct[];   // always 5 entries, toggled by selected flag

  createdAt:   string;        // ISO timestamp
  lastUpdated: string;        // ISO timestamp, bumped on every action
  completedAt: string | null;
}
```

Actions: `setCustomer`, `setVehicle`, `setTradeIn`, `setFinance`, `toggleFIProduct`,
`setStatus`, `markStateful`, `completeDeal`, `resetDeal`.

## Step Flow

```
discovery → trade_in → finance → fi_products → review → complete
```

Each step component calls `setStatus("<next-step>")` when the user proceeds.
`setStatus` is also used by DealReview's EDIT buttons to jump back to any step.

## Design Tokens (inline-style components)

```ts
const GOLD       = "#e8c87a";   // primary accent, CTAs
const BG_DEEP    = "#080b0f";   // deepest background
const BG_CARD    = "#0e1117";   // card background
const BORDER_DIM = "rgba(255,255,255,0.07)";
const TEXT_MID   = "#8096AD";   // secondary body text
const TEXT_DIM   = "#4E6070";   // tertiary / hint text
```

Step components use inline styles only (no Tailwind). `DealProgress.tsx` uses Tailwind
for responsive class-toggling.

## Adding a New F&I Product

1. **`src/types/deal-jacket.ts`** — add the new ID to `FIProductId`:
   ```ts
   export type FIProductId = "extended_warranty" | "gap" | ... | "your_new_id";
   ```

2. **`src/store/dealJacketStore.ts`** — add an entry to `DEFAULT_FI_PRODUCTS`:
   ```ts
   {
     id: "your_new_id",
     name: "Display Name",
     description: "One-line description.",
     price: 399,
     termMonths: 0,
     selected: false,
   }
   ```

3. **`src/components/deal-jacket/steps/FIProducts.tsx`** — add to `PRODUCTS_META`:
   ```ts
   {
     id: "your_new_id",
     marketingName: "Marketing Name",
     category: "CATEGORY LABEL",
     displayPrice: 399,
     badge: null,           // or "MOST POPULAR" / "RECOMMENDED"
     accentColor: "#color",
     description: "Marketing copy.",
   }
   ```
   Also add a case to `ProductIcon` for the new Lucide icon.

4. **`src/components/deal-jacket/steps/DealReview.tsx`** — add to `FI_MARKETING`:
   ```ts
   your_new_id: { name: "Marketing Name", price: 399, color: "#color" },
   ```
   Also add a case to `FIIcon`.
