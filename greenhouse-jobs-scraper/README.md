# Greenhouse Jobs Scraper & Global API (`v2.0.0`)

![Ours - Greenhouse Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/greenhouse-jobs-v20-comparison.png)

SpaceX's 46 MB Greenhouse board and Stripe's 29 MB `/offices` payload crash buffered scrapers. This static Go binary streams 128 MB JSON in under 4 MB RAM, indexes **5,650 live US & EU boards (191K+ hydrated jobs, refreshed every 2 hours)**, preserves multi-zone `pay_input_ranges` across 29 currencies, pulls `?questions=true` forms, and adds **1,956 official LinkedIn URLs**, **212 YC startups**, and **319 SEC issuers**. Priced at **$0.50 / 1K jobs** ($0.35 Gold+, **$0.75 / 1K summaries** / $0.50 Gold+, $0 start fee, 10,000 jobs free/mo on `$5` credit).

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

1. **Zero-browser speed on 256 MB RAM:** Pulls all `736` Anthropic jobs in `2.0s`, all `721` Stripe jobs in `0.9s`, SpaceX (`3,636` jobs, 46 MB) without truncation, and Stripe's `28.99 MB` `/offices` tree in `1.3s`.
2. **Global search (`searchAllCompanies: true`):** Query **5,650 live boards (191K+ jobs, refreshed every 2 hours)** with `91,699` salaried roles, 135+ tech tags, `descriptionSearch`, and Markdown descriptions in `~1.3s`.
3. **LinkedIn, YC & SEC firmographics included ($0 extra):** `3,026` verified domains, `1,956` official LinkedIn URLs, `212` YC startups (`ycOnly`), and `319` SEC public companies.
4. **Multi-zone `pay_input_ranges` & 29-currency FX:** Separates base, OTE, and hourly pay (`$39` to `$46/hr` Coinbase fallback, `95.8%` salary coverage) without mixing incompatible pay zones.
5. **Application forms (`?questions=true`):** Hydrates `applicationQuestions[]`, `locationQuestions[]`, and EEO schemas strictly on matched jobs (`0` wasted calls).
6. **Single-job `?gh_jid=` lookups & delta watch:** Closed 404 roles return `$0 closed_job`. `onlyNewOrChanged: true` tracks per-job hashes cleanly.
7. **Deterministic geo & Cross-ATS fallback:** Verified `0%` false positives across 7 countries (`Ontario, CA` and `Melbourne, FL` stay US). Optional `greenhouseOnly: true` rejects non-Greenhouse boards at `$0`.

## Ready-to-Run Input Examples

### Global Search Across 5,650 Live Boards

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

### Single-Job `?gh_jid=` Lookup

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

### Board Org Trees (`departments` & `offices`)

```json
{
  "companySlugs": ["stripe", "anthropic"],
  "mode": "offices"
}
```

## Standby REST & Streamable HTTP MCP Endpoints

Base URL: `https://spiky-closet--greenhouse-jobs-scraper.apify.actor`

| Method & Path | Purpose |
| :--- | :--- |
| `POST /mcp` | Streamable HTTP MCP (`search_greenhouse_jobs`, `resolve_greenhouse_company`, `get_greenhouse_hiring_signals`) |
| `GET/POST /jobs` | Direct, single-job (`jobIds`), or global (`searchAllCompanies=true`) search |
| `GET /detect?company=Anthropic` | Resolve company to slug, LinkedIn URL, and YC/SEC/Wikidata metadata |
| `POST /screen` | 1-row-per-company hiring summaries (direct or global) |
| `GET/POST /departments?company=Anthropic` | Live board departments tree |
| `GET/POST /offices?company=Stripe` | Live board offices tree (handles 29 MB Stripe `/offices`) |
| `GET /healthz` | Health check |

Or run locally: `npx -y greenhouse-jobs-scraper-mcp` (with `APIFY_TOKEN`).

## Free n8n Workflow Template

Import [`n8n-template.json`](./n8n-template.json) to automate Greenhouse hiring monitoring with Slack alerts.

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/greenhouse-jobs-scraper](https://apify.com/spiky_closet/greenhouse-jobs-scraper)
- **RapidAPI REST:** [greenhouse-jobs-scraper-global-careers-api](https://rapidapi.com/HYunLe/api/greenhouse-jobs-scraper-global-careers-api)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs)
- **o11 Gateway Docs:** [o11-gateway.md#greenhouse](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#greenhouse)
- **Zyla API Hub:** [Greenhouse Jobs API (#17538)](https://zylalabs.com/api-marketplace/search+%26+discovery/greenhouse+jobs+scraper+global+careers+api/17538)
- **Live Coverage Checker (`$0`):** [yun87457-web.github.io/greenhouse-jobs-scraper-mcp/](https://yun87457-web.github.io/greenhouse-jobs-scraper-mcp/)
- **Gateway Portal:** [openagentgateway.shop](https://openagentgateway.shop/)
- **Official MCP Registry:** `io.github.yun87457-web/greenhouse-jobs-scraper-mcp` | **npm:** `npx -y greenhouse-jobs-scraper-mcp`
- **All 10 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)
