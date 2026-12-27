# Lever Jobs Scraper & Global API (`v2.0.0`, US + EU)

![Ours - Lever Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/lever-jobs-v20-comparison.png)

Most Lever scrapers hardcode `api.lever.co` and silently miss every EU GDPR board. This Go binary routes both US and EU clusters (`1,591` US + `72` EU = **1,663 live boards, 61.7K+ hydrated jobs, refreshed every 2 hours**), streams Veeva's `11.93 MB` board (`869` jobs) in `2.24s`, recovers hidden Palantir JD pay (`240/315` roles = `76.2%`), parses `/apply` custom forms, and adds **1,000 official LinkedIn pages**, **89 YC startups**, and **20 SEC tickers**. **FREE** (**$0 creator fee**; user pays Apify compute, ~$0.00006/batch run).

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
