# LinkedIn Jobs Scraper & 4-ATS Ghost-Job Verifier (core `v1.1.0`, Apify `1.0.7`, npm `1.0.1`)

![LinkedIn Jobs Scraper & API Benchmarks and Architecture](https://raw.githubusercontent.com/yun87457-web/linkedin-jobs-scraper-mcp/main/assets/linkedin-scraper-v2-overview.png)

Cookie-based LinkedIn scrapers get accounts locked and bill you for stale reposts. This cookie-free Go engine runs in 89 MB RAM (`0.6s` to `5.4s` live latency, `6 calls / 5 jobs` for 76% lower proxy overhead) and checks listings against **13,000+ live 4-ATS boards** (`ashby 3,771`, `greenhouse 5,650`, `lever 1,663`, `workday 1,988` tenant boards) to flag closed roles and recover direct ATS apply URLs.

## Measured Live Numbers

- **13,000+ live 4-ATS boards:** `greenhouse 5,650`, `ashby 3,771`, `lever 1,663`, `workday 1,988` tenant boards.
- **100% live stress suite (18/18):** REST, Batch, ATS verify, filters, and MCP checks passed.
- **89 MB / 512 MB peak warmup RSS:** No Chromium, no Playwright, no cookie jar.
- **6 calls / 5 jobs (-76% proxy overhead):** Admission control plus snapshot caching.
- **0.6s to 5.4s end-to-end latency:** Direct Go TLS/H2 worker pool.

## Pricing (`$0` Start Fee)

| Event | Free Tier | Gold+ Tier | Notes |
| :--- | :---: | :---: | :--- |
| `job-result` (full details + 4-ATS verify) | `$0.24 / 1K` | `$0.18 / 1K` | Built-in US residential proxy (20,800+ free/mo on `$5`) |
| `job-listing` (fast listings-only) | `$0.08 / 1K` | `$0.05 / 1K` | Search cards without detail fetch |
| `company-summary` (hiring dossiers) | `$0.65 / 1K` | `$0.45 / 1K` | 1-row-per-company summary |
| Closed / 404 / filtered-out rows | `$0` | `$0` | ATS verify & ghost score included free |

## MCP Tools (Streamable HTTP & `npx`)

Endpoint: `https://spiky-closet--linkedin-jobs-scraper.apify.actor/mcp`

| Tool | Description |
| :--- | :--- |
| `search_linkedin_jobs` | Search public LinkedIn jobs with workplace, employment type, seniority, salary, title/tech, company size, recruiter, YC/SEC, and ATS filters. |
| `verify_linkedin_job_ats` | Batch ghost-job and closed-role check for 1 to 20 LinkedIn job IDs or URLs (`$0` on confirmed closed/404). |
| `get_linkedin_hiring_signals` | 1-row-per-company hiring dossiers combining LinkedIn volume, 4-ATS board aggregates, and adaptive SMB sampling. |

## Quick Setup

### Remote Streamable HTTP
```json
{
  "mcpServers": {
    "linkedin-jobs-scraper": {
      "url": "https://spiky-closet--linkedin-jobs-scraper.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### Local `npx` (`stdio`)
```json
{
  "mcpServers": {
    "linkedin-jobs-scraper": {
      "command": "npx",
      "args": ["-y", "linkedin-jobs-scraper-mcp"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/linkedin-jobs-scraper](https://apify.com/spiky_closet/linkedin-jobs-scraper)
- **RapidAPI REST:** [linkedin-jobs-scraper-4-ats-ghost-job-verifier-api](https://rapidapi.com/HYunLe/api/linkedin-jobs-scraper-4-ats-ghost-job-verifier-api)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs)
- **o11 Gateway Docs:** [o11-gateway.md#linkedin](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#linkedin) (`https://linkedin.openagentgateway.shop`, `HTTP 403` on bad secret)
- **Live Coverage Checker (`$0`):** [yun87457-web.github.io/linkedin-jobs-scraper-mcp/](https://yun87457-web.github.io/linkedin-jobs-scraper-mcp/)
- **Gateway Portal:** [openagentgateway.shop](https://openagentgateway.shop/)
- **Official MCP Registry:** `io.github.yun87457-web/linkedin-jobs-scraper-mcp`
- **All 10 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)

*Independent tool, not affiliated with LinkedIn, Microsoft, Workday, Greenhouse, Ashby, or Lever.*
