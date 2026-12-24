# Website Contacts, People, Socials, Pricing & LLM Brief — REST API & MCP Server (`v1.2.6`)

![Website Contacts & Pricing Intel v1.2.6 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/website-contacts-v126-comparison.png)

[![yun87457-web/website-contacts-pricing-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/website-contacts-pricing-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/website-contacts-pricing-mcp)

Extract MX-verified `bestEmail` (Cloudflare/entity/split-tag/JS-concat decoded), E.164 `bestPhone`, street-verified `address`, key `people` (JSON-LD/team/EU `/impressum` + opt-in domain-verified Wikidata `P856`), `19` social/messaging profiles, live SaaS `/pricing` tiers & PLG flags (volume limits filtered), DNS `MX`/`SPF` email provider signals (with apex fallback), and `/llms.txt` or clean Markdown briefs. **`$0` charged when 0 contacts are found by default** (`$0.50/1K` Free, `$0.35` Gold+, `$0` start fee).

## Access Channels

- **Apify Store (Batch + Standby + 10,000 Free Domains/mo):** https://apify.com/spiky_closet/website-contacts-pricing-intel
- **RapidAPI Hub (REST API, 500 Free Requests/mo):** https://rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api
- **Official MCP Registry:** `io.github.yun87457-web/website-contacts-pricing-intel-mcp`

## Verified Performance (`cmp20` & 67-Domain Broad Batch, Dec 24, 2026)

- **`cmp20` head-to-head (Standby):** `2.65–3.28s` (`akhil_rajesh` `44.47s`, `automation-lab` `38.60s`), `18/20` emails (`akhil 15`, `auto 11`), `8/20` E.164 phones (`akhil 8`, `auto 2`), `9/20` key people (`akhil 9`, `auto 0`), `10/20` street addresses (`akhil 7`, `auto 0`), `85` social links (`akhil 68`, `auto 60`), `12/20` `/pricing` & `14/20` `/llms.txt` (competitors `0/20`).
- **67-domain broad batch (`256 MB` RAM):** `6.59s` runtime, `105.5 MB` peak RAM, `0` restarts, **`45/67` billed** (`$0` on 9 empty & 13 WAF-blocked/error domains).

## MCP Tools (Streamable HTTP)

Endpoint: `https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp`

| Tool | Description |
|---|---|
| `enrich_company_website` | Extract contacts, socials, `/pricing` tiers, DNS `MX`/`SPF`, and `/llms.txt` or Markdown brief for a single domain or work email. |
| `batch_enrich_domains` | Deduplicate and enrich a batch of company domains in parallel. |
| `extract_page_markdown` | Convert any public web page URL into clean, token-efficient Markdown. |

## Claude Desktop / Cursor MCP Configuration

```json
{
  "mcpServers": {
    "website-contacts-pricing-intel": {
      "url": "https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## REST Quick Start (cURL)

```bash
curl -sG "https://website-contacts-socials-pricing-llm-brief-api.p.rapidapi.com/enrich" \
  --data-urlencode "domain=stripe.com" \
  -H "x-rapidapi-key: YOUR_RAPIDAPI_KEY" \
  -H "x-rapidapi-host: website-contacts-socials-pricing-llm-brief-api.p.rapidapi.com"
```

## Free n8n Workflow Template

Import the ready-to-run workflow (**B2B Domain Contacts, SaaS /pricing & /llms.txt Brief Enricher**): [`n8n-template.json`](./n8n-template.json)

1. Download [`n8n-template.json`](./n8n-template.json) and click **Import from File** in n8n.
2. Add a Generic Header Auth credential (`x-rapidapi-key`) using your free RapidAPI key.
3. Replace the sample domain list and connect your Slack channel.
