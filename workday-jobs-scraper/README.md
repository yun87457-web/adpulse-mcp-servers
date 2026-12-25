# Workday Jobs Scraper & Global Careers API (v2.1)

**Fast, zero-browser Go Workday careers scraper, 371K+ job global search index, and Streamable HTTP MCP server across 2,687 live Workday portals (1,471 verified employers on `myworkdayjobs.com` & `myworkdaysite.com`) — plus keyless Cross-ATS fallback for Oracle Cloud HCM, Eightfold, and 12 additional ATS platforms.**

- **Run on Apify Store:** https://apify.com/spiky_closet/workday-jobs-scraper
- **Live $0 Employer Coverage Checker (1,471 Employers · 2,687 Portals):** https://yun87457-web.github.io/workday-jobs-scraper-mcp/
- **GitHub & MCP Docs:** https://github.com/yun87457-web/workday-jobs-scraper-mcp
- **Pricing:** **$1.00 / 1K jobs** ($0.70 Gold+ · **$0 start fee** · **1-job minimum** · filtered-out & closed rows cost **$0**). Free Apify accounts include $5/month credit (up to **5,000 free jobs/month**).

![Workday Jobs Scraper v2.1 Benchmark vs Named Apify Competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/workday-jobs-v21-comparison.png)

---

## Copy-Paste AI Prompts (Claude Code, Cursor, Codex, VS Code, ChatGPT)

Paste either prompt directly into your coding assistant to wire this API in one shot:

### Prompt 1: MCP Integration (Claude Code / Cursor / Codex / VS Code)

```text
Integrate the Workday Jobs Scraper MCP server (https://apify.com/spiky_closet/workday-jobs-scraper) into this project. Use the Streamable HTTP endpoint https://spiky-closet--workday-jobs-scraper.apify.actor/mcp with header "Authorization: Bearer ${APIFY_TOKEN}", or stdio fallback npx -y workday-jobs-scraper-mcp. Wire its three tools: search_workday_jobs (direct company scrapes by name/domain/URL or global search across 371,961+ live jobs with searchAllCompanies=true, USD salary/tech/geo/SEC firmographics, and Oracle Cloud HCM + Eightfold fallback), resolve_workday_company (resolves any company to all verified Workday/Oracle/Eightfold portals + SEC ticker/revenue/headcount), and get_workday_hiring_signals (1-row-per-company hiring velocity, median USD pay, and top tech stack). Read APIFY_TOKEN from environment variables and never hardcode secrets.
```

### Prompt 2: REST Standby & Apify Batch Integration (Python / Node / Lovable / n8n)

```text
Add enterprise job search and hiring intelligence using Workday Jobs Scraper (https://apify.com/spiky_closet/workday-jobs-scraper). For real-time lookups call Standby REST endpoints with "Authorization: Bearer ${APIFY_TOKEN}" at https://spiky-closet--workday-jobs-scraper.apify.actor/jobs (POST JSON with companies or searchAllCompanies:true, titleKeywords, locations, minSalaryUsd, mustMentionTech, companyIndustry, minEmployees, publicOnly, maxItems), /detect?company=NVIDIA, and /screen (POST JSON for 1-row-per-company hiring summaries). For scheduled batch scraping or >2,000-job full-board pulls invoke Apify Actor spiky_closet/workday-jobs-scraper with optional onlyNewJobs:true for incremental delta monitoring plus $0 closed_job notices. Check employer coverage at https://yun87457-web.github.io/workday-jobs-scraper-mcp/.
```

---

## Why Engineers Switch to Ours - Workday Jobs Scraper

