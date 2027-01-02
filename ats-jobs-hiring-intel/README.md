# RoleSignal Unified 17-ATS Jobs, Global 699K+ Index & Hiring Intel (`v2.0.0`, npm `1.4.11`)

![RoleSignal v2.0 vs Apify Multi-ATS Competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/rolesignal-v20-comparison.png)

[![yun87457-web/ats-jobs-hiring-intel-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp)

Maintaining separate ATS scrapers breaks every week. **RoleSignal `v2.0`** unifies **17 verified proxy-free ATS platforms** (`Ashby`, `Greenhouse`, `Lever`, `SmartRecruiters`, `Workday`, `BambooHR`, `Recruitee`, `Workable`, `Personio`, `Gem`, `Teamtailor`, `Pinpoint`, `Rippling`, `Oracle Cloud HCM`, `Eightfold`, `BreezyHR`, `Phenom`) AND adds **unified global search across 4 R2 indices** (`searchAllCompanies: true` — **699,617 live jobs across 13,763 Workday, Greenhouse, Ashby, and Lever portals** with zero company list required).

Live Apify pricing is **`$0.19 / 1K` jobs Free / `$0.14 / 1K` Gold+** (`$0.17` Bronze, `$0.155` Silver) and **`$0.25 / 1K` company summaries Free / `$0.18 / 1K` Gold+** — **`$0` start fee**, **up to `63x` cheaper** than rival multi-ATS scrapers, with Apify's `$5/mo` free credit covering **26,300+ jobs** or **20,000 summaries**.

## What's New in `v2.0`

- **17 proxy-free ATS platforms:** Added native `BreezyHR`, `Phenom`, `Oracle Cloud HCM`, and `Eightfold` support alongside the existing 13 auto-detected platforms, with strict `ats` enum validation (`HTTP 400` on unknown tokens).
- **699K+ global 4-R2 index search (`searchAllCompanies: true`):** Query all 13,763 indexed Workday, Greenhouse, Ashby, and Lever portals directly from `/jobs`, `/screen`, or MCP — returning `perAtsStats`, `partial`, `timedOutAts`, and `descriptionStatus` telemetry.
- **Hiring velocity & delta watches:** Dedicated untruncated KV snapshots populate `previousOpenJobs`, `netJobDelta`, `newJobsCount`, `closedJobsCount`, and `velocityPct` on `CompanyHiringSummary`. Batch-only HMAC-signed webhooks (`alertWebhookUrl`/`alertWebhookSecret`) fire on `onlyNewJobs`/`onlyNewOrChanged` deltas (fail-closed above 15,000 global IDs with `stateTruncated: true`).
- **Lean Go performance:** Verified `8.1 s` cold 4-ATS cloud run (`512 MB`) and `56.1 MiB` local cold RSS, `$0` charged on filtered, duplicate, or unfound rows.

## MCP Tools (Streamable HTTP & `npx`)

Endpoint: `https://spiky-closet--ats-jobs-hiring-intel.apify.actor/mcp`

| Tool | Description |
| :--- | :--- |
| `detect_company_ats` | Detect which of the 17 proxy-free ATS platforms a company runs from a domain, email, or career URL. |
| `get_company_jobs` | Fetch open roles by company or globally (`searchAllCompanies: true` across 699K+ jobs) filtered by `ats`, `titleKeywords`, `keywords`, `remoteOnly`, `minSalaryUsd`, `postedWithinDays`, and `mustMentionTech`. |
| `screen_hiring_signals` | Batch or global 1-row-per-company summaries with hiring velocity, median USD salary, remote share, department mix, and 135+ JD tech signals. |

## Claude Desktop / Cursor MCP Config

```json
{
  "mcpServers": {
    "ats-jobs-hiring-intel": {
      "url": "https://spiky-closet--ats-jobs-hiring-intel.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## REST Quick Start (cURL)

```bash
curl -s -X POST "https://unified-multi-ats-jobs-salary-hiring-intelligence.p.rapidapi.com/screen" \
  -H "x-rapidapi-key: YOUR_RAPIDAPI_KEY" \
  -H "x-rapidapi-host: unified-multi-ats-jobs-salary-hiring-intelligence.p.rapidapi.com" \
  -H "Content-Type: application/json" \
  -d '{"companies": ["ramp.com", "datadoghq.com", "stripe.com"]}'
```

## Free n8n Workflow Template

Import [`n8n-template.json`](./n8n-template.json) (**Weekly 17-ATS Hiring Velocity, Salary & JD Tech Signal Monitor**), add your free RapidAPI key as `x-rapidapi-key`, swap the domain list, and connect Slack.

## Matched-Scale Live Benchmark (`100` Jobs, Jan 2027) & Free Datasets

| Actor (`5 companies × 20 jobs`) | Time | Peak RAM | Compute / Store Rate | Salary / JD / Avg Fields |
|---|---:|---:|---:|---:|
| **Ours `ats-jobs-hiring-intel` (`2.0.7`)** | **`3.66s`** | **`39.4 MB`** | `$0.00072` / **`$0.19/1K`** | **`48%`** / `0%` (opt-in) / **`52.5`** |
| `yugenox/ats-jobs-search` | `4.03s` | `88.3 MB` | `$0.00` (list `$1.60/1K`) | `46%` / **`100%` (default)** / `34.0` |

- **1.1× faster · 2.2× less RAM · 8.4× lower Store list price · `2,000 × 3` exact verified (`dup=0`, `p50=34.4s`).** Honest tradeoff: `descriptionText` defaults to `false` for speed/payload; pass `includeDescription: true` when full job descriptions are required.
- **Free Live Open Datasets:** [Hugging Face (`kannsky1/ats-jobs-36k-2026-q4`)](https://huggingface.co/datasets/kannsky1/ats-jobs-36k-2026-q4) · [Kaggle (`hyunle/ats-jobs-36k-live-tech-jobs`)](https://www.kaggle.com/datasets/hyunle/ats-jobs-36k-live-tech-jobs)

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/ats-jobs-hiring-intel](https://apify.com/spiky_closet/ats-jobs-hiring-intel)
- **RapidAPI REST:** [unified-multi-ats-jobs-salary-hiring-intelligence](https://rapidapi.com/HYunLe/api/unified-multi-ats-jobs-salary-hiring-intelligence)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs)
- **o11 Gateway Docs:** [o11-gateway.md#rolesignal](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#rolesignal)
- **Live Explorer:** [yun87457-web.github.io/ats-jobs-hiring-intel-mcp/](https://yun87457-web.github.io/ats-jobs-hiring-intel-mcp/)
- **Gateway Portal:** [openagentgateway.shop](https://openagentgateway.shop/)
- **Official MCP Registry:** `io.github.yun87457-web/ats-jobs-hiring-intel-mcp` | **npm:** `npx -y rolesignal-ats-jobs-intel-mcp`
- **All 10 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)
