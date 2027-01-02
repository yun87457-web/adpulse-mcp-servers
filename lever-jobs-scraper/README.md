# Lever Jobs Scraper & Global API (`v2.0.0`, US + EU)

![Ours - Lever Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/lever-jobs-v20-comparison.png)

Most Lever scrapers hardcode `api.lever.co` and silently miss every EU GDPR board. This Go binary routes both US and EU clusters (`1,591` US + `72` EU = **1,663 live boards, 61.7K+ hydrated jobs, refreshed every 2 hours**), streams Veeva's `11.93 MB` board (`869` jobs) in `2.24s`, recovers hidden Palantir JD pay (`240/315` roles = `76.2%`), parses `/apply` custom forms, and adds **1,000 official LinkedIn pages**, **89 YC startups**, and **20 SEC tickers**. **FREE** (**$0 creator fee**; user pays Apify compute, ~$0.00006/batch run).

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

1. **Native US + EU dual cluster:** Probes and isolates `api.lever.co` (`1,591`) and `api.eu.lever.co` (`72`) cleanly with `boardRegion: "us"|"eu"`.
2. **128 MB streaming on 256 MB RAM:** Streams Veeva (`11.93 MB`, `869` jobs) in `2.24s` with zero headless browsers or truncation.
3. **Global search (`searchAllCompanies: true`):** Filter **61.7K+ jobs** (`25,058` salaried, refreshed every 2 hours) by `boardRegion`, remote `$150K+` (`0.03s`), 135+ tech tags, and `descriptionSearch`.
4. **7-interval pay + Palantir JD recovery:** Handles all 7 Lever `salaryRange.interval` enums across 30 FX rates, plus recovers `240/315` Palantir salaries directly from JDs in `1.25s`.
5. **Clean deduplicated JDs:** Strips repeated `openingPlain` prose inside `descriptionPlain` and outputs plain text, sanitized HTML, Markdown, and `descriptionSections[]`.
6. **Live `/apply` forms & board trees:** Hydrates custom form fields strictly post-filter (`includeQuestions: true`), plus `/teams`, `/departments`, and `/locations` endpoints.
7. **Single-job UUID lookups & delta watch:** Closed links emit `$0 closed_job`. `onlyNewOrChanged: true` tracks exact hashes across Direct and Global modes.
8. **1,468 domains, 1,000 LinkedIn, 89 YC & 20 SEC tickers ($0 extra):** Includes `PLTR`, `VEEV`, `MBLY`, `ELF`, `CLSK`, `GRAL`, `WLTH`, and `WT`.

## Ready-to-Run Input Examples

### Global Search Across 1,663 US & EU Boards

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

### EU-Hosted Lever Boards (`api.eu.lever.co`)

```json
{
  "searchAllCompanies": true,
  "boardRegion": "eu",
  "locations": ["EU"],
  "includeDescription": false,
  "maxItems": 25
}
```

### Single-Job UUID Lookup (`$0 closed_job` on 404)

```json
{
  "jobIds": [
    "zoox:123e4567-e89b-12d3-a456-426614174000",
    "eu:aavelabs:123e4567-e89b-12d3-a456-426614174000"
  ],
  "includeQuestions": true
}
```

## Standby REST & Streamable HTTP MCP Endpoints

Base URL: `https://spiky-closet--lever-jobs-scraper.apify.actor`

| Method & Path | Purpose |
| :--- | :--- |
| `POST /mcp` | Streamable HTTP MCP (`search_lever_jobs`, `resolve_lever_company`, `get_lever_hiring_signals`) |
| `GET/POST /jobs` | Direct US/EU, single-job (`jobIds`), or global (`searchAllCompanies=true`) search |
| `GET /detect?company=Palantir` | Resolve company to US/EU slug, website, LinkedIn URL, and YC/SEC metadata |
| `POST /screen` | 1-row-per-company hiring summaries (direct or global) |
| `GET/POST /teams?company=palantir` | Live teams grouped with open, remote, and salaried counts |
| `GET/POST /departments?company=zoox` | Live departments grouped with open, remote, and salaried counts |
| `GET/POST /locations?company=zoox` | Live locations grouped with country codes and open counts |
| `GET /healthz` | Health check |

Or run locally: `npx -y lever-jobs-scraper-mcp` (with `APIFY_TOKEN`).

## Pricing (FREE — `$0` Creator Fee)

| Event | Free Tier | Gold+ Tier | Notes |
| :--- | :---: | :---: | :--- |
| `job-result` (normalized job record) | `FREE ($0 creator fee)` | `FREE ($0 creator fee)` | User pays Apify compute (`~$0.00006/batch run`) |
| `company-summary` (`summary`, `teams`, `departments`, `locations`) | `FREE ($0 creator fee)` | `FREE ($0 creator fee)` | User pays Apify compute (`~$0.00006/batch run`) |
| `closed_job` / empty / filtered rows | `$0` | `$0` | Always free |

## Free n8n Workflow Template

Import [`n8n-template.json`](./n8n-template.json) to automate Lever US+EU hiring monitoring with Slack alerts.

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/lever-jobs-scraper](https://apify.com/spiky_closet/lever-jobs-scraper)
- **RapidAPI REST:** [lever-jobs-scraper-global-61k-us-eu-careers-api](https://rapidapi.com/HYunLe/api/lever-jobs-scraper-global-61k-us-eu-careers-api)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs)
- **o11 Gateway Docs:** [o11-gateway.md#lever](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#lever)
- **Live Coverage Checker (`$0`):** [yun87457-web.github.io/lever-jobs-scraper-mcp/](https://yun87457-web.github.io/lever-jobs-scraper-mcp/)
- **Gateway Portal:** [openagentgateway.shop](https://openagentgateway.shop/)
- **Official MCP Registry:** `io.github.yun87457-web/lever-jobs-scraper-mcp` | **npm:** `npx -y lever-jobs-scraper-mcp`
- **All 10 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)

## Related ATS Actors

- **[Workday Jobs Scraper & Global API](https://apify.com/spiky_closet/workday-jobs-scraper):** 2,687 live Workday portals (1,472 employers, 379K+ jobs)
- **[Greenhouse Jobs Scraper & Global API](https://apify.com/spiky_closet/greenhouse-jobs-scraper):** 5,650 live Greenhouse boards (191K+ jobs)
- **[Ashby Jobs Scraper & Global API](https://apify.com/spiky_closet/ashby-jobs-scraper):** 3,771 live Ashby boards & 614 YC startups
- **[LinkedIn Jobs Scraper & 4-ATS Verifier](https://apify.com/spiky_closet/linkedin-jobs-scraper):** cookie-free search checked against 13,000+ live ATS boards

*Independent tool, not affiliated with Lever or Employ Inc.*
