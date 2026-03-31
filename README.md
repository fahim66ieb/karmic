# Meridian — Investment Intelligence

Institutional-grade investment research agent powered by Claude. Covers tech analysis, benchmarking, competitive intelligence, and financial modeling.

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Add your API key
```bash
cp .env.local.example .env.local
```
Edit `.env.local` and paste your key from [console.anthropic.com](https://console.anthropic.com):
```
ANTHROPIC_API_KEY=sk-ant-...
```

### 3. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

---

## Deploy to Vercel (recommended)

### Option A — GitHub (auto-deploy on push)
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo
3. In **Environment Variables**, add `ANTHROPIC_API_KEY`
4. Click **Deploy**

### Option B — Vercel CLI
```bash
npm i -g vercel
vercel
```
When prompted, add your environment variable:
```bash
vercel env add ANTHROPIC_API_KEY
```
Then redeploy:
```bash
vercel --prod
```

---

## Project Structure

```
meridian/
├── src/
│   └── app/
│       ├── api/
│       │   └── research/
│       │       └── route.js          # Secure API proxy (key stays server-side)
│       ├── components/
│       │   └── MeridianAgent.js      # Main UI component
│       ├── layout.js
│       └── page.js
├── .env.local                        # Your API key — never commit this
├── .gitignore
├── next.config.js
└── package.json
```

### How the API proxy works

The browser calls `/api/research` → Next.js edge function attaches your secret key → forwards to Anthropic. Your key is **never exposed** to the client.

---

## Research Modes

| Mode | Focus |
|------|-------|
| Full Analysis | Comprehensive multi-domain deep dive |
| Tech Research | Architecture, moat, engineering quality signals |
| Benchmarking | Unit economics, KPIs vs. industry peers |
| Competitive | Porter's Five Forces, positioning, switching costs |
| Financial Model | DCF, scenario analysis, comps, LBO |

---

## Other Deployment Options

**Netlify**
```bash
npm run build
# Drag the .next folder to netlify.com/drop
# Or: npm i -g netlify-cli && netlify deploy
```

**Cloudflare Pages**  
Connect your GitHub repo at [pages.cloudflare.com](https://pages.cloudflare.com). Build command: `npm run build`. Output: `.next`.

---

## Customization

- **System prompt**: Edit `SYSTEM_PROMPT` in `src/app/components/MeridianAgent.js`
- **Research modes**: Edit the `RESEARCH_MODES` array
- **Model**: Change `claude-sonnet-4-20250514` in the same file
- **Web search**: Remove the `tools` array in the fetch call to disable it
 
