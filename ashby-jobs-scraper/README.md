# Ashby Jobs Scraper & Global API (`v2.0.0`)

![Ours - Ashby Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/ashby-jobs-v20-comparison.png)

OpenAI tags hybrid roles with `isRemote: true`, breaking naive remote filters. This Go engine fixes that leakage (`649` Hybrid / `35` Remote on OpenAI, `0%` false remote), streams all `878` OpenAI jobs (`15.17 MB`) in `0.86s`, and indexes **3,771 live Ashby boards (`66.9K+` hydrated jobs, refreshed every 2 hours)** with **614 YC startups**, **1,289 official LinkedIn URLs**, dual-layer pay across 30 currencies, GraphQL form schemas, and recursive `/teams` trees. **FREE** (**$0 creator fee**; user pays Apify compute, ~$0.00006/batch run).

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

1. **Zero-browser speed on 256 MB RAM:** `878` OpenAI jobs in `0.86s`, `659` Ramp + Harvey + Perplexity jobs in `0.41s`, `174` Notion jobs in `0.28s` via a 128 MB streaming decoder.
2. **Global search (`searchAllCompanies: true`):** Query **3,771 live boards (`66.9K+` jobs, refreshed every 2 hours)** with `32,874` salaried roles, 135+ tech tags, and hit-density `descriptionSearch` (`0.38s`).
3. **Dual-layer pay + JD recovery:** Parses `compensationTiers[]` across 30 currencies (keeps unmapped codes like Harvey `MXV`), detects equity/bonus/commission, and recovers hidden JD pay on `131` Notion roles and `4` Cohere CAD/hr roles.
4. **OpenAI hybrid fix:** Canonical resolver prioritizes `workplaceType` and blocks `"hybrid cloud"` prose so hybrid jobs never leak into `remoteOnly: true`.
5. **GraphQL forms (`includeQuestions: true`):** Fetches `applicationQuestions[]` and `surveyForms[]` post-filter only (`10/10` Linear forms in `0.79s`).
6. **Recursive org trees & `?ashby_jid=` lookups:** Pulls `/teams` and `/departments` in `0.07s` (`88` OpenAI teams), returns `$0 closed_job` on dead links.
7. **YC, LinkedIn & SEC tags included ($0 extra):** `614` YC startups, `1,289` official LinkedIn pages, `19` NYSE/Nasdaq tickers (`SNOW`, `PATH`, `TTAN`, `LMND`), plus `0` hash drift across all `66,976` shard records in `onlyNewOrChanged` mode.

*Note: Our static public Coverage Checker snapshots `3,683` public boards; the live API indexes `3,771` total verified boards.*

## Ready-to-Run Input Examples

### Global Search Across 3,771 Live Boards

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

### Global YC Hiring Summary (614 YC Startups)

```json
{
  "searchAllCompanies": true,
  "ycOnly": true,
  "mode": "summary",
  "maxItems": 25
}
```

### Hierarchical Org Trees (`teams` & `departments`)

```json
{
  "companySlugs": ["openai", "linear"],
  "mode": "teams"
}
```

## Standby REST & Streamable HTTP MCP Endpoints

Base URL: `https://spiky-closet--ashby-jobs-scraper.apify.actor`

| Method & Path | Purpose |
| :--- | :--- |
| `POST /mcp` | Streamable HTTP MCP (`search_ashby_jobs`, `resolve_ashby_company`, `get_ashby_hiring_signals`) |
| `GET/POST /jobs` | Direct, single-job (`jobIds`), or global (`searchAllCompanies=true`) search |
| `GET /detect?company=OpenAI` | Resolve company to slug, website, LinkedIn URL, and YC/SEC metadata |
| `POST /screen` | 1-row-per-company hiring summaries (direct or global) |
| `GET/POST /teams?company=linear` | Recursive hierarchical Ashby teams tree |
| `GET/POST /departments?company=openai` | Top-level Ashby departments tree with recursive counts |
| `GET /healthz` | Health check |

Or run locally: `npx -y ashby-jobs-scraper-mcp` (with `APIFY_TOKEN`).

## Free n8n Workflow Template

Import [`n8n-template.json`](./n8n-template.json) to automate Ashby hiring monitoring with Slack alerts.

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/ashby-jobs-scraper](https://apify.com/spiky_closet/ashby-jobs-scraper)
- **RapidAPI REST:** [ashby-jobs-scraper-global-careers-api](https://rapidapi.com/HYunLe/api/ashby-jobs-scraper-global-careers-api)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs)
- **o11 Gateway Docs:** [o11-gateway.md#ashby](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#ashby)
- **Zyla API Hub:** [Ashby Jobs API (#17542)](https://zylalabs.com/api-marketplace/search+%26+discovery/ashby+jobs+scraper+startup+careers+api/17542)
- **Live Coverage Checker (`$0`):** [yun87457-web.github.io/ashby-jobs-scraper-mcp/](https://yun87457-web.github.io/ashby-jobs-scraper-mcp/)
- **Gateway Portal:** [openagentgateway.shop](https://openagentgateway.shop/)
- **Official MCP Registry:** `io.github.yun87457-web/ashby-jobs-scraper-mcp` | **npm:** `npx -y ashby-jobs-scraper-mcp`
- **All 10 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)

*Independent tool, not affiliated with Ashby, Inc. or any listed employer.*
