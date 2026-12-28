# LinkedIn Ad Library Scraper & Ads API (`v1.0.0`, npm `1.0.0`)

![LinkedIn Ad Library Scraper comparison chart — AdPulse Labs vs silva95gustavo, memo23, alexmorain, ivanvs, scrapesage, and unseenuser](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/linkedin-ad-library-v1-comparison.png)

Most LinkedIn Ad Library scrapers run headless Chromium at **2,048 MB RAM** for **$2 to $14 per 1,000 ads**. The #1 Store actor (`silva95gustavo`) sits at **85.38% success** with **11.44% timeouts** (Store API snapshot, 2026-12-27). This cookie-free static Go binary (**23 MB RSS**, **256 MB** RAM, no login, built-in residential proxies included) delivers a Standby REST API and Streamable HTTP MCP server (`/mcp`) for B2B competitor ads, EU DSA impressions, country reach, payer metadata, targeting matrices, MP4 videos, carousels, documents, Employer Brand ads, and direct `lnkd.in` unwrapping.

## Measured Pure-HTTP Numbers

- **`23 MB RSS`:** Fits inside the default `256 MB` container (`1×` start fee `$0.0005`).
- **`48 ads` in `10.1s`:** `73 KB` total wire payload.
- **`12` EU DSA details in `7.9s`:** Impressions, country %, payer & targeting.
- **`85` Vercel ads across `8` formats in `6.1s`:** Includes Employer Brand pagination tail.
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
