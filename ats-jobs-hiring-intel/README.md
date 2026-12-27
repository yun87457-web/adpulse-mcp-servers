# RoleSignal Unified 13-ATS Jobs, Salary & Hiring Intel (`v1.4.11`)

![B2B Hiring Signals & ATS API v1.4.11 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/ats-jobs-v1411-comparison.png)

[![yun87457-web/ats-jobs-hiring-intel-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp)

Maintaining 13 separate ATS scrapers wastes every Monday morning. RoleSignal auto-detects and normalizes **13 ATS platforms** (`Ashby`, `Greenhouse`, `Lever`, `SmartRecruiters`, `Workday`, `BambooHR`, `Recruitee`, `Workable`, `Personio`, `Gem`, `Teamtailor`, `Pinpoint`, `Rippling`) from a domain or work email, plus normalized USD salaries and 135+ JD tech tags. Priced at **$0.50 / 1K jobs** ($0.35 Gold+, **$0.75 / 1K summaries** / $0.50 Gold+, `$0` start fee, 10,000 jobs free/mo on `$5` credit).

## Verified Performance (50-Company Batch Benchmark)

- **Runtime & RAM:** `42.42 s` for 50 mixed companies (`summaryMode: true`) in `113.3 MB` peak RAM.
- **Zero Waste Billing:** `0` errors, deduplicated output, and `$0` charged on unfound or non-ATS domains.

## MCP Tools (Streamable HTTP & `npx`)

Endpoint: `https://spiky-closet--ats-jobs-hiring-intel.apify.actor/mcp`

| Tool | Description |
| :--- | :--- |
| `detect_company_ats` | Detect which of the 13 ATS platforms a company runs from a domain or work email in under 400 ms. |
| `get_company_jobs` | Fetch open roles filtered by `titleKeywords`, `keywords`, `excludeKeywords`, `remoteOnly`, `minSalaryUsd`, `postedWithinDays`, and `mustMentionTech`. |
| `screen_hiring_signals` | Batch-score companies by open role count, median USD salary, remote share, department mix, and top tech signals. |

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

Import [`n8n-template.json`](./n8n-template.json) (**Weekly 13-ATS Hiring Velocity, Salary & JD Tech Signal Monitor**), add your free RapidAPI key as `x-rapidapi-key`, swap the domain list, and connect Slack.

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/ats-jobs-hiring-intel](https://apify.com/spiky_closet/ats-jobs-hiring-intel)
- **RapidAPI REST:** [unified-multi-ats-jobs-salary-hiring-intelligence](https://rapidapi.com/HYunLe/api/unified-multi-ats-jobs-salary-hiring-intelligence)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs)
- **o11 Gateway Docs:** [o11-gateway.md#rolesignal](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#rolesignal)
- **Live Explorer:** [yun87457-web.github.io/ats-jobs-hiring-intel-mcp/](https://yun87457-web.github.io/ats-jobs-hiring-intel-mcp/)
- **Gateway Portal:** [openagentgateway.shop](https://openagentgateway.shop/)
- **Official MCP Registry:** `io.github.yun87457-web/ats-jobs-hiring-intel-mcp` | **npm:** `npx -y rolesignal-ats-jobs-intel-mcp`
- **All 10 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)
