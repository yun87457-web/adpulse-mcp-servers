# Greenhouse Jobs Scraper & Global API (`v2.0.0`)

![Ours - Greenhouse Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/greenhouse-jobs-v20-comparison.png)

SpaceX's 46 MB Greenhouse board and Stripe's 29 MB `/offices` payload crash buffered scrapers. This static Go binary streams 128 MB JSON in under 4 MB RAM, indexes **5,650 live US & EU boards (191K+ hydrated jobs, refreshed every 2 hours)**, preserves multi-zone `pay_input_ranges` across 29 currencies, pulls `?questions=true` forms, and adds **1,956 official LinkedIn URLs**, **212 YC startups**, and **319 SEC issuers**. Priced at **$0.50 / 1K jobs** ($0.35 Gold+, **$0.75 / 1K summaries** / $0.50 Gold+, $0 start fee, 10,000 jobs free/mo on `$5` credit).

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
