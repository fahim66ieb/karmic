export const PILLARS_DATA = [
  {
    id: "01", slug: "appraiser", category: "TRANSACTIONAL", phase: "LIVE",
    label: "CV Appraiser",
    tagline: "Bindable trade-in offers via 360° smartphone video in under 5 minutes.",
    overview: "Pillar 01 eliminates the single biggest friction point in the vehicle acquisition funnel: the trade-in. By deploying computer vision across a 360° smartphone scan, EagleDealer delivers a binding cash offer in under 5 minutes — matching Carvana's benchmark. Drive ID pre-populates equity position, ownership history, and service records so the appraisal is contextualized before the customer even starts the scan.",
    highlights: [
      { stat: "<5 min", label: "Appraisal Time", desc: "Full 360° CV scan + AI valuation. Carvana parity target." },
      { stat: "91%+", label: "Confidence Score", desc: "AI confidence interval on bindable offer value." },
      { stat: "Pillar 01", label: "Transactional AI", desc: "First of 4 pillars enabling ≤45-min total checkout." },
    ],
    problem: "Manual trade-in appraisals take 45–90 minutes, require a physical appraiser, and produce non-binding estimates that erode customer trust. Carvana offers a binding online appraisal in under 2 minutes. Every minute EagleDealer takes above that is a conversion risk and an NPS destroyer.",
    steps: [
      { title: "Drive ID Pre-load", desc: "Customer authenticates via Drive ID. Equity position, prior purchase history, service records, and finance terms are pulled from the unified data estate — zero manual entry.", tech: ["Drive ID", "CDP", "Unified Data Foundation"] },
      { title: "360° CV Scan Initiated", desc: "Customer uses smartphone to capture 12 angles: front, sides, rear, undercarriage, roof, and both interior positions. AI guides capture sequence in real time.", tech: ["Computer Vision", "Photogrammetry", "Edge AI"] },
      { title: "Defect Detection & Grading", desc: "Neural network maps panel damage, paint condition, wheel condition, glass integrity. Condition grade (1.0–5.0) assigned with defect overlay. Recon estimate auto-generated from local labor rates.", tech: ["CV Defect Model", "Recon Pricing Engine"] },
      { title: "Market Comp Pull", desc: "AI pulls 30-day Manheim comparable sales for matching trim/mileage/condition in the local region. Wholesale band calculated with confidence interval.", tech: ["Manheim API", "Predictive Pricing", "Drive ID equity"] },
      { title: "Bindable Offer Delivered", desc: "Cash offer presented with equity delta, recon deduction, and wholesale band. Customer accepts in app — offer is binding for 7 days. Deal Jacket automatically created (Pillar 03).", tech: ["Deal Jacket", "Drive ID", "Digital Checkout"] },
    ],
    kpis: [
      { value: "<5 min", label: "Appraisal Elapsed", note: "From scan initiation to bindable offer" },
      { value: "≤45 min", label: "Total Transaction", note: "Pillar 01 feeds Pillars 02–04 for full checkout" },
      { value: "15–20%", label: "F&I Lift", note: "Drive ID contextualization lifts F&I attach" },
      { value: "91%+", label: "AI Confidence", note: "Offer confidence interval target" },
      { value: "$100M", label: "Lead Tax Savings", note: "Unified Drive ID eliminates re-purchase spend" },
      { value: "7 days", label: "Offer Validity", note: "Binding offer window post-scan" },
    ],
    implementation: {
      phases: [
        { name: "Phase 0 · Foundation", timeline: "Months 1–3", items: ["Drive ID unified at 5 Alpha Lighthouse stores", "CV model trained on EagleDealer fleet imagery", "Recon pricing engine integrated with local labor rates", "Manheim API connection established"] },
        { name: "Phase 1 · Alpha Lighthouse", timeline: "Months 4–12", items: ["Live at 5 stores", "Shadow testing vs. manual appraiser", "NPS tracking: target 85+", "Deal time vs. ≤45-min target measured"] },
        { name: "Phase 2 · Regional Wave", timeline: "Months 13–24", items: ["50 locations live", "Drive ID equity pre-load at all active stores", "Pillar 03 Deal Jacket integration complete"] },
        { name: "Phase 3 · National Scale", timeline: "Months 25–36", items: ["300 locations", "Full Manheim comp integration", "Pillar 02 Equity Absorber activated in parallel"] },
      ],
      dependencies: ["Imperative 1: Unified Data Foundation", "Imperative 4: Drive ID", "Pillar 03: Stateful Deal Jacket", "Manheim API"],
    },
  },
  {
    id: "02", slug: "equity-absorber", category: "TRANSACTIONAL", phase: "PHASE 1",
    label: "Equity Absorber",
    tagline: "Convert upside-down trades from deal-killers into retention events.",
    overview: "When a customer owes more on their trade-in than it's worth, the deal traditionally dies. Pillar 02 flips this: the AI matches the negative equity position to LTV-optimized inventory — vehicles where the finance structure, term, and payment land within the customer's range despite rolling the negative equity. A deal-killing conversation becomes a retention event.",
    highlights: [
      { stat: "~30%", label: "Deals with Negative Equity", desc: "Industry average of trades with underwater positions." },
      { stat: "Retained", label: "Deal Outcome", desc: "Converts lost deals into retention and CLV expansion." },
      { stat: "Drive ID", label: "Data Source", desc: "Finance contract terms, equity, and prior history pre-loaded." },
    ],
    problem: "Approximately 30% of trade-ins carry negative equity — the customer owes more than the vehicle is worth. Without AI-driven inventory matching, finance managers handle this manually, often failing to close. Each lost deal represents $3,000–$5,000 in lost front-end gross and an NPS hit.",
    steps: [
      { title: "Negative Equity Detection", desc: "Drive ID pulls current finance contract: outstanding balance, payoff amount, residual. CV Appraiser (Pillar 01) establishes trade value. Delta = negative equity exposure.", tech: ["Drive ID", "Finance Platform Integration"] },
      { title: "LTV Inventory Match", desc: "AI filters inventory for vehicles where rolling the negative equity produces a payment within the customer's stated or inferred range. Matches on term, rate, and payment — not just price.", tech: ["Inventory AI", "LTV Modeling", "CDP"] },
      { title: "Personalized Offer Build", desc: "Digital F&I Manager (Pillar 04) structures a deal that absorbs the negative equity across the new term. Presented as a monthly payment with full transparency on the equity roll.", tech: ["Digital F&I", "Deal Jacket", "Drive ID"] },
      { title: "Retention Event Close", desc: "Customer sees a clear path forward instead of a dead end. Deal proceeds. Drive ID records the equity absorption event for future lifecycle modeling (Pillar 05, 06).", tech: ["Deal Jacket", "Drive ID", "CLV Modeling"] },
    ],
    kpis: [
      { value: "~30%", label: "Trade Deals Affected", note: "Industry baseline for negative equity exposure" },
      { value: "$3–5K", label: "Avg. Deal Value at Risk", note: "Front-end gross per lost deal" },
      { value: ">80%", label: "Retention Target", note: "Deals retained via equity absorption vs. lost" },
      { value: "Pillar 02", label: "Sequence", note: "Activates after CV Appraiser (Pillar 01) output" },
    ],
    implementation: {
      phases: [
        { name: "Phase 1 · Alpha", timeline: "Months 4–12", items: ["LTV inventory match model trained", "Integrated with CV Appraiser Pillar 01 output", "Finance platform API connected for live payoff pulls"] },
        { name: "Phase 2 · Scale", timeline: "Months 13–24", items: ["50-location rollout", "Full CDK/Reynolds & Reynolds payoff integration", "Retention rate tracking vs. legacy baseline"] },
      ],
      dependencies: ["Imperative 1: Unified Data Foundation", "Imperative 4: Drive ID", "Pillar 01: CV Appraiser", "Pillar 04: Digital F&I"],
    },
  },
  {
    id: "03", slug: "deal-jacket", category: "TRANSACTIONAL", phase: "PHASE 1",
    label: "Stateful Deal Jacket",
    tagline: "One deal. Zero re-entry. From couch to showroom without losing a single field.",
    overview: "The Deal Jacket is the digital container that holds 100% of deal state — vehicle selection, trade-in appraisal, F&I elections, payment structure, and customer identity — synchronized via Drive ID across every touchpoint. When a customer who configured a deal at 11pm arrives at the showroom the next morning, the associate's tablet auto-loads their exact deal state. They never start over.",
    highlights: [
      { stat: "100%", label: "Deal State Persistence", desc: "Zero re-entry from digital discovery to in-store close." },
      { stat: "0", label: "Fields Re-entered", desc: "Customer data follows them through Drive ID." },
      { stat: "45 min", label: "Target Close Time", desc: "From showroom arrival to e-sign. Down from 3+ hours." },
    ],
    problem: "EagleDealer's current digital-to-physical handoff drops all deal state at the showroom door. Form completion rates fell 18% in Q4 2025 as dealers who failed to deliver frictionless journeys saw engagement collapse. Every time a customer is asked to re-enter information, conversion probability drops and trust erodes.",
    steps: [
      { title: "Digital Deal Initiation", desc: "Customer logs in via Drive ID on EagleDealer.com or app. Configures vehicle, submits trade, selects F&I options. Deal Jacket is instantiated and synced to CDP in real time.", tech: ["Drive ID", "Headless Glass", "CDP"] },
      { title: "Drive ID Persistence", desc: "All deal state — vehicle, trade value, F&I elections, payment terms, credit application — is bound to the customer's Drive ID. Advisor is notified with full household context before arrival.", tech: ["Drive ID", "CDP", "CRM Integration"] },
      { title: "Showroom Auto-load", desc: "Associate tablet detects Drive ID on arrival (app check-in or name lookup). Deal Jacket opens pre-populated. Associate sees the exact deal the customer built — no questions, no clipboard, no delay.", tech: ["Tablet UX", "Drive ID", "Headless Glass"] },
      { title: "AI-Assisted Close", desc: "Digital F&I Manager surfaces personalized protection products based on Drive ID profile. E-signature on tablet. Delivery scheduling automated. Deal complete in ≤45 minutes.", tech: ["Digital F&I", "E-Sign", "Drive ID"] },
    ],
    kpis: [
      { value: "100%", label: "State Persistence", note: "Target: zero deal restarts at showroom" },
      { value: "≤45 min", label: "Transaction Time", note: "From showroom arrival to e-sign" },
      { value: "85+", label: "Alpha NPS Target", note: "Up from mid-50s at Alpha Lighthouse stores" },
      { value: "40%+", label: "Digital Initiation", note: "Deals starting online vs. walk-in" },
      { value: "18%", label: "Form Completion Drop", note: "Q4 2025 — reversed by Deal Jacket" },
    ],
    implementation: {
      phases: [
        { name: "Phase 0 · Architecture", timeline: "Months 1–3", items: ["Drive ID unified data schema defined", "Deal Jacket API v1 spec complete", "DMS integration points mapped"] },
        { name: "Phase 1 · Alpha Lighthouse", timeline: "Months 4–12", items: ["5 stores live with full deal state persistence", "Shadow mode: compare vs. legacy deal start rate", "Associate tablet UX deployed"] },
        { name: "Phase 2 · Regional", timeline: "Months 13–24", items: ["50 locations", "100% inventory covered in digital checkout"] },
      ],
      dependencies: ["Imperative 1: Unified Data Foundation", "Imperative 4: Drive ID", "Imperative 5: Deep Stack Integration", "Pillar 01: CV Appraiser", "Pillar 04: Digital F&I"],
    },
  },
  {
    id: "04", slug: "digital-fi", category: "TRANSACTIONAL", phase: "PHASE 1",
    label: "Digital F&I Manager",
    tagline: "AI-personalized F&I upselling at 15–20% above baseline penetration.",
    overview: "The Digital F&I Manager replaces the static menu presentation with a Drive ID-personalized protection product recommendation — surfaced at the exact moment in the deal when the customer is most receptive. Vehicle, lifecycle stage, prior purchase history, equity position, and household profile are all inputs. The result: 15–20% F&I penetration improvement vs. industry baseline.",
    highlights: [
      { stat: "15–20%", label: "Penetration Lift", desc: "F&I product attachment improvement vs. baseline." },
      { stat: "$50M", label: "Target Impact", desc: "F&I lift component of $180M PVR uplift." },
      { stat: "Drive ID", label: "Personalization Engine", desc: "Vehicle + lifecycle + history → right product, right moment." },
    ],
    problem: "Traditional F&I relies on static menus presented by a human finance manager. There is no personalization — every customer sees the same product options in the same order. High-propensity customers are under-served; low-propensity customers are over-pitched. AI personalization at the individual level is the single highest-ROI F&I intervention available.",
    steps: [
      { title: "Drive ID Profile Pull", desc: "At deal close stage, AI pulls customer's Drive ID profile: vehicle type, ownership history, service engagement, prior F&I purchases, household composition, lifecycle stage.", tech: ["Drive ID", "CDP", "Propensity Models"] },
      { title: "Product Propensity Scoring", desc: "ML model scores each F&I product (VSC, GAP, paint protection, tire/wheel) against the customer's profile. High-confidence matches are surfaced; low-confidence products are suppressed.", tech: ["Propensity Model", "ML", "F&I Platform"] },
      { title: "Personalized Presentation", desc: "Digital interface presents 2–3 top-scored products with personalized rationale: 'Based on your 4.2-year avg. ownership, a 5-year VSC covers you fully.' Payment impact shown in real time.", tech: ["Headless Glass", "Deal Jacket", "F&I Platform"] },
      { title: "E-Sign & Record", desc: "Customer accepts/declines digitally. Decision recorded to Drive ID for future propensity model refinement. Lifecycle model updated.", tech: ["E-Sign", "Drive ID", "CDP Feedback Loop"] },
    ],
    kpis: [
      { value: "15–20%", label: "Penetration Lift", note: "F&I product attach rate improvement vs. baseline" },
      { value: "$50M", label: "Revenue Impact", note: "Component of $180M PVR uplift (3-year)" },
      { value: "8%", label: "Bear Case Lift", note: "Conservative scenario still drives $164M total impact" },
      { value: "2–3", label: "Products Surfaced", note: "AI suppresses low-propensity products" },
    ],
    implementation: {
      phases: [
        { name: "Phase 1 · Alpha", timeline: "Months 4–12", items: ["Propensity models trained on Drive ID + historical F&I data", "Digital menu integrated into Deal Jacket (Pillar 03)", "A/B test vs. human F&I manager at Alpha stores"] },
        { name: "Phase 2 · Scale", timeline: "Months 13–24", items: ["50 locations with full AI-driven F&I presentation", "Feedback loop to CDP for model refinement", "Human F&I backup for exception cases"] },
      ],
      dependencies: ["Imperative 4: Drive ID", "Pillar 03: Stateful Deal Jacket", "F&I Platform Integration"],
    },
  },
  {
    id: "05", slug: "predictive-service", category: "LIFECYCLE", phase: "PHASE 2",
    label: "Predictive Service",
    tagline: "Telematics-triggered service before the customer knows they need it.",
    overview: "Pillar 05 shifts EagleDealer from reactive service scheduling to proactive lifecycle management. Telematics data from connected vehicles streams into the unified data estate, where AI monitors component health signals and triggers a personalized service outreach — via Drive ID's preferred channel — before the component fails. Retention through anticipation.",
    highlights: [
      { stat: "Proactive", label: "Service Outreach", desc: "Customer gets a call before they know they need service." },
      { stat: "50%", label: "After-Sales of Op. Profit", desc: "Service is EagleDealer's most defensible margin pool." },
      { stat: "Drive ID", label: "Delivery Channel", desc: "Outreach via preferred channel: text, app, email." },
    ],
    problem: "EagleDealer's service revenue depends on customers remembering to schedule — or having a warning light illuminate. Telematics data from OEM feeds is available but not yet connected to the CDP or Drive ID. Every missed service event is a competitor's opportunity and a CLV reduction.",
    steps: [
      { title: "Telematics Stream Ingestion", desc: "OEM telematics feeds (oil life, brake wear, tire pressure, battery state) stream into the integration layer. Connected to the unified data estate via Kafka/Kinesis event streaming.", tech: ["Telematics APIs", "Kafka", "Unified Data Foundation"] },
      { title: "Component Health Modeling", desc: "AI models component wear curves against vehicle age, mileage, drive patterns, and historical service records from Drive ID. Predictive trigger thresholds set per component.", tech: ["ML", "Vehicle Health Model", "CDP"] },
      { title: "Drive ID Outreach Trigger", desc: "When a component crosses the threshold, Drive ID triggers a personalized outreach: 'Your 2021 Accord's brake pads are at 18% life — we've reserved a slot at EagleDealer Honda tomorrow.' Preferred channel respected.", tech: ["Drive ID", "Marketing Automation", "SMS/App/Email"] },
      { title: "Appointment Auto-booking", desc: "Customer clicks → appointment booked against service lane capacity model (Pillar 10 Hub Orchestration). Drive ID confirms, service advisor notified with full vehicle and customer context.", tech: ["Service Lane Platform", "Hub Orchestration", "Drive ID"] },
    ],
    kpis: [
      { value: "50%", label: "After-Sales Share", note: "Service approaching 50% of EagleDealer operating profit" },
      { value: "$150K+", label: "Household CLV", note: "Service retention is core to achieving lifetime value target" },
      { value: ">85%", label: "Proactive Accept Rate", note: "Target customer response to telematics-triggered outreach" },
    ],
    risks: ["Requires OEM telematics API access — varies by manufacturer and model year.", "Telematics data quality inconsistent across 300-rooftop fleet mix."],
    implementation: {
      phases: [
        { name: "Phase 2 · Activation", timeline: "Months 13–24", items: ["OEM telematics API connections established", "Component health models trained", "Drive ID outreach integration with marketing automation", "Service lane appointment booking connected"] },
        { name: "Phase 3 · Scale", timeline: "Months 25–36", items: ["Full fleet telematics coverage", "EV-specific battery health monitoring (Pillar 20 feeds in)", "Household fleet view via Pillar 06 Identity Vault"] },
      ],
      dependencies: ["Imperative 1: Unified Data Foundation", "Imperative 4: Drive ID", "OEM Telematics APIs", "Pillar 10: Hub Orchestration"],
    },
  },
  {
    id: "06", slug: "identity-vault", category: "LIFECYCLE", phase: "PHASE 2",
    label: "Identity Vault",
    tagline: "Household-level Drive ID: every vehicle, every driver, every generation.",
    overview: "The Identity Vault extends Drive ID from the individual to the household fleet. EagleDealer knows the family's complete vehicle composition — multiple vehicles, multiple drivers, ownership timelines — enabling generational succession planning and proactive outreach at each lifecycle transition. The platform serves the next generation before the next transaction surfaces.",
    highlights: [
      { stat: "Household", label: "Identity Level", desc: "Multi-vehicle, multi-driver, generational view." },
      { stat: "40 Years", label: "CLV Horizon", desc: "From first purchase to generational succession." },
      { stat: "$150K+", label: "Household CLV", desc: "Full lifetime value target per household." },
    ],
    problem: "EagleDealer's current identity architecture is individual and transactional — one customer, one deal. Households typically own 2+ vehicles and replace them on overlapping cycles. Without a household-level view, EagleDealer misses the succession moment: when a parent's vehicle reaches replacement age, or a college-age child enters the market.",
    steps: [
      { title: "Household Graph Construction", desc: "Drive ID stitches multiple individual profiles into a household graph: shared address, shared payment methods, shared vehicle history. CCPA-compliant consent at household level.", tech: ["Drive ID", "CDP", "Identity Graph", "CCPA Consent"] },
      { title: "Fleet Composition Mapping", desc: "All vehicles associated with the household — purchased, serviced, financed — are mapped with age, mileage, condition, and equity. Replacement timeline modeled per vehicle.", tech: ["Unified Data Foundation", "Vehicle Data", "Predictive Modeling"] },
      { title: "Lifecycle Event Detection", desc: "AI monitors for lifecycle signals: vehicle approaching replacement mileage, lease expiry, life event (new driver, new child, relocation). Triggers personalized outreach at the right moment.", tech: ["ML", "Drive ID", "Marketing Automation"] },
      { title: "Succession Planning Activation", desc: "When a child enters driving age (inferred from household profile), EagleDealer surfaces entry-level certified inventory to the household. Generational relationship initiated.", tech: ["Drive ID", "Gen-AI Content (Pillar 07)", "CPO Inventory"] },
    ],
    kpis: [
      { value: "$150K+", label: "Household CLV Target", note: "Across all vehicles, service, and finance products" },
      { value: "2+", label: "Avg. Vehicles/Household", note: "Industry average household fleet size" },
      { value: "40 yr", label: "Relationship Horizon", note: "From first transaction to generational succession" },
    ],
    implementation: {
      phases: [
        { name: "Phase 2 · Build", timeline: "Months 13–24", items: ["Household identity graph construction", "CCPA-compliant consent framework", "Fleet composition modeling", "Lifecycle trigger detection"] },
        { name: "Phase 3 · Activate", timeline: "Months 25–36", items: ["Generational succession triggers live", "Integration with Gen-AI Content (Pillar 07)", "Full household CLV modeling"] },
      ],
      dependencies: ["Imperative 4: Drive ID", "Imperative 1: Unified Data Foundation", "CCPA Consent Management"],
    },
  },
  {
    id: "07", slug: "gen-ai-content", category: "LIFECYCLE", phase: "PHASE 2",
    label: "Gen-AI Content",
    tagline: "Personalized video walkarounds for every lead — at scale, without headcount.",
    overview: "Pillar 07 uses generative AI to produce a personalized video walkaround for every active lead — narrated with the customer's name, their trade-in context, the specific vehicle they browsed, and their Drive ID lifecycle stage. 1:1 personalization across 300 locations without adding a single content headcount.",
    highlights: [
      { stat: "1:1", label: "Personalization Scale", desc: "Every lead gets a unique, contextualized video walkaround." },
      { stat: "0 FTE", label: "Incremental Headcount", desc: "AI generates content at scale. No additional staff." },
      { stat: "Drive ID", label: "Content Input", desc: "Profile + vehicle + lifecycle stage drives every script." },
    ],
    problem: "Personalized video follow-up is one of the highest-converting lead nurture tactics in automotive — but it requires a salesperson to record a custom video for each lead, which doesn't scale. Generic email follow-ups convert at a fraction of the rate. The gap between personalization aspiration and operational reality is closed by generative AI.",
    steps: [
      { title: "Lead Signal Detection", desc: "Drive ID detects a lead event: vehicle page view, saved vehicle, chat initiation, or appraisal start. Lead record enriched with full Drive ID context.", tech: ["Drive ID", "CDP", "Lead Scoring"] },
      { title: "Content Generation", desc: "LLM generates a personalized video script: customer name, vehicle specifics, trade-in equity context, payment estimate, nearest store availability. TTS + avatar or real video synthesis renders the asset.", tech: ["LLM (claude-sonnet-4-6)", "TTS", "Video Synthesis"] },
      { title: "Drive ID Delivery", desc: "Video delivered via Drive ID preferred channel within minutes of lead event. SMS link, email, or in-app notification — whichever the customer has consented to.", tech: ["Drive ID", "Marketing Automation", "SMS/Email"] },
      { title: "Engagement Feedback Loop", desc: "View, click, and response data feeds back to Drive ID propensity model. Content strategy optimized by engagement signal.", tech: ["Drive ID", "Analytics", "ML Feedback Loop"] },
    ],
    kpis: [
      { value: "3–5×", label: "Video vs. Email Convert Rate", note: "Industry benchmark for personalized video vs. generic email" },
      { value: "<5 min", label: "Content Generation Time", note: "From lead event to delivered video asset" },
      { value: "300", label: "Locations Covered", note: "All rooftops served without incremental headcount" },
    ],
    implementation: {
      phases: [
        { name: "Phase 2 · Build", timeline: "Months 13–24", items: ["LLM content generation pipeline built", "Video synthesis model selected and integrated", "Drive ID lead trigger connected", "A/B test vs. generic email templates"] },
      ],
      dependencies: ["Imperative 4: Drive ID", "Imperative 3: AI Capability Layer", "Lead Scoring Model"],
    },
  },
  {
    id: "08", slug: "xaas", category: "LIFECYCLE", phase: "PHASE 3",
    label: "X-as-a-Service",
    tagline: "EagleDealer becomes the household's mobility utility via vehicle swap subscriptions.",
    overview: "Pillar 08 transforms EagleDealer from a transaction business into a recurring-revenue mobility utility. Households subscribe to a vehicle swap service — access to a rotating fleet segment for a fixed monthly fee. Drive ID ties the subscription to the household, not the individual transaction. EagleDealer captures recurring SaaS-style revenue while deepening the relationship that makes them impossible to displace.",
    highlights: [
      { stat: "Recurring", label: "Revenue Model", desc: "Subscription vs. transaction — platform multiple expansion." },
      { stat: "15×", label: "Platform Multiple Target", desc: "Vs. 8× retailer multiple on recurring revenue streams." },
      { stat: "Drive ID", label: "Subscription Anchor", desc: "Subscription tied to household, not individual deal." },
    ],
    problem: "EagleDealer's entire revenue model is episodic — triggered by a vehicle purchase or service event. The platform era of automotive will be won by the player that captures recurring, predictable household mobility spend. Subscription models create the retention flywheel and the data depth that powers every other AI pillar.",
    steps: [
      { title: "Subscription Tier Design", desc: "Fleet segments defined by class: commuter, family SUV, truck, EV. Monthly subscription fee set per tier. Swap frequency and mileage terms structured.", tech: ["Product Design", "Fleet Management"] },
      { title: "Drive ID Subscription Binding", desc: "Subscription bound to household Drive ID. All drivers on the household profile are authorized. Usage tracked at household level for CLV modeling.", tech: ["Drive ID", "CDP", "Billing Platform"] },
      { title: "Inventory Allocation AI", desc: "Hub Orchestration (Pillar 10) allocates subscription fleet across the 300-rooftop network. AI balances subscriber demand against vehicle availability and reconditioning cycle.", tech: ["Hub Orchestration", "Logistics Dispatch (Pillar 11)", "Fleet AI"] },
      { title: "Lifecycle Conversion Triggers", desc: "Subscription data reveals ownership preference signals. AI triggers purchase conversion offers at peak engagement moments: 'You've driven the F-150 for 4 months — here's your personalized buy offer.'", tech: ["Drive ID", "Propensity Model", "Gen-AI Content"] },
    ],
    kpis: [
      { value: "15×", label: "Platform Multiple Target", note: "Vs. 8× retailer multiple with recurring revenue" },
      { value: "Recurring", label: "Revenue Type", note: "Monthly subscription vs. episodic transaction" },
      { value: "Phase 3", label: "Launch Timeline", note: "After data foundation and Drive ID stable" },
    ],
    implementation: {
      phases: [
        { name: "Phase 3 · Launch", timeline: "Months 25–36", items: ["Subscription tier design and pricing", "Drive ID subscription binding", "Inventory allocation AI (built on Pillars 10–11)", "Conversion trigger integration"] },
      ],
      dependencies: ["Imperative 4: Drive ID", "Pillar 10: Hub Orchestration", "Pillar 11: Logistics Dispatch", "Billing Platform"],
    },
  },
  {
    id: "09", slug: "predictive-yield", category: "OPERATIONAL", phase: "PHASE 2",
    label: "Predictive Yield",
    tagline: "AI flash discounts to move aging inventory before the 45-day cost threshold.",
    overview: "Pillar 09 is the AI-driven dynamic pricing engine for EagleDealer's 300-location inventory network. Every day a vehicle sits unsold past the optimal turn point costs money — floor plan interest, opportunity cost, reconditioning depreciation. The AI monitors days-on-lot, local demand signals, and competitive pricing in real time, triggering calibrated price adjustments and flash promotions before inventory crosses the cost threshold.",
    highlights: [
      { stat: "45 days", label: "Cost Threshold", desc: "Days-on-lot target before carrying cost erodes margin." },
      { stat: "$2.4M", label: "Working Capital Improvement", desc: "From accelerated deal velocity and inventory turn." },
      { stat: "Real-time", label: "Pricing Cadence", desc: "1,200+ price adjustments across the network daily." },
    ],
    problem: "EagleDealer manages 50,000+ units across 300 locations. Pricing decisions are currently made by regional managers using gut feel and periodic market scans. By the time a vehicle is manually repriced, it may have already crossed the 45-day cost threshold. Dynamic AI pricing at network scale is a structural operational advantage no manual process can replicate.",
    steps: [
      { title: "Days-on-Lot Monitoring", desc: "Every vehicle in the unified inventory estate is tracked from acquisition date. AI models the cost curve: floor plan interest + depreciation acceleration as days increase.", tech: ["Unified Data Foundation", "Inventory Management", "Cost Modeling"] },
      { title: "Demand Signal Aggregation", desc: "Local demand signals pulled: search volume by VIN/trim, competitive pricing from third-party feeds, auction clearance rates in region, seasonal demand patterns.", tech: ["Market Data APIs", "Competitive Intelligence", "Demand Modeling"] },
      { title: "Flash Discount Trigger", desc: "When a vehicle's expected margin at current pace falls below the target, AI triggers a flash discount: price reduction + promotional placement on EagleDealer.com + targeted outreach to saved-search Drive ID customers.", tech: ["Pricing Engine", "Drive ID", "Digital Storefront"] },
      { title: "Clearance Confirmation", desc: "Price update pushed to all 300-location digital storefronts simultaneously. Days-on-lot clock reset on sale. Model recalibrates for next cycle.", tech: ["Digital Storefront", "DMS Integration", "Model Feedback"] },
    ],
    kpis: [
      { value: "≤45 days", label: "Days-on-Lot Target", note: "Before carrying cost erodes margin threshold" },
      { value: "$2.4M", label: "Working Capital Improvement", note: "Accelerated turn and reduced carrying cost" },
      { value: "1,200+", label: "Daily Price Adjustments", note: "Across 300-location network" },
    ],
    implementation: {
      phases: [
        { name: "Phase 2 · Deploy", timeline: "Months 13–24", items: ["Unified inventory pricing engine built on data foundation", "Competitive feed integrations", "Drive ID saved-search trigger", "Flash promotion A/B testing"] },
        { name: "Phase 3 · Optimize", timeline: "Months 25–36", items: ["Full network dynamic pricing live", "Margin impact reporting by location", "Integration with Logistics Dispatch (Pillar 11)"] },
      ],
      dependencies: ["Imperative 1: Unified Data Foundation", "Imperative 3: AI Capability Layer", "Pillar 11: Logistics Dispatch", "DMS Integration"],
    },
  },
  {
    id: "10", slug: "hub-orchestration", category: "OPERATIONAL", phase: "PHASE 2",
    label: "Hub Orchestration",
    tagline: "AI-allocated service bay capacity across 300 rooftops — demand-first, not guess-first.",
    overview: "Pillar 10 treats EagleDealer's 300-location service network as a single, intelligently orchestrated grid. Service bay types (EV repair cells, maintenance pods, collision bays) are allocated dynamically by AI based on real-time demand signals — eliminating the chronic underutilization at some locations while other rooftops turn away work.",
    highlights: [
      { stat: "300", label: "Locations Orchestrated", desc: "Single load-balanced grid vs. 300 independent decisions." },
      { stat: "94%", label: "Target Bay Utilization", desc: "AI-allocated capacity vs. industry avg. of ~68%." },
      { stat: "EV-Ready", label: "Bay Specialization", desc: "EV repair cells vs. maintenance pods vs. collision — AI-zoned." },
    ],
    problem: "EagleDealer's service operations are managed location-by-location. A rooftop in Dallas may have idle EV-certified bays while the nearest EV-capable location is turning away work 20 miles away. Manual capacity management at 300 locations is operationally impossible to optimize — only AI can do it at network scale.",
    steps: [
      { title: "Real-Time Demand Ingestion", desc: "Service scheduling data, telematics triggers (Pillar 05), and appointment bookings stream into the orchestration layer. Demand forecasted by bay type, location, and time window.", tech: ["Service Platform", "Telematics", "Demand Forecasting"] },
      { title: "Bay Type Classification", desc: "Each of 300 locations' service bays classified: EV-certified, quick lube, body/collision, tire/wheel, major mechanical. Capacity map maintained in real time.", tech: ["Unified Data Foundation", "Service Management System"] },
      { title: "Demand-First Allocation", desc: "AI matches incoming service demand to available capacity by type, location, and skill. EV work routed to EV bays. Overflow routed to nearest capable location with appointment offered.", tech: ["Hub AI", "Routing Engine", "Drive ID"] },
      { title: "Capacity Rebalancing", desc: "Under-utilized bays surface to Drive ID outreach system as same-day availability promotions. Predictive Yield logic applied to service capacity as well as inventory.", tech: ["Predictive Yield (Pillar 09)", "Marketing Automation", "Drive ID"] },
    ],
    kpis: [
      { value: "94%", label: "Bay Utilization Target", note: "Vs. industry average of ~68%" },
      { value: "300", label: "Locations Orchestrated", note: "Single AI-managed network" },
      { value: "50%", label: "After-Sales of Op. Profit", note: "Service margin protected and grown" },
    ],
    implementation: {
      phases: [
        { name: "Phase 2 · Build", timeline: "Months 13–24", items: ["Service management system API integration", "Bay type classification across all 300 locations", "Real-time demand model", "Routing engine MVP"] },
        { name: "Phase 3 · Full Network", timeline: "Months 25–36", items: ["Full 300-location orchestration live", "EV bay specialization routing", "Integration with Predictive Service (Pillar 05)"] },
      ],
      dependencies: ["Imperative 1: Unified Data Foundation", "Pillar 05: Predictive Service", "Service Management Integration"],
    },
  },
  {
    id: "11", slug: "logistics-dispatch", category: "OPERATIONAL", phase: "PHASE 2",
    label: "Logistics Dispatch",
    tagline: "Inventory goes where it sells fastest — AI-dispatched, not operations-manager-dispatched.",
    overview: "Pillar 11 applies predictive AI to vehicle transport logistics: routing inventory to the highest-clearing local market nodes based on real-time demand signals, regional price bands, and days-to-turn projections. Vehicles stop going where they arrived — they go where they'll sell fastest at the highest margin.",
    highlights: [
      { stat: "AI-Driven", label: "Dispatch Logic", desc: "Replaces manual operations-manager routing decisions." },
      { stat: "Highest Margin", label: "Routing Objective", desc: "AI routes to highest-clearing node, not nearest depot." },
      { stat: "300", label: "Node Network", desc: "All 300 rooftops as potential dispatch destinations." },
    ],
    problem: "EagleDealer's vehicle transport decisions are made manually by regional operations managers using historical instinct. A truck-heavy inventory lot in a sedan market sits while a nearby market is starved of the same units. AI can solve this routing problem at network scale in real time.",
    steps: [
      { title: "Demand Signal Pull", desc: "Regional demand data: search volume by trim, auction clearance rates, competitive in-stock levels, Predictive Yield (Pillar 09) price band by location. Updated continuously.", tech: ["Market Data APIs", "Predictive Yield", "Unified Data Foundation"] },
      { title: "Routing Optimization", desc: "AI models each vehicle's expected days-to-turn and margin at each potential destination node. Optimal routing assignment generated — highest expected margin, lowest days-on-lot.", tech: ["Routing Optimization AI", "Inventory Management", "Transport Cost Model"] },
      { title: "Dispatch Authorization", desc: "Transport order generated and dispatched automatically for units below threshold. Regional manager approval required above threshold value or distance. Full audit trail maintained.", tech: ["Transport Management", "Workflow Automation"] },
      { title: "Outcome Tracking", desc: "Actual vs. predicted days-to-turn and margin tracked per dispatch decision. Model recalibrates continuously.", tech: ["Analytics", "Model Feedback Loop"] },
    ],
    kpis: [
      { value: "8 days", label: "Avg. DOL Reduction Target", note: "Vs. baseline from AI-routed dispatch" },
      { value: "$2.4M", label: "Working Capital Impact", note: "Combined with Pillar 09 Predictive Yield" },
      { value: "300", label: "Network Nodes", note: "All locations as potential dispatch targets" },
    ],
    implementation: {
      phases: [
        { name: "Phase 2 · Deploy", timeline: "Months 13–24", items: ["Demand signal aggregation by region", "Routing optimization model trained", "Transport management system integration", "Manager approval workflow built"] },
        { name: "Phase 3 · Automate", timeline: "Months 25–36", items: ["Full autonomous dispatch for standard units", "Integration with Pillar 19 Autonomous Logistics", "Network-wide margin optimization"] },
      ],
      dependencies: ["Imperative 1: Unified Data Foundation", "Pillar 09: Predictive Yield", "Transport Management System"],
    },
  },
  {
    id: "12", slug: "agentic-ma", category: "OPERATIONAL", phase: "PHASE 2",
    label: "Agentic M&A",
    tagline: "LLM-led DMS normalization within 30 days of acquisition close.",
    overview: "Pillar 12 deploys an LLM-driven integration agent to normalize legacy DMS records from acquired dealerships into EagleDealer's unified data estate within 30 days of close. This compresses what typically takes 12–18 months of manual data migration into a machine-speed process — enabling the acquired location to leverage Drive ID, pricing AI, and the full platform immediately.",
    highlights: [
      { stat: "30 days", label: "Target DMS Normalization", note: "High-potential, requires Phase 0 validation." },
      { stat: "12–18 mo", label: "Legacy Manual Timeline", note: "Current baseline for DMS migration at acquisition." },
      { stat: "Phase 0", label: "Validation Required", note: "Claim must be scoped before board commitment." },
    ],
    problem: "EagleDealer acquires dealerships on an ongoing basis. Each acquisition carries a legacy DMS (Reynolds & Reynolds, CDK, or proprietary) with years of customer, vehicle, and transaction records that must be normalized before Drive ID and AI capabilities can be applied. Current timeline of 12–18 months means acquired locations operate without platform benefits for over a year.",
    steps: [
      { title: "DMS Schema Extraction", desc: "Agentic pipeline extracts full schema and data from legacy DMS. LLM maps legacy field names to EagleDealer unified data schema — handling variations across CDK, Reynolds & Reynolds, and custom systems.", tech: ["LLM", "DMS Connectors", "Schema Mapping"] },
      { title: "Data Quality AI", desc: "AI identifies duplicate records, VIN mismatches, orphaned transactions, and PII gaps. Automated remediation for high-confidence fixes; exception queue for manual review.", tech: ["LLM", "Data Quality Model", "PII Detection"] },
      { title: "Drive ID Backfill", desc: "Historical customer and vehicle records backfilled into Drive ID. Household graph construction (Pillar 06) applied to historical data. Acquired customers become platform customers immediately.", tech: ["Drive ID", "CDP", "Identity Graph"] },
      { title: "Platform Activation", desc: "Acquired location activated on full EagleDealer platform: pricing AI, CV Appraiser, Deal Jacket, service lane digital tools. 30 days from close to full capability.", tech: ["Full Platform Suite", "Agentic PDLC"] },
    ],
    kpis: [
      { value: "30 days", label: "Target Normalization", note: "Aspirational — Phase 0 validation required" },
      { value: "12–18 mo", label: "Legacy Baseline", note: "Current manual DMS migration timeline" },
      { value: "Day 31", label: "Platform Activation", note: "Drive ID + AI capabilities live at acquired location" },
    ],
    risks: [
      "The '30-day normalization' claim is high-potential but unvalidated. Anyone who has touched automotive DMS integration knows 30-day normalization is aspirational. Phase 0 must scope and validate explicitly before this is committed to the board.",
      "DMS data quality at acquired locations varies significantly. Heavy remediation workload may extend timeline.",
    ],
    implementation: {
      phases: [
        { name: "Phase 0 · Validate", timeline: "Months 1–3", items: ["Scope actual complexity on a test acquisition dataset", "Evaluate LLM schema mapping accuracy across DMS vendors", "Define realistic timeline with risk-adjusted ranges"] },
        { name: "Phase 2 · Deploy", timeline: "Months 13–24", items: ["First live acquisition integration", "DMS connector library built for top 3 vendors", "Exception handling workflow defined"] },
      ],
      dependencies: ["Imperative 1: Unified Data Foundation", "Imperative 4: Drive ID", "Imperative 5: Deep Stack Integration"],
    },
  },
  {
    id: "13", slug: "p2p-escrow", category: "INNOVATION", phase: "PHASE 3",
    label: "P2P Escrow",
    tagline: "Platform-inspected private sale escrow — EagleDealer as trusted marketplace intermediary.",
    overview: "EagleDealer's physical inspection capability and Drive ID trust infrastructure position it as the natural escrow and inspection agent for high-value private party vehicle transactions. Pillar 13 monetizes the trust moat by providing inspection, title, and payment escrow services for peer-to-peer transactions that would otherwise go through Craigslist or Facebook Marketplace.",
    highlights: [
      { stat: "Trust Moat", label: "Structural Advantage", desc: "300 physical inspection locations no pure-play can replicate." },
      { stat: "New Revenue", label: "Revenue Stream", desc: "Inspection + escrow fee on P2P transactions." },
      { stat: "Phase 3", label: "Launch", desc: "Selective launch after data foundation and Drive ID stable." },
    ],
    problem: "The private party vehicle market is a $100B+ annual transaction volume with essentially zero institutional trust infrastructure. Craigslist and Facebook have no inspection capability. EagleDealer's 300 rooftops and CV Appraiser (Pillar 01) can provide the inspection and escrow layer that makes high-value private transactions safe.",
    steps: [
      { title: "P2P Deal Initiation", desc: "Seller and buyer register on EagleDealer marketplace. Drive ID used for identity verification on both sides. Vehicle VIN registered for inspection.", tech: ["Drive ID", "Marketplace Platform", "Identity Verification"] },
      { title: "EagleDealer Inspection", desc: "CV Appraiser (Pillar 01) provides full inspection at nearest rooftop. Condition report generated and shared with buyer. Title check run against unified vehicle data estate.", tech: ["CV Appraiser", "Title Check", "Unified Data Foundation"] },
      { title: "Escrow & Title Transfer", desc: "Buyer funds held in escrow. Title transfer processed through EagleDealer's existing F&I infrastructure. Funds released on title confirmation.", tech: ["F&I Platform", "Escrow", "Title Transfer"] },
      { title: "Conversion Opportunity", desc: "P2P participants added to Drive ID. Both seller and buyer enter the EagleDealer ecosystem — Predictive Service outreach, trade-in funnel, and future purchase pipeline activated.", tech: ["Drive ID", "CDP", "Marketing Automation"] },
    ],
    kpis: [
      { value: "$100B+", label: "P2P Market Size", note: "Annual private party vehicle transaction volume" },
      { value: "Phase 3", label: "Launch Timing", note: "Selective launch Months 25–36" },
    ],
    implementation: {
      phases: [
        { name: "Phase 3 · Launch", timeline: "Months 25–36", items: ["Marketplace platform built on Drive ID identity layer", "Inspection workflow integrated with CV Appraiser", "Title transfer and escrow infrastructure", "Fee model and pricing set"] },
      ],
      dependencies: ["Pillar 01: CV Appraiser", "Imperative 4: Drive ID", "F&I Platform", "Title & Escrow Infrastructure"],
    },
  },
  {
    id: "14", slug: "biometric-access", category: "INNOVATION", phase: "PHASE 3",
    label: "Biometric Access",
    tagline: "App-based keyless vehicle access and rental via Drive ID biometric authentication.",
    overview: "Pillar 14 enables Drive ID-authenticated keyless access to EagleDealer rental, loaner, and X-as-a-Service (Pillar 08) vehicles via smartphone biometric. Eliminates the physical key and counter check-in from the service loaner and vehicle subscription experience.",
    highlights: [
      { stat: "Keyless", label: "Vehicle Access", desc: "Drive ID biometric + NFC/BLE replaces physical key." },
      { stat: "0 min", label: "Counter Check-in", desc: "Loaner pickup becomes frictionless." },
      { stat: "Pillar 08", label: "XaaS Integration", desc: "Subscription vehicle access via Drive ID." },
    ],
    problem: "EagleDealer's service loaner and rental experience requires physical key exchange and counter check-in — a friction point that contradicts the ≤45-min total experience target. Keyless access via Drive ID biometric creates a seamless, fully digital vehicle access experience.",
    steps: [
      { title: "Drive ID Biometric Enrollment", desc: "Customer enrolls biometric (Face ID / fingerprint) to Drive ID profile via EagleDealer app. Linked to vehicle access authorization level.", tech: ["Drive ID", "Biometric Auth", "Mobile App"] },
      { title: "Vehicle Access Provisioning", desc: "Loaner or subscription vehicle provisioned to customer's Drive ID. NFC/BLE token issued to mobile app. Valid for specified window.", tech: ["Connected Vehicle API", "NFC/BLE", "Drive ID"] },
      { title: "Keyless Pickup", desc: "Customer approaches vehicle, app authenticates via biometric, vehicle unlocks. No counter visit required. Drive ID records access event.", tech: ["Drive ID", "Mobile App", "BLE"] },
    ],
    kpis: [
      { value: "0", label: "Counter Check-in Steps", note: "Fully app-based loaner pickup" },
      { value: "Phase 3", label: "Launch Timeline", note: "After XaaS (Pillar 08) foundation" },
    ],
    implementation: {
      phases: [
        { name: "Phase 3 · Launch", timeline: "Months 25–36", items: ["Biometric enrollment in EagleDealer app", "Connected vehicle API for supported OEMs", "Service loaner fleet provisioning workflow"] },
      ],
      dependencies: ["Imperative 4: Drive ID", "Pillar 08: X-as-a-Service", "Connected Vehicle OEM APIs"],
    },
  },
  {
    id: "15", slug: "circular-marketplace", category: "INNOVATION", phase: "PHASE 3",
    label: "Circular Marketplace",
    tagline: "Parts dismantling for secondary market demand — turning write-offs into revenue.",
    overview: "Pillar 15 creates a secondary revenue stream from vehicles that don't clear the reconditioning threshold for resale. Instead of wholesaling at low margin, AI identifies which components from below-threshold units have secondary market value and routes them to a parts marketplace. EagleDealer's reconditioning infrastructure becomes a circular economy profit center.",
    highlights: [
      { stat: "New Stream", label: "Revenue Type", desc: "Monetizes inventory that doesn't clear recon threshold." },
      { stat: "Circular", label: "Economy Model", desc: "Parts dismantling replaces low-margin wholesale exit." },
      { stat: "Phase 3", label: "Launch", desc: "Selective activation after operational foundation stable." },
    ],
    problem: "A portion of EagleDealer's acquired inventory fails the reconditioning ROI threshold — recon cost exceeds expected retail margin improvement. These units are currently wholesaled at minimal or negative margin. Circular marketplace converts them into a higher-value parts disposition.",
    steps: [
      { title: "Recon Threshold Identification", desc: "AI flags units where total recon cost exceeds margin improvement threshold. Routes to circular assessment instead of wholesale.", tech: ["Recon Pricing Engine", "AI Routing"] },
      { title: "Component Value Assessment", desc: "CV and parts AI assesses which components retain secondary market value: engines, transmissions, infotainment units, body panels. EV battery integrity (Pillar 20) informs battery value.", tech: ["CV Appraiser", "Parts AI", "Pillar 20"] },
      { title: "Marketplace Listing", desc: "High-value components listed on EagleDealer circular marketplace and/or integrated with existing parts resellers. Drive ID tracks parts provenance for buyer trust.", tech: ["Marketplace Platform", "Drive ID", "Parts Management"] },
    ],
    kpis: [
      { value: "Phase 3", label: "Launch Timeline", note: "Selective activation" },
      { value: "Margin+", label: "Vs. Wholesale Exit", note: "Target: higher margin than direct wholesale" },
    ],
    implementation: {
      phases: [
        { name: "Phase 3 · Launch", timeline: "Months 25–36", items: ["Component value assessment AI", "Marketplace platform", "Pillar 20 battery integrity integration", "Logistics for parts extraction and fulfillment"] },
      ],
      dependencies: ["Pillar 01: CV Appraiser", "Pillar 20: Battery Integrity", "Parts Management System"],
    },
  },
  {
    id: "16", slug: "telematics-insurance", category: "INNOVATION", phase: "PHASE 3",
    label: "Telematics Insurance",
    tagline: "Dynamic behavior-based insurance quoting via Drive ID telematics data.",
    overview: "Pillar 16 uses Drive ID telematics data (driving behavior, mileage, location patterns) to power a behavior-based insurance offering — either as a white-label product or in partnership with an insurance carrier. EagleDealer becomes the distribution layer for a product that drives deeper Drive ID engagement and a new F&I-adjacent revenue stream.",
    highlights: [
      { stat: "UBI", label: "Insurance Model", desc: "Usage-based insurance vs. static actuarial pricing." },
      { stat: "Drive ID", label: "Data Source", desc: "Telematics + behavior + household profile." },
      { stat: "F&I Adjacent", label: "Revenue Stream", desc: "New product category via existing F&I infrastructure." },
    ],
    problem: "EagleDealer already touches the vehicle financing moment — the highest-propensity insurance purchase event. With Drive ID telematics data, it can offer behavior-based pricing that traditional insurers cannot replicate without the driving data relationship. This is a structural advantage if executed with the right carrier partner.",
    steps: [
      { title: "Telematics Data Collection", desc: "Drive ID captures driving behavior data from connected vehicles: acceleration, braking, mileage, time-of-day patterns. CCPA-compliant consent obtained.", tech: ["Telematics APIs", "Drive ID", "CCPA Consent"] },
      { title: "UBI Score Generation", desc: "AI generates a usage-based insurance risk score from telematics profile. Score fed to carrier partner for dynamic quote generation.", tech: ["UBI Scoring Model", "Insurance Partner API"] },
      { title: "F&I Integration", desc: "UBI quote surfaced in Digital F&I Manager (Pillar 04) at deal close. Presented alongside traditional F&I products. Drive ID preference data informs product ranking.", tech: ["Digital F&I (Pillar 04)", "Drive ID", "Deal Jacket"] },
    ],
    kpis: [
      { value: "Phase 3", label: "Launch Timeline", note: "After telematics data estate established (Pillar 05)" },
      { value: "F&I+", label: "Revenue Expansion", note: "Insurance commission on top of existing F&I revenue" },
    ],
    implementation: {
      phases: [
        { name: "Phase 3 · Launch", timeline: "Months 25–36", items: ["Carrier partner selection", "Telematics scoring model", "Pillar 04 F&I integration", "CCPA consent framework for UBI data"] },
      ],
      dependencies: ["Pillar 05: Predictive Service (telematics)", "Pillar 04: Digital F&I", "Imperative 4: Drive ID", "Insurance Carrier Partner"],
    },
  },
  {
    id: "17", slug: "home-charging", category: "INNOVATION", phase: "PHASE 3",
    label: "Home Charging",
    tagline: "Unified EV home energy billing tied to Drive ID.",
    overview: "Pillar 17 extends EagleDealer's EV relationship beyond the vehicle into the home energy ecosystem. By partnering with home charging hardware and energy providers, EagleDealer can offer unified EV ownership billing — vehicle, charging, and service on a single Drive ID-linked statement. The mobility utility vision made operational.",
    highlights: [
      { stat: "Unified", label: "EV Billing", desc: "Vehicle + home charging on one Drive ID statement." },
      { stat: "EV Growth", label: "Market Tailwind", desc: "EV mix growing — home charging is a universal pain point." },
      { stat: "Phase 3", label: "Launch", desc: "Selective activation after EV service infrastructure stable." },
    ],
    problem: "EV owners manage fragmented energy billing: home electricity, public charging networks, and service costs are all separate. EagleDealer, as the trusted mobility partner, is positioned to unify these into a single subscription relationship via Drive ID — deepening retention and expanding CLV beyond the vehicle transaction.",
    steps: [
      { title: "Hardware Partner Integration", desc: "EagleDealer partners with home EVSE (Level 2 charger) providers. Installation offered as part of EV vehicle purchase via F&I infrastructure.", tech: ["EVSE Partner API", "F&I Platform"] },
      { title: "Energy Billing Unification", desc: "Home charging usage data streams into Drive ID via EVSE API. Monthly billing unified: vehicle payment, charging cost, service subscription on one statement.", tech: ["Drive ID", "Billing Platform", "Energy API"] },
      { title: "EV Lifecycle Services", desc: "Battery integrity (Pillar 20) and predictive service (Pillar 05) integrated into unified EV ownership view. EagleDealer becomes the one-stop EV lifecycle partner.", tech: ["Pillar 05", "Pillar 20", "Drive ID"] },
    ],
    kpis: [
      { value: "Phase 3", label: "Launch", note: "Selective activation" },
      { value: "CLV+", label: "Household Value", note: "Energy billing deepens retention and recurring revenue" },
    ],
    implementation: {
      phases: [
        { name: "Phase 3 · Launch", timeline: "Months 25–36", items: ["EVSE hardware partner selection", "Energy billing API integration", "Drive ID unified billing statement", "Pillar 20 battery integrity connection"] },
      ],
      dependencies: ["Imperative 4: Drive ID", "Pillar 05: Predictive Service", "Pillar 20: Battery Integrity", "EVSE Partner"],
    },
  },
  {
    id: "18", slug: "fleet-manager", category: "INNOVATION", phase: "PHASE 3",
    label: "Fleet Manager",
    tagline: "SMB household fleet analytics via Drive ID.",
    overview: "Pillar 18 extends the Identity Vault (Pillar 06) concept to small and medium business fleet operators — the contractor with 8 trucks, the landscaper with a van fleet, the small logistics operator. Drive ID provides a fleet management analytics layer: maintenance scheduling, replacement modeling, and wholesale pricing — turning EagleDealer into the SMB fleet lifecycle partner.",
    highlights: [
      { stat: "SMB", label: "Target Segment", desc: "Small/medium business fleet operators (2–50 units)." },
      { stat: "Underserved", label: "Market Position", desc: "Enterprise fleet is served; SMB is largely unaddressed." },
      { stat: "Drive ID", label: "Platform", desc: "Fleet analytics built on the household identity architecture." },
    ],
    problem: "SMB fleet operators manage vehicles manually — spreadsheets, phone reminders, reactive maintenance. They lack the scale for enterprise fleet management software and the resources for a dedicated fleet manager. EagleDealer's Drive ID infrastructure, service network, and inventory depth make it the natural SMB fleet partner.",
    steps: [
      { title: "SMB Fleet Enrollment", desc: "Business registers fleet vehicles under a Drive ID business account. Each vehicle VIN linked. Service history and telematics (if connected) pulled.", tech: ["Drive ID", "Business Account", "Telematics"] },
      { title: "Fleet Analytics Dashboard", desc: "Drive ID-powered dashboard: maintenance schedule by vehicle, replacement timeline, total cost of ownership, upcoming service triggers (Pillar 05).", tech: ["Drive ID", "Analytics", "Pillar 05"] },
      { title: "Automated Lifecycle Actions", desc: "Predictive service outreach, replacement inventory recommendations, and wholesale pricing for aged fleet units — all automated via Drive ID and the unified data estate.", tech: ["Drive ID", "Predictive Service", "Predictive Yield (Pillar 09)"] },
    ],
    kpis: [
      { value: "Phase 3", label: "Launch", note: "After Drive ID household architecture stable" },
      { value: "2–50", label: "Target Fleet Size", note: "SMB operator segment" },
      { value: "CLV+", label: "Value Expansion", note: "Multiple vehicles + services = high household CLV" },
    ],
    implementation: {
      phases: [
        { name: "Phase 3 · Launch", timeline: "Months 25–36", items: ["SMB Drive ID business account type", "Fleet analytics dashboard", "Service integration (Pillar 05)", "Wholesale pricing integration (Pillar 09)"] },
      ],
      dependencies: ["Imperative 4: Drive ID", "Pillar 05: Predictive Service", "Pillar 06: Identity Vault", "Pillar 09: Predictive Yield"],
    },
  },
  {
    id: "19", slug: "autonomous-logistics", category: "INNOVATION", phase: "PHASE 3",
    label: "Autonomous Logistics",
    tagline: "Self-driving inventory transfers across the 300-rooftop network.",
    overview: "Pillar 19 is the long-term evolution of Logistics Dispatch (Pillar 11): AI-dispatched autonomous vehicle transport across EagleDealer's network. As autonomous transfer technology matures, the AI routing logic from Pillar 11 is extended to self-driving transport units — reducing transport cost, eliminating driver dependency, and enabling 24/7 network rebalancing.",
    highlights: [
      { stat: "24/7", label: "Transfer Operations", desc: "No driver scheduling constraints on inventory rebalancing." },
      { stat: "Phase 3", label: "Launch", desc: "Technology-dependent; Pillar 11 AI routing is the foundation." },
      { stat: "Pillar 11", label: "Foundation", desc: "Autonomous logistics runs on Dispatch AI from Pillar 11." },
    ],
    problem: "Vehicle transport between EagleDealer locations is constrained by driver availability and working hours. The AI routing logic of Pillar 11 is only as fast as the transport network can execute. Autonomous transfer vehicles remove the human constraint from the physical logistics layer.",
    steps: [
      { title: "Pillar 11 AI Routing Foundation", desc: "The routing optimization engine from Logistics Dispatch (Pillar 11) provides the dispatch logic that autonomous vehicles will execute.", tech: ["Pillar 11 AI", "Route Optimization"] },
      { title: "AV Transport Integration", desc: "Autonomous transfer vehicle fleet (owned or contracted) integrated with the routing engine. Dispatch orders converted to AV mission commands.", tech: ["AV Fleet API", "Mission Control", "Telematics"] },
      { title: "24/7 Network Rebalancing", desc: "Inventory rebalancing runs continuously — off-peak transfer windows utilized, urgent routing executed without driver scheduling. Predictive Yield (Pillar 09) triggers immediate transfer on demand signal.", tech: ["Pillar 09", "Pillar 11", "AV Fleet"] },
    ],
    kpis: [
      { value: "Phase 3", label: "Launch Timeline", note: "Technology-dependent — AV transfer maturity required" },
      { value: "24/7", label: "Operational Window", note: "Vs. driver-constrained daytime-only transport" },
    ],
    risks: ["Autonomous transfer vehicle technology is not yet commercially scaled for inter-location transport at this range and volume. Timeline is technology-dependent."],
    implementation: {
      phases: [
        { name: "Phase 3 · Pilot", timeline: "Months 25–36", items: ["AV transfer vendor evaluation", "Pilot on 2–3 high-volume hub corridors", "Routing engine integration"] },
      ],
      dependencies: ["Pillar 11: Logistics Dispatch", "Pillar 09: Predictive Yield", "AV Transfer Technology Partner"],
    },
  },
  {
    id: "20", slug: "battery-integrity", category: "INNOVATION", phase: "PHASE 2",
    label: "Battery Integrity",
    tagline: "EV state-of-health appraisals — the CV Appraiser for the battery.",
    overview: "Pillar 20 is the EV-era extension of the CV Appraiser (Pillar 01): AI-driven battery state-of-health assessment that produces a battery integrity score and bindable value adjustment for EV trade-ins. As EV mix grows, battery health is the single most important determinant of used EV value — and the biggest unknown for both buyers and sellers.",
    highlights: [
      { stat: "EV Mix", label: "Growing Rapidly", desc: "Battery health becomes the dominant used-car value driver." },
      { stat: "SOH Score", label: "Battery Output", desc: "State-of-health score + bindable value adjustment." },
      { stat: "Pillar 01+", label: "Extension", desc: "Battery Integrity feeds directly into CV Appraiser output." },
    ],
    problem: "Used EV valuation is broken: buyers fear hidden battery degradation, sellers don't know how to price it, and dealers have no standardized assessment tool. A certified battery integrity score from EagleDealer — backed by real telematics data and Drive ID vehicle history — is a structural trust advantage in the growing used EV market.",
    steps: [
      { title: "Telematics Data Pull", desc: "OEM battery telematics data pulled via connected vehicle API: state-of-health %, charge cycle count, degradation curve, thermal event history. Combined with Drive ID ownership and service records.", tech: ["Telematics API", "Drive ID", "Pillar 05"] },
      { title: "SOH Model Scoring", desc: "ML model generates state-of-health score (0–100) and projects remaining capacity over the next 5 years against OEM warranty benchmarks.", tech: ["Battery SOH Model", "ML", "OEM Warranty Data"] },
      { title: "Value Adjustment Integration", desc: "SOH score feeds into CV Appraiser (Pillar 01) to adjust the bindable offer for EVs. High SOH = premium; degraded SOH = transparent discount with remediation options.", tech: ["CV Appraiser (Pillar 01)", "Appraisal Engine", "Recon Pricing"] },
      { title: "Certified Battery Report", desc: "Buyer-facing battery integrity certificate generated from Drive ID vehicle data. Differentiates EagleDealer CPO EVs from private party and auction alternatives.", tech: ["Drive ID", "CPO Certification", "Customer Portal"] },
    ],
    kpis: [
      { value: "Phase 2", label: "Launch", note: "Earlier than other Innovation pillars — EV growth urgency" },
      { value: "0–100", label: "SOH Score Range", note: "Standardized battery state-of-health output" },
      { value: "CPO+", label: "Certified EV Premium", note: "Battery certification supports premium CPO pricing" },
    ],
    implementation: {
      phases: [
        { name: "Phase 2 · Build", timeline: "Months 13–24", items: ["OEM battery telematics API integrations (top 5 EV brands)", "SOH ML model training", "CV Appraiser integration", "CPO certificate generation"] },
        { name: "Phase 3 · Scale", timeline: "Months 25–36", items: ["Full EV fleet coverage", "Circular Marketplace (Pillar 15) battery value integration", "Home Charging (Pillar 17) SOH monitoring integration"] },
      ],
      dependencies: ["Pillar 01: CV Appraiser", "Pillar 05: Predictive Service (telematics)", "Imperative 4: Drive ID", "OEM Battery Telematics APIs"],
    },
  },
];

export function getPillarBySlug(slug) {
  return PILLARS_DATA.find((p) => p.slug === slug);
}
