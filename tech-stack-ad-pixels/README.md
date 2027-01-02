# StackScope Tech Stack, Ad Pixels & DNS SaaS Detector (`v1.4.9`)

![Tech Stack & Ad Pixel Detector v1.4.9 vs OSS Wappalyzer and named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/tech-stack-v149-comparison.png)

[![yun87457-web/tech-stack-ad-pixel-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/tech-stack-ad-pixel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/tech-stack-ad-pixel-mcp)

Wappalyzer gives up the second a firewall returns HTTP 403. StackScope checks **292 unique HTTP & DNS technologies** (`226 HTTP + 88 TXT/SPF + 10 MX` rules), unpacks static `gtm.js` containers for consent-gated ad pixels, reads `/ads.txt`, and verifies **67 unique internal SaaS tools over DNS TXT** (`MX`, `TXT`, `SPF`, `_dmarc`). Priced at **$0.45 per 1,000 domains** ($0.30 Gold+, 11,100+ domains free/mo on `$5` credit) on Apify with a $0 start fee.

## Verified Performance (50-Domain Batch Benchmark)

- **Runtime & RAM:** `10.53 s` across 50 mixed domains (`concurrency: 15`, including WAF 403 sites) in `60.2 MB` peak RAM.
- **DNS SaaS Hit Rate:** `97.8%` (`45/46` valid domains) via automatic DNS fallback on HTTP 403 blocks.

## MCP Tools (Streamable HTTP & `npx`)

Endpoint: `https://spiky-closet--tech-stack-ad-pixel-detector.apify.actor/mcp`

| Tool | Description |
| :--- | :--- |
| `scan_domains` | Batch-inspect HTML, headers, static GTM scripts, `/ads.txt`, and DNS records across domains. |
| `extract_ad_pixels` | Extract paid ad conversion IDs (`GTM`, `GA4`, `Google Ads`, `Meta`, `LinkedIn`, `TikTok`, `Bing UET`, `HubSpot`). |
| `check_enterprise_saas` | Detect email hosts (`Google Workspace`, `Microsoft 365`, `Proofpoint`) and 67 unique DNS TXT SaaS tools. |

## Claude Desktop / Cursor MCP Config

```json
{
  "mcpServers": {
    "tech-stack-ad-pixels": {
      "url": "https://spiky-closet--tech-stack-ad-pixel-detector.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## REST Quick Start (cURL)

```bash
curl -s -X POST "https://website-tech-stack-ad-pixels-and-saas-detector.p.rapidapi.com/scan" \
  -H "x-rapidapi-key: YOUR_RAPIDAPI_KEY" \
  -H "x-rapidapi-host: website-tech-stack-ad-pixels-and-saas-detector.p.rapidapi.com" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["posthog.com", "stripe.com"]}'
```

## Free n8n Workflow Template

Import [`n8n-template.json`](./n8n-template.json) (**B2B Lead Technographics, Ad Pixels & DNS SaaS Qualifier**), add your free RapidAPI key as `x-rapidapi-key`, swap the domain list, and connect Slack.

## Matched-Scale Live Benchmark (`100` Domains, Jan 2027) & Free Datasets

| Actor (`100` exact global domains) | Time | Peak RAM | Compute / Store Rate | Avg Tech / HTML OK / Ad Pixels |
|---|---:|---:|---:|---:|
| **Ours `tech-stack-ad-pixel-detector` (`1.4.27`)** | **`6.87s`** | **`73.1 MB`** | `$0.00066` / **`$0.45/1K`** | **`8.4` / `87%` / `28%`** (`47.7` fields) |
| `automation-lab/tech-stack-detector` | `125.98s` | `193.2 MB` | `$0.14300` / `$1.43/1K` | `7.2` / `83%` / `0%` (`21.0` fields) |

- **18.3× faster · 2.6× less RAM · 3.2× lower Store list price · `2,000 × 3` exact verified (`dup=0`, `p50=207.5s`).** Honest limit: direct requests see ~`13%` WAF blocks on global lists (`79.6%` recoverable with optional proxy/Unblocker).
- **Free Live Open Datasets:** [Hugging Face (`kannsky1/ats-jobs-36k-2026-q4`)](https://huggingface.co/datasets/kannsky1/ats-jobs-36k-2026-q4) · [Kaggle (`hyunle/ats-jobs-36k-live-tech-jobs`)](https://www.kaggle.com/datasets/hyunle/ats-jobs-36k-live-tech-jobs)

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/tech-stack-ad-pixel-detector](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector)
- **RapidAPI REST:** [website-tech-stack-ad-pixels-and-saas-detector](https://rapidapi.com/HYunLe/api/website-tech-stack-ad-pixels-and-saas-detector)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs)
- **o11 Gateway Docs:** [o11-gateway.md#stackscope](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#stackscope)
- **Live Explorer:** [yun87457-web.github.io/tech-stack-ad-pixel-mcp/](https://yun87457-web.github.io/tech-stack-ad-pixel-mcp/)
- **Gateway Portal:** [openagentgateway.shop](https://openagentgateway.shop/)
- **Official MCP Registry:** `io.github.yun87457-web/tech-stack-ad-pixel-detector-mcp` | **npm:** `npx -y stackscope-tech-stack-ad-pixel-mcp`
- **All 10 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)
