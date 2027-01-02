# SiteBrief Website Contacts, People, Socials, Pricing & `/llms.txt` (`v1.3`, npm `1.3.2`)

![Ours - SiteBrief v1.3.2 Blind 30-Domain Batch Benchmark vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/website-contacts-v132-blind30.png)

[![yun87457-web/website-contacts-pricing-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/website-contacts-pricing-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/website-contacts-pricing-mcp)

Five competing Apify contact scrapers took 58s to 196s on 30 unseen domains and leaked demo emails. SiteBrief finished in **15.5 seconds** at **87.4 MB peak RAM**, returned **24/30 clean email or phone matches** with **zero demo leaks**, grabbed 124 social links across 20 platforms, and billed `$0` on empty rows (`$0.35/1K` Free, `$0.25` Gold+, `$0` start fee, 14,200+ domains free/mo on `$5`).

## Blind 30-Domain Batch Benchmark (`Dec 24, 2026`)

Cold-start Apify Batch mode across 30 unseen domains (`Competitor B` capped at `maxRequestsPerStartUrl=6`):

- **Speed & Cost:** `15.5s` wall time (3.7x to 12.6x faster than `Competitor A` `58.2s`, `Competitor B` `62.1s`, `Competitor C` `85.5s`, `Competitor D` `103.8s`, `Competitor E` `195.7s`), `0.00106 CU`, `$0.00035`/clean contacted (list price vs `$0.00091` to `$0.01400`).
- **Cleanliness:** `24/30` clean email or phone (vs `16` to `22/30`), `19/30` clean on-domain emails, `0` demo/placeholder leaks (`holded.com` and `webflow.com` leaked on all 5 competitors).
- **Extras Included:** `124` social links across 20 platforms, `8` `/pricing` hits, `12` `/llms.txt` briefs, and 3 native MCP tools.

*\*Owner self-run incurred `$0.00037` infra (`$0` charged events); customer Free-tier list cost = `24 x $0.00035` (`$0.0084`).*

## MCP Tools (Streamable HTTP & `npx`)

Endpoint: `https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp`

| Tool | Description |
| :--- | :--- |
| `enrich_company_website` | Extract `bestEmail`, `otherEmails`, E.164 `bestPhone`, `fax`, `contactFormKind`, `address`, `people`, 20 socials, `/pricing`, DNS `MX`/`SPF`, and `/llms.txt` (`$0` on 0 contacts). |
| `batch_enrich_domains` | Deduplicate and enrich up to 50 domains in parallel. |
| `extract_page_markdown` | Convert any public webpage URL into clean Markdown. |

## Claude Desktop / Cursor MCP Config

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

Import [`n8n-template.json`](./n8n-template.json) (**B2B Domain Contacts, SaaS /pricing & /llms.txt Brief Enricher**), add your free RapidAPI key as `x-rapidapi-key`, swap the domain list, and connect Slack.

## Verified Scale Run (`2,000 × 3` Exact, Jan 2027) & Free Datasets

- **`website-contacts-pricing-intel` (`1.3.18`):** `2000/2000 × 3` exact, `0` dups, `p50=299.1s / p95=326.2s`, `robots.txt 63.6%`, `llms.txt 21.8%`, `pricing 15.8%`, `emails 28.4%`, `$0.35/1K` list (`$0.0374` compute/2K).
- **Sibling specialized actors (`2,000 × 3` exact, `0` dups):** `llms-txt-scraper` (`p50=227.9s`), `saas-pricing-scraper` (`p50=263.1s`). Honest limit: WAF-blocked sites (~`13–15%`) fall back to independent `/robots.txt` + `/llms.txt` checks; full HTML bypass requires optional proxy/Unblocker.
- **Free Live Open Datasets:** [Hugging Face (`kannsky1/ats-jobs-36k-2026-q4`)](https://huggingface.co/datasets/kannsky1/ats-jobs-36k-2026-q4) · [Kaggle (`hyunle/ats-jobs-36k-live-tech-jobs`)](https://www.kaggle.com/datasets/hyunle/ats-jobs-36k-live-tech-jobs)

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/website-contacts-pricing-intel](https://apify.com/spiky_closet/website-contacts-pricing-intel)
- **RapidAPI REST:** [website-contacts-socials-pricing-llm-brief-api](https://rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs)
- **o11 Gateway Docs:** [o11-gateway.md#sitebrief](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#sitebrief)
- **Live Explorer:** [yun87457-web.github.io/website-contacts-pricing-mcp/](https://yun87457-web.github.io/website-contacts-pricing-mcp/)
- **Gateway Portal:** [openagentgateway.shop](https://openagentgateway.shop/)
- **Video Demo:** [youtu.be/kJ6jlNMGiyM](https://youtu.be/kJ6jlNMGiyM)
- **Official MCP Registry:** `io.github.yun87457-web/website-contacts-pricing-intel-mcp` | **npm:** `npx -y sitebrief-website-contacts-pricing-mcp`
- **All 10 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)
