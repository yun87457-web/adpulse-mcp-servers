# Ashby Jobs Scraper & Global API (v2.0)

![Ours - Ashby Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/ashby-jobs-v20-comparison.png)

**Zero-browser Go Ashby jobs scraper, 66,976-job global search index across 3,771 live verified Ashby boards (refreshed every 2 hours), and Streamable HTTP + `npx` MCP server — with 128 MB uncapped board streaming (OpenAI 878 jobs in 0.86s), dual-layer multi-tier USD salaries + Notion/Cohere JD recovery, OpenAI Hybrid false-remote accuracy, GraphQL application form schemas (`includeQuestions: true`), recursive `/teams` & `/departments` org trees, single-job `?ashby_jid=` resolution (`$0 closed_job`), 614 YC startups, 1,289 official LinkedIn pages, 19 verified SEC NYSE/Nasdaq tickers, and Cross-ATS fallback.**

- **[Run Ashby Jobs Scraper on Apify Store](https://apify.com/spiky_closet/ashby-jobs-scraper)** — **$1.00 / 1K jobs** ($0.70 Gold+ · **$0 start fee** · **1-job minimum** · filtered-out, unchanged delta & closed rows cost **$0**). Free Apify accounts include $5/month credit (**up to 5,000 free jobs/month**).
- **[Search 3,683 Public Ashby Boards in the Free Coverage Checker](https://yun87457-web.github.io/ashby-jobs-scraper-mcp/)** — instant typeahead across verified employers, 614 Y Combinator startups, SEC tickers, and official LinkedIn pages.
- **npm (`stdio` MCP):** `npx -y ashby-jobs-scraper-mcp`
- **Remote Streamable HTTP MCP:** `https://spiky-closet--ashby-jobs-scraper.apify.actor/mcp`

---

## Copy-Paste AI Prompts (Claude Code, Cursor, Codex, VS Code, ChatGPT)

Paste either prompt directly into your coding assistant to wire this API in one shot:

### Prompt 1: MCP Integration (Claude Code / Cursor / Codex / VS Code)

```text
Integrate the Ashby Jobs Scraper MCP server (https://apify.com/spiky_closet/ashby-jobs-scraper) into this project. Use either Streamable HTTP at https://spiky-closet--ashby-jobs-scraper.apify.actor/mcp with header "Authorization: Bearer ${APIFY_TOKEN}" or stdio via "npx -y ashby-jobs-scraper-mcp" with env APIFY_TOKEN. Wire its three tools: search_ashby_jobs (direct company scrapes by name/domain/slug/URL, single-job ?ashby_jid= or slug:uuid lookups, recursive teams/departments org trees, or global search across 3,771 live Ashby boards and 66,976 hydrated jobs with searchAllCompanies=true, dual-layer multi-tier USD salaries + equity/bonus/commission signals, OpenAI Hybrid accuracy, GraphQL application form questions, 614 YC startups, official companyLinkedInUrl, SEC tickers, and Cross-ATS fallback), resolve_ashby_company (resolves any company to its live Ashby board slug, open job count, official website/LinkedIn URL, YC batch, and SEC ticker), and get_ashby_hiring_signals (1-row-per-company hiring velocity, median USD pay, equity share, and top tech stack). Read APIFY_TOKEN from environment variables and never hardcode secrets.
```

### Prompt 2: Standby REST & Apify Batch Integration (Python / Node / Lovable / n8n)

```text
Add Ashby job search and hiring intelligence using Ashby Jobs Scraper (https://apify.com/spiky_closet/ashby-jobs-scraper). For real-time lookups call Standby REST endpoints with "Authorization: Bearer ${APIFY_TOKEN}" at https://spiky-closet--ashby-jobs-scraper.apify.actor/jobs (POST JSON with companies, companySlugs, jobIds, or searchAllCompanies:true, titleKeywords, keywords, descriptionSearch, descriptionExclude, locations, remoteOnly, minSalaryUsd, hasEquity, mustMentionTech, ycOnly, publicOnly, includeQuestions, descriptionType, maxItems), /detect?company=OpenAI, /teams?company=linear, /departments?company=openai, and /screen (POST JSON for 1-row-per-company hiring summaries). For scheduled batch scraping or uncapped full-board pulls invoke Apify Actor spiky_closet/ashby-jobs-scraper with optional onlyNewOrChanged:true for stateful delta monitoring plus $0 closed_job notices.
```

---

## Why Engineers Switch to Ours - Ashby Jobs Scraper v2.0

1. **Zero-Browser Speed on 256 MB RAM:** Compiled static Go binary — pulls all **878 OpenAI jobs (15.17 MB JSON)** in **0.86s**, all **659 Ramp + Harvey + Perplexity jobs** in **0.41s**, and all **174 Notion jobs** in **0.28s** via a 128 MB streaming JSON decoder with zero headless browsers and zero truncation.
2. **Global Search Across 3,771 Live Ashby Boards (66,976 Hydrated Jobs, Refreshed Every 2 Hours):** Set `searchAllCompanies: true` to search across **3,771 live Ashby employers** with **32,874 salaried roles (49.1%)**, 135+ JD tech tags, hit-density `descriptionSearch` (**0.38s**), whole-word `descriptionExclude`, and `descriptionType: "markdown"` in **~0.57s**.
3. **Dual-Layer Compensation Engine (30 FX + Notion/Cohere JD Recovery):** Layer 1 parses multi-tier `compensationTiers[]` into `payRanges[]`, separates `hourlyMin`/`hourlyMax`, detects equity (`cash_value` / `percentage` / `both`), bonus, and commission, and preserves unmapped ISO-3 codes like Harvey's `MXV` untouched. Layer 2 deterministically recovers hidden JD salaries for companies with empty structured tiers (**131 Notion roles** and **4 Cohere CAD/hr roles** with **0** stipend/quota/funding false positives).
4. **OpenAI Hybrid False-Remote Fix (`0%` False Remote):** Live Ashby boards like OpenAI frequently return `workplaceType: "Hybrid"` alongside `isRemote: true`. Our canonical resolver prioritizes `workplaceType` and blocks technical prose (`"hybrid cloud"`, `"hybrid search"`), returning an exact **649 Hybrid / 35 Remote** split on OpenAI (`0` hybrid jobs leaking into `remoteOnly: true`).
5. **GraphQL Application Form Questions (`includeQuestions: true`):** Hydrates complete `applicationQuestions[]` and `surveyForms[]` schemas strictly post-filter (**10/10 Linear forms in 0.79s**, **0** GraphQL calls on filtered-out roles, run-wide abuse cap).
6. **Single-Job UUID & Custom `?ashby_jid=` Lookups (`$0 closed_job`):** Supports `openai:<uuid>`, `ashby:openai:<uuid>`, `jobs.ashbyhq.com/{slug}/{uuid}`, and custom company portals like `https://linear.app/careers?ashby_jid=<uuid>`. Closed postings emit a clean `$0` `closed_job` (`status: "not_found"`) record with exit code `0` (competitors bill on dead links).
7. **Recursive `/teams` & `/departments` Org Trees:** Streams Ashby's GraphQL team hierarchy with cycle-guarded recursive subtree open-job rollups (**88 OpenAI teams**, **32 OpenAI departments**, **10 Linear teams** in **0.07s**) plus automatic single-download REST fallback (`fallback: "rest"`).
8. **614 Y Combinator Startups, 1,289 Official LinkedIn Pages & 19 SEC Tickers ($0 Included):** Clean-room attributed **1,980 verified domains** (`86.6%` job-weighted), **1,289 official LinkedIn URLs** (`60.5%` job-weighted, `0` vendor-footer or cross-board collisions), **2,298 industry classifications** (`80.5%` job-weighted), **614 YC startups** (`ycOnly` / `ycBatches`), and **19 verified NYSE/Nasdaq public issuers** (`SNOW`, `PATH`, `TTAN`, `LMND`, `NTGR`, `MQ`, `NRDS`, etc.).
9. **Zero-Drift Stateful Delta Monitoring (`onlyNewOrChanged: true`):** Unified 10-field version hash across Direct live scrapes and Global R2 shards (verified **0 hash mismatches** across all **66,976** live shard records) emits strictly new/changed postings plus verified `$0 closed_job` notices.
10. **Deterministic 7-Country Geography & Cross-ATS Fallback:** Verified **0% geo false positives** across `US`, `UK`, `Germany`, `Canada`, `Australia`, `France`, and `Netherlands` (`Paris, TX` excluded from France; `Melbourne, FL` excluded from Australia), plus seamless 13-ATS fallback for non-Ashby targets like `Stripe` (Greenhouse) and `NVIDIA` (Workday) — or set `ashbyOnly: true` to reject non-Ashby boards at `$0`.

---

## Ready-to-Run Input Examples

### 1. Global Search Across 3,771 Live Ashby Boards (No Companies Required)

```json
{
  "searchAllCompanies": true,
  "remoteOnly": true,
  "minSalaryUsd": 150000,
  "hasEquity": true,
  "mustMentionTech": ["Python"],
  "descriptionType": "markdown",
  "includeDescription": true,
  "maxItems": 25
}
```

### 2. Uncapped Direct Company Pull (Dual-Layer Pay + LinkedIn + Questions)

```json
{
  "companySlugs": ["openai", "ramp", "linear", "notion"],
  "maxJobsPerCompany": 10,
  "includeQuestions": true,
  "descriptionType": "markdown"
}
```

### 3. Single-Job Lookup (`slug:uuid` & Custom `?ashby_jid=` Portal URLs)

```json
{
  "jobIds": [
    "openai:123e4567-e89b-12d3-a456-426614174000",
    "https://linear.app/careers?ashby_jid=123e4567-e89b-12d3-a456-426614174000"
  ],
  "includeQuestions": true,
  "descriptionType": "markdown"
}
```

### 4. Global Y Combinator Startup Hiring Signals (614 YC Boards, 1 Row per Company)

```json
{
  "searchAllCompanies": true,
  "ycOnly": true,
  "mode": "summary",
  "maxItems": 25
}
```

### 5. Hierarchical Org Trees (`teams` & `departments`)

```json
{
  "companySlugs": ["openai", "linear"],
  "mode": "teams"
}
```

### 6. Incremental Change Monitor (`onlyNewOrChanged` + `$0 closed_job`)

```json
{
  "companySlugs": ["openai", "ramp", "PostHog"],
  "onlyNewOrChanged": true,
  "stateKey": "ashby-daily-watch"
}
```

---

## Standby REST & Streamable HTTP MCP Endpoints

Base URL: `https://spiky-closet--ashby-jobs-scraper.apify.actor`

| Method & Path | Purpose |
|---|---|
| `POST /mcp` | Native Streamable HTTP MCP JSON-RPC 2.0 (`search_ashby_jobs`, `resolve_ashby_company`, `get_ashby_hiring_signals`) |
| `GET/POST /jobs` | Direct, single-job (`jobIds`), or global (`searchAllCompanies=true`) search |
| `GET /detect?company=OpenAI` | Resolve company to live Ashby slug + website + LinkedIn + YC/SEC metadata |
| `POST /screen` | 1-row-per-company hiring-signal summaries (direct or global) |
| `GET/POST /teams?company=linear` | Recursive hierarchical Ashby teams tree (`directOpenJobsCount` + subtree `openJobsCount`) |
| `GET/POST /departments?company=openai` | Top-level Ashby departments tree with recursive counts |
| `GET /healthz` | Health check |

> Independent tool, not affiliated with Ashby, Inc. or any listed employer.
