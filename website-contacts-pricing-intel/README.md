# SiteBrief — Website Contacts, People, Socials, Pricing & LLM Brief API / MCP (`v1.3.2`)

![Ours - SiteBrief v1.3.2 Blind 30-Domain Batch Benchmark vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/website-contacts-v132-blind30.png)

[![yun87457-web/website-contacts-pricing-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/website-contacts-pricing-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/website-contacts-pricing-mcp)

Browserless Go link-graph BFS crawler (`256 MB` RAM default, `87.4 MB` peak) extracting MX-verified `bestEmail` / `otherEmails`, E.164 `bestPhone` & separated `fax`, `contactFormKind`, key `people` (JSON-LD/team/EU `/impressum` + opt-in Wikidata `P856`), street-verified `address`, **20 social/messaging platforms**, live SaaS `/pricing` tiers & PLG flags, DNS `MX`/`SPF` (with apex fallback), and `/llms.txt` or clean Markdown briefs. Includes multilingual EN/DE/FR/ES/IT/NL/JP/KR discovery, sibling subdomains, adaptive Wave 2 + `/sitemap.xml` fallback, `watchName` change monitoring, **`$0` start fee**, and **`$0` charged on 0 contacts** (`$0.50/1K` Free, `$0.35` Gold+).

## Direct Access Links

- **Apify Store (Batch + Standby + 10,000 Free Domains/mo):** https://apify.com/spiky_closet/website-contacts-pricing-intel
- **RapidAPI Hub (REST API, 500 Free Requests/mo):** https://rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api
- **Interactive Explorer:** https://yun87457-web.github.io/website-contacts-pricing-mcp/
- **GitHub Showcase:** https://github.com/yun87457-web/website-contacts-pricing-mcp
- **Official MCP Registry:** `io.github.yun87457-web/website-contacts-pricing-intel-mcp`
- **npm (`stdio`):** `npx -y sitebrief-website-contacts-pricing-mcp`
- **Video Demo:** https://youtu.be/kJ6jlNMGiyM

## Copy-Paste AI Coding Prompts

### Connect via MCP (Claude Code, Cursor, Codex, VS Code)

```text
Integrate SiteBrief Website Contacts & Pricing Intel MCP (https://apify.com/spiky_closet/website-contacts-pricing-intel).
Endpoint: https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp with header "Authorization: Bearer ${APIFY_TOKEN}" (or stdio: npx -y sitebrief-website-contacts-pricing-mcp).
Use enrich_company_website, batch_enrich_domains, and extract_page_markdown. Read APIFY_TOKEN from env vars and handle status/statusReason cleanly.
```

### Connect via REST / Apify Batch API (Python, Node, Lovable, ChatGPT)

```text
Wire B2B website enrichment using SiteBrief (https://apify.com/spiky_closet/website-contacts-pricing-intel).
Realtime GET: https://spiky-closet--website-contacts-pricing-intel.apify.actor/enrich?domain=<domain> (Bearer ${APIFY_TOKEN}) or RapidAPI https://website-contacts-socials-pricing-llm-brief-api.p.rapidapi.com/enrich?domain=<domain> (x-rapidapi-key).
Batch Actor: spiky_closet/website-contacts-pricing-intel with chargeOnlyWithContacts: true, includePricing: true, includeLlmsTxt: true, includeDns: true, includePeople: true, maxPagesPerDomain: 6, maxDepth: 2, and optional watchName + outputOnlyChanges: true.
Persist bestEmail, emails, otherEmails, bestPhone, phones, fax, contactFormKind, address, people, socialLinks, pricing, mailProvider, llmsTxtUrl, and status/statusReason.
```

## Blind 30-Domain Batch Benchmark (`Ours - SiteBrief v1.3.2`, Dec 24, 2026)

Cold-start Apify Batch mode across 30 unseen non-SaaS & SaaS domains (`vdrmota` capped at `maxRequestsPerStartUrl=6`):

- **Speed & Efficiency:** `15.5s` wall time (`3.7–12.6×` faster than `akhil_rajesh` `58.2s`, `vdrmota` `62.1s`, `automation-lab` `85.5s`, `solidscrape` `103.8s`, `datagleaner` `195.7s`), `87.4 MB` peak RAM, `0.00106 CU` (`5.4–64×` lower).
- **Cost & Hygiene:** `$0.0120*` (`24 × $0.0005` Free tier, `$0.00050`/clean contacted vs `$0.00091–$0.01400`), **`24/30` clean email or phone** (vs `16–22/30`), **`19/30` clean on-domain emails** (`+5 otherEmails` split), **`0` demo/placeholder leaks** (`holded.com` demo mailbox & `webflow.com` placeholders filtered cleanly — leaked on all 5 competitors).
- **Breadth & AI Moat:** **`124` social links** across `20` platforms (vs `90–117`), **`8` `/pricing` + `12` `/llms.txt` + native MCP (`3` tools)** vs `0 · 0 · No` on all 5 competitors.

*\*Owner self-run incurred `$0.00037` infra (`$0` charged events); customer Free-tier list cost = `24 × $0.0005`.*

## MCP Tools (Streamable HTTP)

Endpoint: `https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp`

| Tool | Description |
|---|---|
| `enrich_company_website` | Extract `bestEmail`, `otherEmails`, E.164 `bestPhone`, `fax`, `contactFormKind`, `address`, `people`, 20 socials, `/pricing`, DNS `MX`/`SPF`, and `/llms.txt` or Markdown brief (`$0` on 0 contacts). |
| `batch_enrich_domains` | Deduplicate and enrich up to 50 company domains in parallel. |
| `extract_page_markdown` | Convert any public web page URL into clean, token-efficient Markdown. |

## Claude Desktop / Cursor MCP Configuration

```json
{
  "mcpServers": {
    "sitebrief": {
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
