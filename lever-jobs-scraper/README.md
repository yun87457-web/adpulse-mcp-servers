# Lever Jobs Scraper & Global API (v2.0 — US + EU)

![Ours - Lever Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/lever-jobs-v20-comparison.png)

**Zero-browser Go Lever jobs scraper, 61,708-job global search index across 1,663 live verified US & EU Lever boards (1,591 US + 72 EU, refreshed every 2 hours), and Streamable HTTP + `npx` MCP server — with 128 MB uncapped streaming (Veeva's 11.93 MB board / 869 jobs in 2.24s), native `api.eu.lever.co` support, dual-layer 7-interval USD salaries + Palantir JD recovery (76.2%), `/apply` application form schemas (`includeQuestions: true`), `/teams`, `/departments` & `/locations` endpoints, single-job UUID lookups (`$0 closed_job`), 1,468 official domains, 1,000 LinkedIn pages, 89 YC startups, 20 verified SEC NYSE/Nasdaq tickers, and Cross-ATS fallback.**

- **[Run Lever Jobs Scraper on Apify Store](https://apify.com/spiky_closet/lever-jobs-scraper)** — **$1.00 / 1K jobs** ($0.70 Gold+ · **$0 start fee** · **1-job minimum** · filtered-out, unchanged delta & closed rows cost **$0**). Free Apify accounts include $5/month credit (**up to 5,000 free jobs/month**).
- **[Search 1,663 Live US & EU Lever Boards in the Free Coverage Checker](https://yun87457-web.github.io/lever-jobs-scraper-mcp/)** — instant typeahead across verified employers, EU vs US cluster badges, 89 Y Combinator startups, 20 SEC tickers, and 1,000 official LinkedIn pages.
- **npm (`stdio` MCP):** `npx -y lever-jobs-scraper-mcp`
- **Remote Streamable HTTP MCP:** `https://spiky-closet--lever-jobs-scraper.apify.actor/mcp`

---

## Copy-Paste AI Prompts (Claude Code, Cursor, Codex, VS Code, ChatGPT)

### Prompt 1: MCP Integration (Claude Code / Cursor / Codex / VS Code)

```text
Integrate the Lever Jobs Scraper MCP server (https://apify.com/spiky_closet/lever-jobs-scraper) into this project. Use either Streamable HTTP at https://spiky-closet--lever-jobs-scraper.apify.actor/mcp with header "Authorization: Bearer ${APIFY_TOKEN}" or stdio via "npx -y lever-jobs-scraper-mcp" with env APIFY_TOKEN. Wire its three tools: search_lever_jobs (direct US & EU company scrapes by name/domain/slug/eu:{slug}/URL, single-job UUID lookups, or global search across 1,663 live US+EU Lever boards and 61,708 hydrated jobs with searchAllCompanies=true, boardRegion=us|eu, dual-layer 7-interval USD salaries + equity/bonus/commission signals, /apply form questions, 1,000 official companyLinkedInUrl pages, 89 YC startups, 20 SEC tickers, and Cross-ATS fallback), resolve_lever_company (resolves any company to its live US or EU Lever board slug, boardRegion, open job count, official website/LinkedIn URL, YC batch, and SEC ticker), and get_lever_hiring_signals (1-row-per-company hiring velocity, median USD pay, equity share, and top tech stack). Read APIFY_TOKEN from environment variables and never hardcode secrets.
```

### Prompt 2: Standby REST & Apify Batch Integration (Python / Node / Lovable / n8n)

```text
Add Lever job search and hiring intelligence using Lever Jobs Scraper (https://apify.com/spiky_closet/lever-jobs-scraper). For real-time lookups call Standby REST endpoints with "Authorization: Bearer ${APIFY_TOKEN}" at https://spiky-closet--lever-jobs-scraper.apify.actor/jobs (POST JSON with companies, companySlugs, jobIds, or searchAllCompanies:true, boardRegion:"all"|"us"|"eu", titleKeywords, keywords, descriptionSearch, locations, remoteOnly, commitments, teams, departments, minSalaryUsd, hasEquity, mustMentionTech, ycOnly, publicOnly, includeQuestions, descriptionType, maxItems), /detect?company=Palantir, /teams?company=palantir, /departments?company=zoox, /locations?company=zoox, and /screen (POST JSON for 1-row-per-company hiring summaries). For scheduled batch scraping or uncapped full-board pulls invoke Apify Actor spiky_closet/lever-jobs-scraper with optional onlyNewOrChanged:true for stateful delta monitoring plus $0 closed_job notices.
```

---

## Why Engineers Switch to Ours - Lever Jobs Scraper v2.0

1. **Native US + EU Lever Dual-Cluster Engine (`api.lever.co` + `api.eu.lever.co`):** Most Lever scrapers hardcode `api.lever.co` and silently fail on EU GDPR-hosted boards (`jobs.eu.lever.co`). We resolve, probe, and index **1,591 US + 72 EU** live boards cleanly with unified `us_{slug}` / `eu_{slug}` isolation and zero cross-cluster collisions.
2. **Uncapped 128 MB Streaming on 256 MB RAM:** Compiled static Go binary streams massive boards like **Veeva Systems (`11.93 MB` JSON, 869 jobs in `2.24s`)** token-by-token without headless browsers, OOM crashes, or silent truncation.
3. **Global Search Across 1,663 Live Lever Boards (61,708 Hydrated Jobs, 2h Refresh):** Set `searchAllCompanies: true` to search across **61,708 100%-hydrated roles** (**25,058 salaried**, `40.6%`) with `boardRegion: "us"|"eu"` (`0.05s`), `$150K+` remote search (`0.03s`), 135+ JD tech tags, hit-density `descriptionSearch` (`0.91s`), whole-word `excludeKeywords`, and `descriptionType: "markdown"`.
4. **Dual-Layer 7-Interval Compensation Engine + Palantir JD Recovery:** Layer 1 handles all 7 Lever `salaryRange.interval` enums (`per-year-salary`, `per-hour-wage`, `per-month-salary`, `per-week-wage`, `per-day-wage`, `bi-weekly-wage`, non-annualized `one-time`) across 30 FX rates, separates `hourlyMin`/`hourlyMax`, and catches `"Amazon Restricted Stock"` / `"stock grant"` equity signals while excluding DEI boilerplate. Layer 2 recovers hidden JD salaries for companies with empty `salaryRange` (**240/315 Palantir roles = `76.2%` in `1.25s`**) with zero stipend/funding false positives.
5. **Zero-Duplication Descriptions & Structured `descriptionSections[]`:** Lever's API repeats `openingPlain` inside `descriptionPlain` and stores requirements in `lists[]`. We deduplicate `opening` + `descriptionBody` + `lists[]` + `additional` into clean plain text, sanitized HTML, and Markdown plus `descriptionSections[]`.
6. **Live `/apply` Application Form Parser (`includeQuestions: true`):** Extracts standard fields, Lever's embedded `baseTemplate` custom questions, and EEO compliance sections strictly post-filter (`0` fetches on filtered-out rows, skips bloated `>30`-option country/school `<select>` menus, enforces host-pinned SSRF protection).
7. **Live `/teams`, `/departments` & `/locations` Board Structure Modes:** Inspect any US or EU Lever board's live team, department, or location distribution with open, remote, and salaried role counts (`1 × company-summary` per board).
8. **Single-Job UUID Lookups (`$0 closed_job`):** Fetch `zoox:<uuid>`, `eu:<slug>:<uuid>`, `lever:eu:<slug>:<uuid>`, or full US/EU Lever posting URLs directly. Closed postings return a clean `$0` `closed_job` (`status: "closed"`) record with exit code `0`.
9. **1,468 Official Domains, 1,000 LinkedIn Pages, 89 YC Startups & 20 SEC Tickers ($0 Included):** Clean-room attributed company metadata including `PLTR`, `VEEV`, `MBLY`, `ELF`, `CLSK`, `GRAL`, `WLTH`, `WT`, and more.
10. **Zero-Drift Stateful Delta Monitoring (`onlyNewOrChanged: true`) & Cross-ATS Fallback:** Unified Direct == Global version hash emits strictly new/changed postings plus verified `$0 closed_job` notices, and transparently falls back across 13 ATS platforms (or set `leverOnly: true` for strict `$0` rejection).

---

## Ready-to-Run Input Examples

### 1. Global Search Across 1,663 US & EU Lever Boards (No Companies Required)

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

### 2. Uncapped Direct Company Pull (Dual-Layer Pay + `/apply` Questions + LinkedIn)

```json
{
  "companySlugs": ["zoox", "matchgroup", "palantir", "veeva"],
  "maxJobsPerCompany": 10,
  "includeQuestions": true,
  "descriptionType": "markdown"
}
```

### 3. EU-Hosted Lever Boards (`api.eu.lever.co`)

```json
{
  "searchAllCompanies": true,
  "boardRegion": "eu",
  "locations": ["EU"],
  "includeDescription": false,
  "maxItems": 25
}
```

### 4. Single-Job UUID Lookup (`$0 closed_job` on 404)

```json
{
  "jobIds": [
    "zoox:123e4567-e89b-12d3-a456-426614174000",
    "eu:aavelabs:123e4567-e89b-12d3-a456-426614174000"
  ],
  "includeQuestions": true
}
```

### 5. Board Structure (`teams`, `departments`, `locations`)

```json
{
  "companySlugs": ["palantir", "zoox"],
  "mode": "teams"
}
```

### 6. Incremental Change Monitor (`onlyNewOrChanged` + `$0 closed_job`)

```json
{
  "companySlugs": ["zoox", "matchgroup", "palantir"],
  "onlyNewOrChanged": true,
  "monitorName": "lever-daily-watch"
}
```

---

## Standby REST & Streamable HTTP MCP Endpoints

Base URL: `https://spiky-closet--lever-jobs-scraper.apify.actor`

| Method & Path | Purpose |
|---|---|
| `POST /mcp` | Native Streamable HTTP MCP JSON-RPC 2.0 (`search_lever_jobs`, `resolve_lever_company`, `get_lever_hiring_signals`) |
| `GET/POST /jobs` | Direct US/EU, single-job (`jobIds`), or global (`searchAllCompanies=true`) search |
| `GET /detect?company=Palantir` | Resolve company to live US/EU Lever slug + website + LinkedIn + YC/SEC metadata |
| `POST /screen` | 1-row-per-company hiring-signal summaries (direct or global) |
| `GET/POST /teams?company=palantir` | Live Lever teams grouped with open, remote, and salaried counts |
| `GET/POST /departments?company=zoox` | Live Lever departments grouped with open, remote, and salaried counts |
| `GET/POST /locations?company=zoox` | Live Lever locations grouped with country codes and open counts |
| `GET /healthz` | Health check |

---

## Sample Output JSON

```json
{
  "jobId": "lever:palantir:6ed76ce8-4156-4b60-b120-403538bd66cd",
  "ats": "lever",
  "companySlug": "palantir",
  "boardRegion": "us",
  "companyName": "Palantir Technologies",
  "companyDomain": "palantir.com",
  "companyTicker": "PLTR",
  "companyExchange": "Nasdaq",
  "companyLinkedInUrl": "https://www.linkedin.com/company/palantir-technologies",
  "title": "Forward Deployed Software Engineer",
  "department": "Engineering",
  "team": "Deployment",
  "location": "New York, NY",
  "workplaceType": "onsite",
  "isRemote": false,
  "publishedAt": "2026-12-22T18:10:00Z",
  "salaryAnnualMinUsd": 150000,
  "salaryAnnualMaxUsd": 220000,
  "hasEquity": true,
  "techStack": ["TypeScript", "Java", "Python", "Kubernetes"],
  "jobUrl": "https://jobs.lever.co/palantir/6ed76ce8-4156-4b60-b120-403538bd66cd"
}
```

---

## Pricing (`$0` Start Fee · Pay-Per-Event)

| Event | Free Tier | Gold+ Tier | Free `$5/mo` Credit Covers |
| :--- | :---: | :---: | :--- |
| `job-result` (normalized job record) | `$1.00 / 1K` | **`$0.70 / 1K`** | **5,000 jobs/month** |
| `company-summary` (`mode: "summary"`, `teams`, `departments`, `locations`) | `$1.50 / 1K` | **`$1.00 / 1K`** | **3,333 summaries/month** |
| `closed_job` / empty / filtered rows | **`$0`** | **`$0`** | Always free |

---

## Frequently Asked Questions

**Does this support EU-hosted Lever boards (`jobs.eu.lever.co`)?**
Yes. Both Direct mode (`eu:{slug}`, `jobs.eu.lever.co/{slug}`, `api.eu.lever.co/...`, or automatic US→EU probe fallback) and Global Search (`boardRegion: "eu"`) natively support Lever's EU cluster alongside `api.lever.co`.

**Can I search across all Lever companies without providing company URLs?**
Yes. Set `searchAllCompanies: true` to search across **1,663 live US & EU Lever boards (61,708+ 100%-hydrated jobs, refreshed every 2 hours)** with full USD salary, equity, tech stack, YC, SEC, and LinkedIn metadata.

**How does it handle application form questions on Lever?**
Set `includeQuestions: true` to parse Lever's `/apply` page (standard fields, `baseTemplate` custom cards, and EEO sections) strictly on post-filter matched jobs, with zero requests wasted on filtered-out roles.

---

## Related Actors & Quickstart (中文快速开始)

- **[Workday Jobs Scraper & Global API](https://apify.com/spiky_closet/workday-jobs-scraper)** — 6,200+ global enterprise Workday sites
- **[Greenhouse Jobs Scraper & Global API](https://apify.com/spiky_closet/greenhouse-jobs-scraper)** — 8,500+ live Greenhouse boards
- **[Ashby Jobs Scraper & Global API](https://apify.com/spiky_closet/ashby-jobs-scraper)** — 3,771 live Ashby boards & 614 YC startups

**中文快速开始：** 无需浏览器与代理，直接输入公司名/域名/Slug（如 `["Zoox", "Match Group", "Palantir"]` 或欧洲区 `["eu:aavelabs"]`），或开启 `"searchAllCompanies": true` 全局搜索 **1,663 家美欧 Lever 企业在招 61,708+ 岗位**（每 2 小时同步，支持 30 种货币薪资折算、`/apply` 申请表字段、Teams/Departments/Locations 结构及 MCP 协议）。`$0` 启动费，按有效结果计费（`$1.00 / 1,000` 岗位）。
