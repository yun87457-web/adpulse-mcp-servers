# LinkedIn Ad Library Scraper & Ads API (`v1.0.0`, npm `1.0.0`)

![LinkedIn Ad Library Scraper comparison chart — AdPulse Labs vs silva95gustavo, memo23, alexmorain, ivanvs, scrapesage, and unseenuser](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/linkedin-ad-library-v1-comparison.png)

Most LinkedIn Ad Library scrapers run headless Chromium at **2,048 MB RAM** for **$2 to $14 per 1,000 ads**. The #1 Store actor (`silva95gustavo`) sits at **85.38% success** with **11.44% timeouts** (Store API snapshot, 2026-12-27). This cookie-free static Go binary (**23 MB RSS**, **256 MB** RAM, no login, built-in residential proxies included) delivers a Standby REST API and Streamable HTTP MCP server (`/mcp`) for B2B competitor ads, EU DSA impressions, country reach, payer metadata, targeting matrices, MP4 videos, carousels, documents, Employer Brand ads, and direct `lnkd.in` unwrapping.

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

## Measured Pure-HTTP Numbers (`v1.0.8`, 2026-12-30)

- **`$0.66 / 1K` settled · `21.9 MB` peak RAM (`80×3` ads, `10.27s` p50):** **`6.1×` cheaper** and **`36×` less RAM** than `silva95gustavo` (`$4.01/1K`, `783.9 MB` RAM, `43.7s` p50).
- **Default top-level `clickUrl`, `ctas[]`, and `headline`:** `HubSpot DE 20` (`includeDetails: true`, `8.47s`) delivered **`clickUrl 20/20 (100%)` · `ctas 18/20 (90%)` · `headline 18/20 (90%)`**.
- **Heavy batch verified:** `300`-ad multi-company runs (`299, 299, 261` ads in `33–42s`, `<= 25.2 MB` peak RAM).
- **`7/7` direct `lnkd.in` unwraps:** SSRF-pinned direct egress (`$0` proxy bandwidth).

## Pricing (4-Tier Pay-Per-Event)

| Event | FREE | BRONZE | SILVER | GOLD (`PLATINUM` / `DIAMOND`) | Notes |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `apify-actor-start` (`1×` at `256 MB`) | `$0.0005` | `$0.0005` | `$0.0005` | `$0.0005` | Residential proxies included |
| `ad-card` (list scan) | `$0.0004` | `$0.00035` | `$0.00025` | `$0.0002` | `$0.20/1K` on GOLD+ (`$0.40/1K` FREE) |
| `ad-with-details` (EU DSA + media) | `$0.0008` | `$0.00065` | `$0.0005` | `$0.0004` | `$0.40/1K` on GOLD+ (`$0.80/1K` FREE) |
| `only-total` (count query) | `$0.0001` | `$0.0001` | `$0.0001` | `$0.0001` | 1 request per query |

Filtered-out ads and `not_found_or_failed` IDs cost **`$0`**.

## MCP Tools (Streamable HTTP & `npx`)

Endpoint: `https://spiky-closet--linkedin-ad-library-scraper.apify.actor/mcp`

| Tool | Description |
| :--- | :--- |
| `search_linkedin_ads` | Search by keyword, company name, numeric `companyIds`, `payers`, `countries`, date range, impression bounds, targeting facets, or `adFormats`. |
| `get_linkedin_ad_detail` | Fetch full details for a numeric ad ID (`employerBrand: true` for Employer Brand, `resolveDestinationUrls: true` for `lnkd.in`). |
| `count_linkedin_ads` | Return total matching count (unfiltered across `adFormats`) using 1 page fetch (`$0.0001`). |

## Quick Setup

### Remote Streamable HTTP
```json
{
  "mcpServers": {
    "linkedin-ad-library": {
      "url": "https://spiky-closet--linkedin-ad-library-scraper.apify.actor/mcp",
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
    "linkedin-ad-library": {
      "command": "npx",
      "args": ["-y", "linkedin-ad-library-mcp"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/linkedin-ad-library-scraper](https://apify.com/spiky_closet/linkedin-ad-library-scraper)
- **o11 Gateway Docs:** [o11-gateway.md#linkedin-ad-library](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#linkedin-ad-library) (`https://linkedin.openagentgateway.shop/adlib`, `HTTP 403` on bad secret)
- **OpenAPI 3.0.3 Spec:** [linkedin-ad-library.openapi-3.0.3.json](https://api.openagentgateway.shop/openapi/linkedin-ad-library.openapi-3.0.3.json)
- **Query Builder:** [yun87457-web.github.io/linkedin-ad-library-mcp/](https://yun87457-web.github.io/linkedin-ad-library-mcp/)
- **GitHub:** [linkedin-ad-library-mcp](https://github.com/yun87457-web/linkedin-ad-library-mcp)
- **Official MCP Registry:** `io.github.yun87457-web/linkedin-ad-library-mcp`
- **All 11 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)

*Independent tool, not affiliated with LinkedIn.*
