# Google Ads Transparency & Creative Spy | REST API & MCP Server (`v1.6.4`)

![Google Ads Transparency Scraper v1.6.4 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/google-ads-v164-comparison.png)

[![yun87457-web/google-ads-transparency-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp)

Browser-based ad scrapers stall in Chrome and burn proxies for a few rows. This pure Go engine screens 50 domains in 2.47 seconds inside 8.8 MB RAM and returns active Search, YouTube, and Display creatives, HTML5 `clickTag` URLs, audience targeting, and EU DSA reach bounds. Priced at **$1.50 / 1K ad creatives** ($1.00 Gold+, `creative-detail`/`ad-text`/`video-meta` bundled at `$0` extra; **$1.00 / 1K domain-screen** / $0.70 Gold+, `$0` start fee; Store table drop to `$0.80 / $0.60` scheduled after `2027-01-05 14:21 UTC`).

## Verified Performance (50-Domain Batch Benchmark)

- **Runtime:** `2.47 s` for 50-domain screening (`screeningMode: true`) across US, DE, FR, KR, and JP advertisers.
- **Memory & Errors:** `8.8 MB` peak RAM, `0` errors, no headless browser.

## MCP Tools (Streamable HTTP & `npx`)

Endpoint: `https://spiky-closet--google-ads-transparency-scraper.apify.actor/mcp`

| Tool | Description |
| :--- | :--- |
| `search_google_ads` | Retrieve active ad creatives by domain, advertiser name, region (`US`, `DE`, `FR`, `KR`, `JP`, `ALL`), format, or date range. |
| `check_domains_running_ads` | Batch-screen domains into 1 row per company with verified advertiser status and active creative counts. |
| `get_google_ad_creative` | Fetch detailed metadata, EU DSA reach bounds, and extracted ad copy for a specific creative ID. |

## Claude Desktop / Cursor MCP Config

```json
{
  "mcpServers": {
    "google-ads-transparency": {
      "url": "https://spiky-closet--google-ads-transparency-scraper.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## REST Quick Start (cURL)

```bash
curl -sG "https://google-ads-transparency-creative-spy.p.rapidapi.com/search" \
  --data-urlencode "query=zalando.de" \
  --data-urlencode "region=DE" \
  --data-urlencode "maxResults=5" \
  -H "x-rapidapi-key: YOUR_RAPIDAPI_KEY" \
  -H "x-rapidapi-host: google-ads-transparency-creative-spy.p.rapidapi.com"
```

## Free n8n Workflow Template

Import [`n8n-template.json`](./n8n-template.json) (**Weekly Competitor Google Ads & EU DSA Creative Monitor**), add your free RapidAPI key as `x-rapidapi-key`, swap the domain list, and connect Slack.

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/google-ads-transparency-scraper](https://apify.com/spiky_closet/google-ads-transparency-scraper)
- **RapidAPI REST:** [google-ads-transparency-creative-spy](https://rapidapi.com/HYunLe/api/google-ads-transparency-creative-spy)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs)
- **o11 Gateway Docs:** [o11-gateway.md#adpulse](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#adpulse)
- **Zyla API Hub:** [Google Ads Transparency API (#17546)](https://zylalabs.com/api-marketplace/search+%26+discovery/google+ads+transparency+creative+spy+api/17546)
- **Live Explorer:** [yun87457-web.github.io/google-ads-transparency-mcp/](https://yun87457-web.github.io/google-ads-transparency-mcp/)
- **Gateway Portal:** [openagentgateway.shop](https://openagentgateway.shop/)
- **Official MCP Registry:** `io.github.yun87457-web/google-ads-transparency-mcp` | **npm:** `npx -y adpulse-google-ads-transparency-mcp`
- **All 10 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)
