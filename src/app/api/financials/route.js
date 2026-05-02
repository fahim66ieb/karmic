export const runtime = "nodejs";

export async function POST(request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: { message: "ANTHROPIC_API_KEY is not set." } },
      { status: 500 }
    );
  }

  const { ticker, company } = await request.json();

  const prompt = `You are a financial data provider. Return a JSON object with real financial data for ${company} (ticker: ${ticker}).

Return ONLY valid JSON, no markdown, no explanation. Use this exact structure:

{
  "company": "Full Company Name",
  "ticker": "TICKER",
  "exchange": "NASDAQ",
  "sector": "Technology",
  "industry": "Software",
  "description": "2 sentence company description",
  "price": 150.25,
  "change": 2.35,
  "changePct": 1.59,
  "marketCap": "2.45T",
  "enterpriseValue": "2.51T",
  "week52High": 199.62,
  "week52Low": 124.17,
  "avgVolume": "58.3M",
  "ratios": {
    "peRatio": 28.5,
    "forwardPE": 24.2,
    "evEbitda": 21.3,
    "evRevenue": 6.8,
    "priceBook": 8.2,
    "priceSales": 6.9,
    "debtEquity": 1.2,
    "currentRatio": 1.07,
    "roe": 147.9,
    "roa": 22.6,
    "grossMargin": 46.2,
    "operatingMargin": 29.8,
    "netMargin": 25.3,
    "revenueGrowthYoy": 8.1,
    "epsGrowthYoy": 13.2
  },
  "incomeStatement": {
    "years": ["2021", "2022", "2023", "2024"],
    "revenue": [365817, 394328, 383285, 391035],
    "grossProfit": [152836, 170782, 169148, 180683],
    "operatingIncome": [108949, 119437, 114301, 123216],
    "netIncome": [94680, 99803, 96995, 93736],
    "eps": [5.61, 6.15, 6.16, 6.08],
    "ebitda": [120233, 130541, 125820, 134661]
  },
  "balanceSheet": {
    "years": ["2021", "2022", "2023", "2024"],
    "totalAssets": [351002, 352755, 352583, 364980],
    "totalLiabilities": [287912, 302083, 290437, 308030],
    "totalEquity": [63090, 50672, 62146, 56950],
    "cash": [62639, 48304, 61555, 65171],
    "totalDebt": [136522, 132480, 123930, 119570],
    "netDebt": [73883, 84176, 62375, 54399]
  },
  "cashFlow": {
    "years": ["2021", "2022", "2023", "2024"],
    "operatingCashFlow": [104038, 122151, 110543, 118254],
    "capex": [-11085, -10708, -10959, -9447],
    "freeCashFlow": [92953, 111443, 99584, 108807],
    "dividendsPaid": [-14467, -14841, -15025, -15234]
  },
  "priceHistory": [
    { "month": "Jan", "price": 145.2 },
    { "month": "Feb", "price": 151.8 },
    { "month": "Mar", "price": 148.5 },
    { "month": "Apr", "price": 155.3 },
    { "month": "May", "price": 160.1 },
    { "month": "Jun", "price": 158.7 },
    { "month": "Jul", "price": 163.5 },
    { "month": "Aug", "price": 169.2 },
    { "month": "Sep", "price": 162.4 },
    { "month": "Oct", "price": 166.8 },
    { "month": "Nov", "price": 172.3 },
    { "month": "Dec", "price": 175.6 }
  ],
  "analysts": {
    "buy": 28,
    "hold": 12,
    "sell": 4,
    "targetPrice": 195.50,
    "upside": 15.2
  }
}

Use real approximate figures from your training data. All monetary values in millions USD unless otherwise noted. Return ONLY the JSON object.`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await res.json();
  if (data.error) return Response.json({ error: data.error }, { status: 500 });

  try {
    const text = data.content[0].text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(text);
    return Response.json(parsed);
  } catch {
    return Response.json({ error: { message: "Failed to parse financial data" } }, { status: 500 });
  }
}