1. **Half the Price of $2.00/1K Full-Featured Competitors, Zero Minimum Floor:** **$1.00 / 1K jobs** ($0.70 Gold+, **$0 start fee**, 1-job minimum) vs $2.00/1K full-featured competitors that charge a **$0.40 minimum floor** (`limit >= 200` required) — and lower Gold pricing ($0.70 vs $0.85) plus `$0` start fee vs $1.00/1K URL-only scrapers.
2. **Real-Time Live Speed at 11–25 MB RAM:** Compiled static Go binary on `256 MB` containers (no Chromium/Playwright). Pulls hydrated NVIDIA US engineering roles in **3.6s** (100% salaries, 100% exact dates, 12.0 MB), Walmart `wd504` roles in **3.8s**, Wells Fargo `wd1.myworkdaysite.com` roles in **3.4s**, and Target 100-job bulk pulls in **7.7s** (vs 33.7s–180s timeouts on competing actors).
3. **Automatic `>2,000` Workday Cap Bypass (Dynamic Multi-Facet Partitioning):** Workday caps standard `/jobs` pagination at 2,000 results. When you request `>2,000` jobs (or `maxItems: 0`), our engine dynamically chooses the highest-granularity Workday facet (e.g. `jobFamilyGroup` on NVIDIA, `Location_Region_State_Province` on Target) with 2-level sub-partitioning for `>2,000` buckets — breaking the 2,000-job ceiling cleanly.
4. **Global Search Across 372,000+ Live Workday Jobs (`searchAllCompanies: true`):** Omit `companies` completely and filter globally across **1,472 verified Workday employers (2,687 portals)** by title, seniority, department, employment type, visa sponsorship, deterministic geo (`US`, `UK`, `Canada`, `Germany`, `EMEA`, `APAC`, `DACH`, or `"City, State"` like `"Melbourne, FL"` / `"Ontario, California"` with **0% false positives**), and **SEC EDGAR + Wikidata company metadata**, with continuous rolling detail hydration expanding USD salary, 135+ tech tags, and pre-cached `workday/jd/` full descriptions every 2–6 hours.
5. **Pre-Hydrated `workday/jd/` Bulk Full-JD Streaming:** Requests `<= 50` items hydrate live directly from Workday CXS; bulk pulls `> 50` items with `includeDescription: true` stream pre-hydrated 500-job newest-first chunks directly from our edge cache — returning **80/80 full-JD Accenture roles in 2.7s**.
6. **Every Workday Variant Supported (`myworkdaysite.com`, 3-Digit Shards, Multi-Site 1:N):** Handles `wd1.myworkdaysite.com/recruiting/...` (Wells Fargo, UPenn, Ohio State, Penn State), 3-digit shards (`walmart.wd504`), cryptic tenants (`ghr` Bank of America, `fmr` Fidelity, `jj` Johnson & Johnson), and `allCompanySites: true` multi-portal expansion (Salesforce + Slack + Futureforce).
7. **Keyless Cross-ATS Enterprise Fallback (Oracle Cloud HCM + Eightfold + 12 ATS):** Pass non-Workday Fortune 500 enterprises like **Microsoft**, **Goldman Sachs**, **Oracle**, **Dell**, **Ford**, **Ericsson**, **Stripe**, or **Anthropic** and get real live full-JD job postings (`fallbackAts: true`) in **1.2–2.4s** with zero extra actors.
8. **True Salary, Exact `startDate`, Expanded Multi-Locations & 135+ Tech Signals:** Parses prefix (`$150,000 - $220,000`), postfix (NVIDIA `157,500 USD – 299,000 USD`), hourly, and FX-converted `EUR`/`GBP`/`CAD`/`AUD` pay ranges, resolves `"30+ Days Ago"` to exact `startDate`, expands `"5 Locations"` placeholders into full `locations[]`, and extracts 135+ tech signals via zero-copy Aho-Corasick matching.
9. **Incremental Monitoring + `$0 closed_job` Notices:** Set `onlyNewJobs: true` to persist seen job IDs in a named Apify KV Store, emit only genuinely new openings (`newSinceLastRun: true`), skip redundant detail fetches, and receive `$0` `closed_job` notices when previously seen postings disappear.
10. **Free Real-Time Employer Coverage Checker:** Verify any employer, stock ticker, domain, or industry in `<1ms` before running a single job at https://yun87457-web.github.io/workday-jobs-scraper-mcp/.

---

## Ready-to-Run Input Examples

### 1. Global Search Across 371,961+ Live Jobs (No Companies Required)

```json
{
  "searchAllCompanies": true,
  "titleKeywords": ["Software Engineer", "ML Engineer", "CUDA"],
  "locations": ["US"],
  "minSalaryUsd": 150000,
  "mustMentionTech": ["Python"],
  "publicOnly": true,
  "minEmployees": 5000,
  "maxItems": 25
}
```

### 2. Targeted Fortune 500 Pull (Salaries + Full JDs + Multi-Site)

