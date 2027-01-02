# LinkedIn Jobs Scraper & 4-ATS Ghost-Job Verifier (core `v1.1.0`, Apify `1.0.7`, npm `1.0.1`)

![LinkedIn Jobs Scraper & API Benchmarks and Architecture](https://raw.githubusercontent.com/yun87457-web/linkedin-jobs-scraper-mcp/main/assets/linkedin-scraper-v2-overview.png)

Cookie-based LinkedIn scrapers get accounts locked and bill you for stale reposts. This cookie-free Go engine runs in 89 MB RAM (`0.6s` to `5.4s` live latency, `6 calls / 5 jobs` for 76% lower proxy overhead) and checks listings against **13,000+ live 4-ATS boards** (`ashby 3,771`, `greenhouse 5,650`, `lever 1,663`, `workday 1,988` tenant boards) to flag closed roles and recover direct ATS apply URLs.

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

### Optional `fastMode` (Listing-Only Speed Mode)

By default, `fastMode` is `false` so you get full enrichment (`salary 89.0%`, `desc 100.0%`, live ATS verification `46.0%` in our `100`-job US benchmark). Set `"fastMode": true` when you only need fast job listings (`100/100` in **`20.94s`** — skips live ATS verification, detail-page fetches, and company enrichment):

```json
{
  "keywords": "software engineer",
  "location": "United States",
  "maxItems": 100,
  "fastMode": true
}
```

## Measured Live Numbers

- **2026-12-30 Dual-Account H2H (`v1.0.19`, `512 MB`):** **`$0.16 / 1K`** settled vs `valig` (`$0.42/1K`, 2.6×, `postedAt 0%`) and `curious_coder` (`$2.00/1K`, 12.5×, `p50 94.5s`).
- **`150×3` Repeat Delivery:** **`[139, 150, 150]`** (`97.6%` avg), **`96.0%` salary fill** (`0` truncated ranges across `439/439` jobs vs rivals `0.0%`), **`41.8%` live ATS verified**.
- **13,000+ live 4-ATS boards:** `greenhouse 5,648`, `ashby 3,771`, `lever 1,651`, `workday 2,114` tenant boards.
- **Zero cookies, no Playwright:** Static Go TLS/H2 worker pool, `176–184 MB` peak RAM on 150–500 job batches.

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
