# Workday Jobs Scraper & Global Careers API (`v2.1.1`)

![Workday Jobs Scraper v2.1 Benchmark vs Named Apify Competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/workday-jobs-v21-comparison.png)

[![yun87457-web/workday-jobs-scraper-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/workday-jobs-scraper-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/workday-jobs-scraper-mcp)

Workday cuts off standard `/jobs` pagination at 2,000 rows, and competing actors charge $2.00/1K with a $0.40 minimum floor. This pure Go binary splits Workday facets past the 2,000 cap (all 2,654 NVIDIA roles in 57s), indexes **2,687 live portals (1,472 verified employers, 379K+ live jobs)**, streams pre-cached full JDs in 2.7s, and falls back to Oracle Cloud HCM, Eightfold, and 12 ATS platforms. Priced at **$0.09 / 1K jobs** ($0.06 Gold+, **$0.15 / 1K summaries** / $0.10 Gold+, $0 start fee, 1-job minimum).

<!-- H2H_100_BENCHMARK_2027_01_02 -->
## Verified 100-Item Matched-Scale Benchmarks (2027-01-02)

Live same-scale (`100`-item target) head-to-head runs measured on `2027-01-02` across identical queries and regions (`dupes = 0` on all our runs; our figures show Apify platform compute cost, rival figures show billed run totals):

| Category | Actor | Status | Items | Time | Key Field Fill | Dupes | Cost (USD) |
| :--- | :--- | :--- | ---: | ---: | :--- | ---: | ---: |
| LinkedIn Jobs (US) | **Ours (`linkedin-jobs-scraper`, default)** | `SUCCEEDED` | `100` | `107.2s` | `salary 89.0%` · `desc 100.0%` · `ATS 46.0%` | `0` | `$0.00288` (comp) |
| LinkedIn Jobs (US) | **Ours (`linkedin-jobs-scraper`, `fastMode: true`)** | `SUCCEEDED` | `100` | **`20.94s`** | `postedAt 100.0%` · `applyUrl 100.0%` | `0` | `$0.00112` (comp) |
| LinkedIn Jobs (US) | `valig/linkedin-jobs-scraper` | `TIMED-OUT` | `90` | `183.98s` | `salary 12.22%` · `desc 100.0%` | `3` | `$0.0370` |
| LinkedIn Jobs (US) | `curious_coder/linkedin-jobs-scraper` | `SUCCEEDED` | `94` | `127.91s` | `salary 10.64%` · `desc 100.0%` | `0` | `$0.1781` |
| LinkedIn Ad Library (DE) | **Ours (`linkedin-ad-library-scraper`, `includeDetails`)** | `SUCCEEDED` | `100` | **`15.83s`** | **`clickUrl 96.0%`** · `ctas 86.0%` · `headline 86.0%` · `euDSA 100.0%` | `0` | `$0.00121` (comp) |
| LinkedIn Ad Library (DE) | `silva95gustavo/linkedin-ad-library-scraper` | `SUCCEEDED` | `99` | `245.35s` | `clickUrl 87.88%` · `ctas 81.82%` · `headline 85.86%` · `euDSA 100.0%` | `0` | `$0.3841` |
| LinkedIn Ad Library (DE) | `memo23/linkedin-ads-scraper` | `SUCCEEDED` | `10` | `5.4s` | `clickUrl 0.0%` · `ctas 0.0%` · `euDSA 0.0%` | `0` | `$0.0050` |
| Workday (NVIDIA) | **Ours (`workday-jobs-scraper`)** | `SUCCEEDED` | `100` | **`4.38s`** | **`salary 61.0%`** · **`desc 100.0%`** · `applyUrl 100.0%` | `0` | `$0.00019` (comp) |
| Workday (NVIDIA) | `glitchbound/workday-jobs-scraper` | `SUCCEEDED` | `100` | `46.29s` | `salary 0.0%` · `desc 18.0%` · `applyUrl 100.0%` | `0` | `$0.1001` |

### Free Live Dataset: 35,992 Global 4-ATS Tech Jobs (Q4 2026)

Inspect real output schema and quality before spending a cent:
- **Hugging Face:** [kannsky1/ats-jobs-36k-2026-q4](https://huggingface.co/datasets/kannsky1/ats-jobs-36k-2026-q4)
- **Kaggle:** [hyunle/ats-jobs-36k-live-tech-jobs](https://www.kaggle.com/datasets/hyunle/ats-jobs-36k-live-tech-jobs)

## Why Engineers Switch

1. **~95% lower price, zero minimum floor:** `$0.09 / 1K jobs` (`$0.06` Gold+, `$0.15 / 1K` summaries / `$0.10` Gold+, `$0` start fee, filtered and closed rows cost `$0`). Free Apify accounts cover 55,500+ jobs/month.
2. **11 to 25 MB RAM speed:** Hydrated NVIDIA US roles in `3.6s`, Walmart `wd504` in `3.8s`, Wells Fargo `wd1.myworkdaysite.com` in `3.4s`, Target 100-job pulls in `7.7s`.
3. **Automatic `>2,000` cap bypass:** Dynamic facet partitioning (`jobFamilyGroup`, `Location_Region_State_Province`) breaks Workday's hard 2,000-row ceiling cleanly.
4. **Global search (`searchAllCompanies: true`):** Filter across **1,472 employers (2,687 portals, 379K+ live jobs)** by salary, 135+ tech tags, deterministic geo (`Melbourne, FL` and `Ontario, California` stay US), and SEC/Wikidata firmographics.
5. **Pre-cached `workday/jd/` streaming:** Bulk pulls over 50 jobs stream 80/80 full Accenture JDs in `2.7s`.
6. **Every Workday variant:** Handles `myworkdaysite.com`, 3-digit shards (`walmart.wd504`), cryptic tenants (`ghr`, `fmr`, `jj`), and multi-site expansion (`allCompanySites: true`).
7. **Keyless Cross-ATS fallback:** Microsoft, Goldman Sachs, Oracle, Dell, Ford, Ericsson, Stripe, and Anthropic return live full-JD postings (`fallbackAts: true`) in `1.2` to `2.4s`.
8. **True pay, exact dates, delta watch:** Parses prefix/postfix/hourly/FX salaries, resolves `"30+ Days Ago"` to `startDate`, and tracks `onlyNewJobs: true` with `$0 closed_job` notices.

## Ready-to-Run Input Examples

### Global Search Across 379K+ Live Jobs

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

### Full-Board `>2,000` Extraction (Automatic Facet Bypass)

```json
{
  "companies": ["NVIDIA"],
  "maxItems": 3000,
  "includeDescription": false
}
```

### Cross-ATS Enterprise Fallback

```json
{
  "companies": ["Microsoft", "Goldman Sachs", "Oracle", "Dell", "Ford", "Stripe"],
  "maxJobsPerCompany": 5,
  "includeDescription": true
}
```

### Daily Incremental Monitor (`$0 closed_job` Notices)

```json
{
  "companies": ["NVIDIA", "Pfizer", "Salesforce"],
  "onlyNewJobs": true,
  "monitorStoreName": "workday-daily-monitor"
}
```

## MCP & Standby REST Endpoints

Base URL: `https://spiky-closet--workday-jobs-scraper.apify.actor`

| Method & Path | Purpose |
| :--- | :--- |
| `POST /mcp` | Streamable HTTP MCP (`search_workday_jobs`, `resolve_workday_company`, `get_workday_hiring_signals`) |
| `GET/POST /jobs` | Direct or global job search (`{ count, items }`) |
| `GET /detect?company=NVIDIA` | Resolve company to Workday, Oracle, or Eightfold portal plus SEC/Wikidata metadata |
| `POST /screen` | 1-row-per-company hiring summaries (`{ count, summaries }`) |
| `GET /healthz` | Readiness health check |

```json
{
  "mcpServers": {
    "workday-jobs-scraper": {
      "url": "https://spiky-closet--workday-jobs-scraper.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    }
  }
}
```

Or run locally: `npx -y workday-jobs-scraper-mcp` (with `APIFY_TOKEN`).

*Drop-in JSON aliases supported for migration (`boards`, `organizationSearch`, `domainFilter`, `titleSearch`, `titleExclude`, `locationKeywords`, `location_filter`, `keyword_filter`, `descriptionSearch`, `hasSalary`, `max_items`, `limit`).*

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/workday-jobs-scraper](https://apify.com/spiky_closet/workday-jobs-scraper)
- **RapidAPI REST:** [workday-jobs-scraper-global-careers-api](https://rapidapi.com/HYunLe/api/workday-jobs-scraper-global-careers-api)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs)
- **Zyla API Hub:** [Workday Jobs API #17537](https://zylalabs.com/api-marketplace/other/workday+jobs+scraper+and+enterprise+careers+api/17537)
- **o11 Gateway Docs:** [o11-gateway.md#workday](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#workday)
- **Live Coverage Checker (`$0`):** [yun87457-web.github.io/workday-jobs-scraper-mcp/](https://yun87457-web.github.io/workday-jobs-scraper-mcp/)
- **Gateway Portal:** [openagentgateway.shop](https://openagentgateway.shop/)
- **Official MCP Registry:** `io.github.yun87457-web/workday-jobs-scraper-mcp` | **npm:** `npx -y workday-jobs-scraper-mcp`
- **All 10 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)
