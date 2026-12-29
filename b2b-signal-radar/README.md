# SignalRadar B2B Buying Signals, Hiring Velocity & Pricing Diff MCP Server

1-call B2B buying signal radar uniting R2 daily ATS hiring time series (Workday, Greenhouse, Ashby, Lever), 5-engine parallel enrichment (17-ATS hiring velocity, Google Ads Transparency, StackScope ad pixels & DNS SaaS, SiteBrief contacts, `/llms.txt` & `/pricing` diffs, and SEC Form D / 8-K catalysts) into a deterministic `0–100` `signalScore`, `signalTier` (`hot` / `warm` / `cold`), `triggers[]`, and `outreachHook`.

- **Apify Store:** [apify.com/spiky_closet/b2b-buying-signals-radar](https://apify.com/spiky_closet/b2b-buying-signals-radar) (`$0` start fee, `$5/mo` free credit supported)
- **OCI API Gateway:** `https://api.openagentgateway.shop/radar` ([OpenAPI 3.0.3](../openapi/radar.openapi-3.0.3.json))
- **Remote MCP URL:** `https://spiky-closet--b2b-buying-signals-radar.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/b2b-signal-radar-mcp`
- **npm (`stdio`):** `npx -y signalradar-b2b-signals-mcp`
- **GitHub:** [yun87457-web/b2b-signal-radar-mcp](https://github.com/yun87457-web/b2b-signal-radar-mcp)
- **n8n End-to-End Template:** [n8n-template.json](./n8n-template.json) (`Schedule Trigger -> Google Sheets -> SignalRadar -> Tier Filter -> Sheets -> Slack`)

## Endpoints & MCP Tools

| Tool / Endpoint | Method | What It Returns |
| :--- | :--- | :--- |
| `get_buying_signals` / `/signals` | `GET`, `POST` | Full 5-engine parallel scan + R2 hiring time series + `/pricing` diff, deterministic `signalScore` (`0–100`), `signalTier`, `triggers[]`, and `outreachHook` (max `5` domains on gateway, `25` on Apify Standby/Batch). |
| `track_hiring_velocity` / `/hiring-trends` | `GET`, `POST` | Sub-200ms disk-sharded R2 ATS hiring velocity across Workday, Greenhouse, Ashby, and Lever (`sinceDays <= 35`, `minDeltaJobs`, `ats` filter, zero live crawl). |
| `detect_pricing_changes` / `/pricing-changes` | `GET`, `POST` | Live SiteBrief `/pricing` parse + diff against daily-bucketed canonical baselines (`addedTiers`, `removedTiers`, `addedPrices`, `removedPrices`, `plgFlagsDiff`). |
| `/healthz` | `GET`, `HEAD` | Unauthenticated liveness probe (`{"status":"ok"}`, `X-Gateway-Units: 0`). |

## Quick MCP Setup

```json
{
  "mcpServers": {
    "b2b-signal-radar": {
      "url": "https://spiky-closet--b2b-buying-signals-radar.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

Or via REST:

```bash
curl -sS -X POST "https://spiky-closet--b2b-buying-signals-radar.apify.actor/signals" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["linear.app", "stripe.com", "vercel.com"], "sinceDays": 14, "includePricingDiff": true, "includeSec": true}'
```
