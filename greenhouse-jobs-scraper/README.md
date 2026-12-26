# Greenhouse Jobs Scraper & Global API (v2.0)

![Ours - Greenhouse Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/greenhouse-jobs-v20-comparison.png)

**Zero-browser Go Greenhouse jobs scraper, 191,214-job global search index across 5,642 live US & EU boards (refreshed every 2 hours), and Streamable HTTP + `npx` MCP server — with uncapped single-GET board pulls, multi-zone `pay_input_ranges`, typed `metadata`, full application form questions (`?questions=true`), single-job `?gh_jid=` resolution, 29 MB `/offices` streaming, official company LinkedIn URLs, YC/SEC/Wikidata firmographics, and Cross-ATS fallback.**

- **[Run Greenhouse Jobs Scraper on Apify Store](https://apify.com/spiky_closet/greenhouse-jobs-scraper)** — **$1.00 / 1K jobs** ($0.70 Gold+ · **$0 start fee** · **1-job minimum** · filtered-out & closed rows cost **$0**). Free Apify accounts include $5/month credit (**up to 5,000 free jobs/month**).
- **[Search 5,642 Live Greenhouse Boards in the Free Coverage Checker](https://yun87457-web.github.io/greenhouse-jobs-scraper-mcp/)** — instant typeahead across all verified employers, YC batches, SEC tickers, and official LinkedIn pages.
- **npm (`stdio` MCP):** `npx -y greenhouse-jobs-scraper-mcp`
- **Remote Streamable HTTP MCP:** `https://spiky-closet--greenhouse-jobs-scraper.apify.actor/mcp`

---

## Copy-Paste AI Prompts (Claude Code, Cursor, Codex, VS Code, ChatGPT)

Paste either prompt directly into your coding assistant to wire this API in one shot:

### Prompt 1: MCP Integration (Claude Code / Cursor / Codex / VS Code)

```text
Integrate the Greenhouse Jobs Scraper MCP server (https://apify.com/spiky_closet/greenhouse-jobs-scraper) into this project. Use either Streamable HTTP at https://spiky-closet--greenhouse-jobs-scraper.apify.actor/mcp with header "Authorization: Bearer ${APIFY_TOKEN}" or stdio via "npx -y greenhouse-jobs-scraper-mcp" with env APIFY_TOKEN. Wire its three tools: search_greenhouse_jobs (direct company scrapes by name/domain/slug/URL, single-job ?gh_jid= lookups, departments/offices org trees, or global search across 5,642 live US & EU boards and 191,214 hydrated jobs with searchAllCompanies=true, multi-zone USD salaries, 135+ JD tech tags, official companyLinkedInUrl, YC/SEC/Wikidata metadata, and Cross-ATS fallback), resolve_greenhouse_company (resolves any company to its Greenhouse board slug, open job count, official LinkedIn URL, and YC/SEC/Wikidata firmographics), and get_greenhouse_hiring_signals (1-row-per-company hiring velocity, median USD pay, and top tech stack). Read APIFY_TOKEN from environment variables and never hardcode secrets.
```

### Prompt 2: Standby REST & Apify Batch Integration (Python / Node / Lovable / n8n)

```text
Add Greenhouse job search and hiring intelligence using Greenhouse Jobs Scraper (https://apify.com/spiky_closet/greenhouse-jobs-scraper). For real-time lookups call Standby REST endpoints with "Authorization: Bearer ${APIFY_TOKEN}" at https://spiky-closet--greenhouse-jobs-scraper.apify.actor/jobs (POST JSON with companies, companySlugs, jobIds, or searchAllCompanies:true, titleKeywords, keywords, descriptionSearch, locations, minSalaryUsd, mustMentionTech, ycOnly, publicOnly, includeQuestions, descriptionType, maxItems), /detect?company=Anthropic, /departments?company=Anthropic, /offices?company=Stripe, and /screen (POST JSON for 1-row-per-company hiring summaries). For scheduled batch scraping or uncapped full-board pulls invoke Apify Actor spiky_closet/greenhouse-jobs-scraper with optional onlyNewOrChanged:true for stateful delta monitoring plus $0 closed_job notices.
```

---

## Why Engineers Switch to Ours - Greenhouse Jobs Scraper v2.0

1. **Zero-Browser Speed on 256 MB RAM:** Compiled static Go binary — pulls all **736 Anthropic jobs** in **2.0s**, all **721 Stripe jobs** in **0.9s**, all **937 Robinhood + Databricks jobs** in **1.2s**, handles 46 MB mega-boards like **SpaceX (3,636 jobs)** and **Anduril (2,649 jobs)** via a 128 MB streaming decoder, and streams Stripe's **28.99 MB `/offices`** tree in **1.3s** (`< 4 MB` RAM) without Chromium or Playwright.
2. **Global Search Across 5,642 Live US & EU Boards (191,214 Hydrated Jobs, Refreshed Every 2 Hours):** Set `searchAllCompanies: true` to search across **5,642 live Greenhouse employers** with **91,699 salaried roles (48.0%)**, 135+ JD tech tags, full `descriptionSearch`, `excludeCompanies`, `descriptionType: "markdown"`, and zero-byte `HEAD` live 404 verification in **~1.3s**.
3. **Official Company LinkedIn, YC & SEC EDGAR Firmographics ($0 Included):** Clean-room attributed **3,026 verified domains** (67.0% job-weighted), **1,956 official LinkedIn company URLs** (`companyLinkedInUrl` / `linkedInUrl`, 47.0% job-weighted, 0% vendor-footer contamination), **85.8% job-level industry coverage**, **212 Y Combinator startups** (`ycOnly` / `ycBatches`), and **319 SEC EDGAR public companies** (`100%` NYSE/Nasdaq/TXSE exchange-verified).
4. **Structured Multi-Zone `pay_input_ranges` & 29-Currency FX:** Preserves every geographic pay zone (`payRanges[]`), separates base vs OTE vs hourly (`$39–$46/hr` Coinbase fallback with **0 misclassified annual bugs** -> **95.8% salary coverage**), converts 29 currencies to annualized USD without coercing unknown ISO codes to USD, and never blends incompatible zones.
5. **Full Application Form Questions (`?questions=true`):** Set `includeQuestions: true` to hydrate complete `applicationQuestions[]`, `locationQuestions[]`, and EEO `compliance[]` schemas on matched jobs only (**0 extra requests on filtered-out roles**).
6. **Single-Job Lookups (`?gh_jid=` & `slug:jobId`):** Resolve both direct `stripe:8332467` IDs and custom careers `?gh_jid=` URLs (such as `sumup.com/careers/positions/...?gh_jid=...`). Closed 404 roles emit a clean `$0` `closed_job` (`status: "not_found"`) record with exit code `0`.
7. **Board Structure Modes (`departments` & `offices`):** Stream live `/departments` and `/offices` trees (including massive 29 MB payloads like Stripe `/offices`) at `1 × company-summary` per board.
8. **Deterministic Zero-FP Geography Disambiguation:** Tested across 7 countries (`US`, `UK`, `Canada`, `Germany`, `Australia`, `France`, `Netherlands`) with **0% false positives** (`Ontario, CA` -> `US`, `Melbourne, FL` -> `US`, `Albuquerque, New Mexico` -> `US`, `Indianapolis, IN` -> `US`).
9. **Stateful Delta Monitoring (`onlyNewOrChanged: true`):** Tracks per-job version hashes (`updatedAt|title|location|salaryMin|salaryMax`) to emit only newly posted or modified roles plus accurate `$0 closed_job` notices.
10. **Keyless Cross-ATS Fallback (+ Strict `greenhouseOnly: true`):** Non-Greenhouse targets like `NVIDIA` (Workday), `Ramp` (Ashby), or `Palantir` (Lever) seamlessly resolve with `fallbackAts: true` — or set `greenhouseOnly: true` to strictly reject non-Greenhouse boards at `$0`.

---

## Ready-to-Run Input Examples

### 1. Global Search Across 5,642 Live Greenhouse Boards (No Companies Required)

```json
{
  "searchAllCompanies": true,
  "minSalaryUsd": 150000,
  "mustMentionTech": ["Python"],
  "seniorities": ["senior", "staff_principal"],
  "excludeCompanies": ["stripe"],
  "descriptionType": "markdown",
  "includeDescription": true,
  "maxItems": 25
}
```

### 2. Uncapped Direct Company Pull (Salaries + LinkedIn + Metadata + Questions)

```json
{
  "companySlugs": ["anthropic", "stripe", "coinbase", "databricks"],
  "maxJobsPerCompany": 10,
  "includeQuestions": true,
  "descriptionType": "markdown"
}
```

### 3. Single-Job Lookup (`slug:jobId` & Custom `?gh_jid=` URLs)

```json
{
  "jobIds": [
    "stripe:8332467",
    "https://sumup.com/careers/positions/8388078002?gh_jid=8388078002"
  ],
  "includeQuestions": true,
  "descriptionType": "markdown"
}
```

### 4. Global Y Combinator Hiring Intelligence Summary (1 Row per Company)

```json
{
  "searchAllCompanies": true,
  "ycOnly": true,
  "mode": "summary",
  "maxItems": 25
}
```

### 5. Live Board Org Trees (`departments` & `offices`)

```json
{
  "companySlugs": ["stripe", "anthropic"],
  "mode": "offices"
}
```

### 6. Incremental Change Monitor (`onlyNewOrChanged` + `$0 closed_job`)

```json
{
  "companySlugs": ["anthropic", "stripe", "robinhood"],
  "onlyNewOrChanged": true,
  "stateKey": "greenhouse-daily-watch"
}
```

---

## Standby REST & Streamable HTTP MCP Endpoints

Base URL: `https://spiky-closet--greenhouse-jobs-scraper.apify.actor`

| Method & Path | Purpose |
|---|---|
| `POST /mcp` | Native Streamable HTTP MCP JSON-RPC 2.0 (`search_greenhouse_jobs`, `resolve_greenhouse_company`, `get_greenhouse_hiring_signals`) |
| `GET/POST /jobs` | Direct, single-job (`jobIds`), or global (`searchAllCompanies=true`) search |
| `GET /detect?company=Anthropic` | Resolve company to Greenhouse board slug + official LinkedIn + YC/SEC/Wikidata metadata |
| `POST /screen` | 1-row-per-company hiring-signal summaries (direct or global) |
| `GET/POST /departments?company=Anthropic` | Live board departments tree |
| `GET/POST /offices?company=Stripe` | Live board offices tree (handles 29 MB Stripe `/offices` cleanly) |
| `GET /healthz` | Health check |
