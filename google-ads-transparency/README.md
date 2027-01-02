# Google Ads Transparency & Creative Spy | REST API & MCP Server (`v2.0.0`, npm `1.6.4`)

![Google Ads Transparency Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/adpulse-v20-comparison.png)

[![yun87457-web/google-ads-transparency-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp)

Browser-based ad scrapers stall in Chrome, burn residential proxies, or leak raw signed `googlevideo.com` `ip=` URLs. **AdPulse `v2.0`** runs as a zero-dependency Go binary (`99.66%` success rate, `0` timeouts, `256 MB` RAM default) returning active Search, YouTube, Shopping, Maps, and Play creatives, ad copy, landing page title/meta/H1/primary CTA, 11 `dateRangePreset` windows (including `CUSTOM`), sanitized `videoStreams`/`videoDurationSec` metadata, Batch-only MP4/WebM KVS archiving (`downloadVideos`), static escaped HTML preview cards (`downloadPreviews`), `$0` confirmed-empty `noAdsFound` markers, and advertiser autocomplete (`suggest_advertisers`).

**Pricing honesty note:** Apify locks Store pricing updates until **`2027-01-05 14:21 UTC`**. Active pricing today is **$1.50 / 1K ad creatives** (`$1.00` Gold+, with `creative-detail`, `ad-text`, `video-meta`, and landing page enrichment bundled at **`$0` extra**) and **$1.00 / 1K domain-screen** (`$0.70` Gold+, **`$0` start fee**, **`$0` empty/`noAdsFound` rows**). Target pricing after the Jan 5, 2027 lock lifts drops to **`$0.20 / 1K` Free / `$0.15` Gold** (**`1/5`th** of typical `$1.00` base-row scrapers and **`2.5x`** cheaper all-in than bundled rivals) and **`$0.10 / 1K` Free / `$0.07` Gold** for `domain-screen` (plus planned `$0.002/video` Free / `$0.001` Gold for Batch-only `downloadVideos`).

## What's New in `v2.0`

- **Video metadata & safe MP4/WebM KVS archiving:** `videoDurationSec` and `videoStreams[]` expose sanitized stream metadata without ever emitting raw signed `googlevideo.com` `ip=` URLs. Enable `downloadVideos: true` (Batch-only, direct egress) to archive magic-byte-verified MP4/WebM clips into Key-Value Store (`storedVideoUrl`, `storedVideoBytes`).
- **Landing page funnel & primary CTA:** `resolveLandingUrl: true` extracts `finalLandingUrl`, `landingStatusCode`, `landingTitle`, `landingH1`, `landingMetaDescription`, and `landingPrimaryCta` (never duplicating H1).
- **11 date presets & zero-cost empty rows:** Rolling `dateRangePreset` (`ANYTIME`, `TODAY`, `YESTERDAY`, `LAST_7_DAYS`, `LAST_14_DAYS`, `LAST_30_DAYS`, `LAST_90_DAYS`, `LAST_365_DAYS`, `THIS_MONTH`, `THIS_YEAR`, `CUSTOM` with `customStartDate`/`customEndDate`) plus `includeNoAdsMarker: true` (`noAdsFound: true` rows billed at **`$0`**).
- **Static preview cards & diagnostics:** `downloadPreviews: true` now writes escaped CSP HTML preview cards (`storedPreviewUrl`), while `filterWarnings` and `skippedMissingMetricCount` surface skipped rows cleanly.
- **Gateway & security policy:** `downloadVideos`, `alertWebhookUrl`, `alertWebhookSecret`, and `urlsFileUrl` are Batch-only and rejected with HTTP `400` on Standby/gateway; `includeRawData`, `downloadAssets`, `downloadPreviews`, `onlyNewAds`, `stateFile`, and `assetsDir` are rejected with HTTP `400` when `STATELESS_GATEWAY=1`.

## MCP Tools (Streamable HTTP & `npx`)

Endpoint: `https://spiky-closet--google-ads-transparency-scraper.apify.actor/mcp`

| Tool | Description |
| :--- | :--- |
| `search_google_ads` | Retrieve active ad creatives by domain, advertiser name, region (`US`, `DE`, `FR`, `KR`, `JP`, `EU`, `EEA`, `ANYWHERE`), format, `dateRangePreset`, landing meta/CTA, video metadata, and `includeNoAdsMarker`. |
| `check_domains_running_ads` | Batch-screen domains into 1 row per company with verified advertiser status and active creative counts (`POST /screen`). |
| `get_google_ad_creative` | Fetch detailed metadata, EU DSA reach bounds, and extracted ad copy for a specific creative ID. |
| `suggest_advertisers` | Autocomplete Google Ads advertisers (with `isUnverified` flag) and domains (`GET|POST /suggest`). |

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

## Matched-Scale Live Benchmark (`100` Ads, Jan 2027) & Free Datasets

| Actor (`5 domains × 20 ads`) | Time | Peak RAM | Compute / Store Rate | `previewUrl` / `imageUrl` |
|---|---:|---:|---:|---:|
| **Ours `google-ads-transparency-scraper` (`2.0.12`)** | **`22.91s`** | **`14.0 MB`** | `$0.0001` / **`$0.20/1K`** | **`100%` / `89%`** |
| `scrapesage/google-ads-transparency-scraper` | `32.66s` | `75.6 MB` | `$0.1200` / `$1.20/1K` | `35%` / `65%` |

- **1.43× faster · 5.4× less RAM · 6× lower Store list price · `2,000 × 3` exact verified (`dup=0`, `p50=165.2s`).** Note: `scrapesage` returns `22.0` avg fields vs our `20.8` avg fields.
- **Free Live Open Datasets:** [Hugging Face (`kannsky1/ats-jobs-36k-2026-q4`)](https://huggingface.co/datasets/kannsky1/ats-jobs-36k-2026-q4) · [Kaggle (`hyunle/ats-jobs-36k-live-tech-jobs`)](https://www.kaggle.com/datasets/hyunle/ats-jobs-36k-live-tech-jobs)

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
