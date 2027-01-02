# SignalRadar B2B Buying Signals, Hiring Velocity & Pricing Diff MCP Server

1-call B2B buying signal radar uniting R2 daily ATS hiring time series (Workday, Greenhouse, Ashby, Lever), 5-engine parallel enrichment (17-ATS hiring velocity, Google Ads Transparency, StackScope ad pixels & DNS SaaS, SiteBrief contacts, `/llms.txt` & `/pricing` diffs, and SEC Form D / 8-K catalysts) into a deterministic `0–100` `signalScore`, `signalTier` (`hot` / `warm` / `cold`), `triggers[]`, and `outreachHook`.

- **Apify Store:** [apify.com/spiky_closet/b2b-buying-signals-radar](https://apify.com/spiky_closet/b2b-buying-signals-radar) (`$0` start fee, `$5/mo` free credit supported)
- **OCI API Gateway:** `https://api.openagentgateway.shop/radar` ([OpenAPI 3.0.3](../openapi/radar.openapi-3.0.3.json))
- **Remote MCP URL:** `https://spiky-closet--b2b-buying-signals-radar.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/b2b-signal-radar-mcp`
- **npm (`stdio`):** `npx -y signalradar-b2b-signals-mcp`
- **GitHub:** [yun87457-web/b2b-signal-radar-mcp](https://github.com/yun87457-web/b2b-signal-radar-mcp)
- **n8n End-to-End Template:** [n8n-template.json](./n8n-template.json) (`Schedule Trigger -> Google Sheets -> SignalRadar -> Tier Filter -> Sheets -> Slack`)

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

## Endpoints & MCP Tools

| Tool / Endpoint | Method | What It Returns |
| :--- | :--- | :--- |
| `get_buying_signals` / `/signals` | `GET`, `POST` | Full 5-engine parallel scan + R2 hiring time series + `/pricing` diff, deterministic `signalScore` (`0–100`), `signalTier`, `triggers[]`, and `outreachHook` (max `5` domains on sync gateway, **chunked up to `500` domains** on Apify Batch `v1.0.4`). |
| `track_hiring_velocity` / `/hiring-trends` | `GET`, `POST` | Sub-200ms disk-sharded R2 ATS hiring velocity across Workday, Greenhouse, Ashby, and Lever (`sinceDays <= 35`, `minDeltaJobs`, `ats` filter, zero live crawl). |
| `detect_pricing_changes` / `/pricing-changes` | `GET`, `POST` | Live SiteBrief `/pricing` parse + diff against daily-bucketed canonical baselines (`addedTiers`, `removedTiers`, `addedPrices`, `removedPrices`, `plgFlagsDiff`). |
| `/healthz` | `GET`, `HEAD` | Unauthenticated liveness probe (`{"status":"ok"}`, `X-Gateway-Units: 0`). |

## Verified Live Stress Benchmarks (`v1.0.4`, 2026-12-30)

- **`25×3` domain batches:** **`25/25`** across **all 5 live engines (100% `ok`)**, `0` timeouts, `27.5 MB` peak RAM.
- **`200`-domain stress batch:** **`197/197` unique domains returned** (`google_ads 197/197`, `sec 197/197`, `stackscope 197/197`, `sitebrief 196/197`, `ats 193/197 = 98.0%`).
- **Gateway latency & H2H cost:** **`214ms`** live on RapidAPI `/hiring-trends` · **`$0.90 / 1K`** settled vs `foxlabs` (`$1.01/1K`, `5.5s/domain`, `tech`/`contacts 0%`).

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
