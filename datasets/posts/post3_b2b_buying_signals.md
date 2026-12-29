# I wired five live Go engines into one B2B buying signal call and scored 50 SaaS domains with zero headless browsers

After 15 years writing backend systems before AI coding tools showed up, I retired from big tech two years ago as a Senior Staff engineer and spend most afternoons building small Go utilities out of curiosity. Every time I watch a revenue team stitch together buying signals, they pay five separate SaaS vendors just to guess which accounts are actually growing. One scraper pulls job boards in headless Chrome, another watches pricing HTML with noisy regexes, and nobody connects hiring velocity with live ad spend or SEC filings in one place.

So I wired five browserless Go engines behind one endpoint and pointed the binary at 50 real AI, devtool, and public tech domains this morning. In a single pass with zero synthetic rows, it mapped 7,998 open jobs across 47 ATS boards, spotted active Google Ads on 49 of 50 domains, parsed 40 public pricing pages, and matched 12 SEC filings inside 40 MiB of Go memory.

![Ours SignalRadar v1.0 vs Multi Vendor DIY Enrichment Stack](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/signalradar-v10-comparison.png)

## Why stitching five scrapers breaks on real domains

When you query five endpoints separately, every tool fails in a slightly different way and forces you to write glue code just to keep one slow call from killing the whole batch. In SignalRadar, all five engines fan out in parallel inside a strict 38 second budget, and SEC lookups start the instant the ATS engine resolves a company ticker or name.

Across our 50 company live run, 30 accounts landed in the warm tier on day one even before counting day two pricing diffs or seven day R2 hiring deltas. Klaviyo led the board at 55 out of 100 with 109 Greenhouse roles, active Google Ads, tracking pixels, a live llms.txt file, and SEC Form 8K matches, followed closely by Datadog, HubSpot, Twilio, Zscaler, Ramp, and Modal.

You can inspect every single row and summary metric inside [Free B2B Buying Signals Dataset on GitHub](https://github.com/yun87457-web/adpulse-mcp-servers/tree/main/datasets/b2b-buying-signals-dec2026) with zero personal contact records exported.

## Avoiding false alarms on SaaS pricing pages

Hashing raw HTML on a pricing page creates endless false alerts whenever a marketing team rotates a testimonial or recompiles CSS. Instead of hashing raw markup, SignalRadar captures a daily bucketed structural snapshot of normalized tier names, price figures, and five PLG flags including free tier, free trial, enterprise tier, usage based billing, and self serve signup.

Every snapshot writes to 256 domain sharded NDJSON files so checking one company touches less than 50 kilobytes on disk and stays safely inside a tiny 40 MiB memory ceiling. If an upstream page hits a transient block, the baseline guard refuses to overwrite yesterday's clean snapshot with an empty error response.

## Run SignalRadar via MCP or n8n in one minute

I packaged the Go binary both as a standalone REST API and as a hosted Streamable HTTP MCP server, plus a complete 24 node SignalRadar n8n automation template inside the repository that reads your watchlist from Google Sheets and sends tiered Slack alerts. Apify gives every account five dollars of free credit each month with zero start fee, which covers thousands of domain checks near server cost.

You can click directly into [SignalRadar on Apify](https://apify.com/spiky_closet/b2b-buying-signals-radar), query [SignalRadar Live Gateway API](https://api.openagentgateway.shop/radar), browse [AdPulse Open MCP Servers on GitHub](https://github.com/yun87457-web/adpulse-mcp-servers), or paste this prompt into Claude Code or Cursor.

```text
Connect the SignalRadar B2B Buying Signals MCP server (https://apify.com/spiky-closet/b2b-buying-signals-radar) at https://spiky-closet--b2b-buying-signals-radar.apify.actor/mcp with Authorization Bearer ${APIFY_TOKEN}. Call get_buying_signals on ["klaviyo.com", "ramp.com", "linear.app", "vercel.com"] with sinceDays 14, includePricingDiff true, and includeSec true.
```

Tell me which target list of SaaS or public companies you want scored next, and feel free to fork the n8n template for your own team.