```json
{
  "companies": ["NVIDIA", "Salesforce", "Walmart", "Wells Fargo"],
  "locations": ["US"],
  "titleKeywords": ["Engineer"],
  "allCompanySites": true,
  "maxItems": 25
}
```

### 3. Cross-ATS Enterprise Fallback (Oracle Cloud HCM + Eightfold + Greenhouse)

```json
{
  "companies": ["Microsoft", "Goldman Sachs", "Oracle", "Dell", "Ford", "Stripe"],
  "maxJobsPerCompany": 5,
  "includeDescription": true
}
```

### 4. Full-Board `>2,000` Extraction (Automatic `jobFamilyGroup` Bypass)

```json
{
  "companies": ["NVIDIA"],
  "maxItems": 3000,
  "includeDescription": false
}
```

### 5. Company Hiring-Signal Summary Mode (1 Row per Employer)

```json
{
  "companies": ["NVIDIA", "Walmart", "Wells Fargo", "Target"],
  "summaryMode": true
}
```

### 6. Daily Incremental Monitor (`onlyNewJobs` + `$0 closed_job` Notices)

```json
{
  "companies": ["NVIDIA", "Pfizer", "Salesforce"],
  "onlyNewJobs": true,
  "monitorStoreName": "workday-daily-monitor"
}
```

---

## MCP & Standby REST Endpoints

### Streamable HTTP MCP (Recommended)

```json
{
  "mcpServers": {
    "workday-jobs-scraper": {
      "url": "https://spiky-closet--workday-jobs-scraper.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### Local `npx` (`stdio`) Bridge

```json
{
  "mcpServers": {
    "workday-jobs-scraper": {
      "command": "npx",
      "args": ["-y", "workday-jobs-scraper-mcp"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### Direct Standby REST Endpoints (`https://spiky-closet--workday-jobs-scraper.apify.actor`)

| Method & Path | Purpose |
| :--- | :--- |
| `POST /mcp` | Streamable HTTP MCP JSON-RPC 2.0 (`search_workday_jobs`, `resolve_workday_company`, `get_workday_hiring_signals`) |
| `POST /jobs` / `GET /jobs` | Real-time direct or global job search (returns `{ count, items }`) |
| `GET /detect?company=NVIDIA` | Resolve any company name/domain/URL to live Workday/Oracle/Eightfold portal + SEC/Wikidata profile |
| `POST /screen` | 1-row-per-company enterprise hiring-signal summaries (returns `{ count, summaries }`) |
| `GET /healthz` | Readiness health check |

---

## Output Record Schema (Sample Fields)

Each emitted job record includes:
- **Core Job Fields:** `jobId`, `nativeId`, `requisitionId`, `jobFingerprint`, `ats`, `fallbackAts`, `companySlug`, `companyName`, `companyDomain`, `title`, `department`, `normalizedDepartment`, `seniority`, `location`, `locations[]`, `countryCode`, `region`, `workplaceType`, `isRemote`, `employmentType`, `jobUrl`, `applyUrl`
- **Freshness & Tracking:** `publishedAt` (exact `startDate`), `postedDaysAgo`, `freshnessStatus`, `newSinceLastRun`, `firstSeenAt`, `servedFromIndex`, `indexReadAt`, `scrapedAt`
- **Compensation & Tech Intelligence:** `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`, `salaryAnnualMinUsd`, `salaryAnnualMaxUsd`, `hasEquity`, `visaSponsorship`, `educationRequirement`, `yearsExperienceMin`, `yearsExperienceMax`, `benefitsSignals[]`, `techStack[]`, `techCategories{}`, `descriptionSnippet`, `descriptionText`
- **SEC EDGAR & Wikidata Firmographics:** `companyTicker`, `companyExchange`, `companyIndustry`, `companyEmployeeCount`, `companyRevenueUsd`, `companyHqCountry`, `companyIsPublic`

*Drop-in JSON aliases supported for effortless migration from competing Workday scrapers (`boards`, `organizationSearch`, `domainFilter`, `titleSearch`, `titleExclude`, `titleExclusionSearch`, `locationKeywords`, `locationSearch`, `location_filter`, `keyword_filter`, `descriptionSearch`, `hasSalary`, `max_items`, `limit`, `maxResultsPerCompany`).*
