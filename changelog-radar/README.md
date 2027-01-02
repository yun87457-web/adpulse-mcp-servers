# ChangelogRadar — SaaS Changelog, Release Notes & GitHub Releases Radar (`v1.0`)

Browserless Go MCP server and REST API (`GOMEMLIMIT=40MiB`) that monitors SaaS `/changelog` pages, RSS/Atom feeds, and GitHub Releases without headless Chrome. Classifies every entry (`ai`, `api`, `pricing`, `security`, `breaking_change`, `feature`) and computes release velocity and `0-100` momentum scores.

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

- **Gateway Base:** `https://api.openagentgateway.shop/changelog`
- **OpenAPI 3.0.3 Spec:** `https://api.openagentgateway.shop/openapi/changelog.openapi-3.0.3.json`
- **MCP Endpoint:** `POST /mcp` (Streamable HTTP `2025-06-18`)
  1. `track_product_changelogs` — Full `/changelog` HTML, RSS/Atom, and GitHub Releases extraction
  2. `fetch_github_releases` — Focused GitHub Releases + `releases.atom` fallback
  3. `compare_release_velocity` — Side-by-side 7d/30d shipping cadence and momentum scores

## Verified Live Stress Benchmarks (`v1.0.4`, 2026-12-30)

- **`100`-target batch:** **`98/98` unique targets** scanned in `81.2s` (`found: 86`, `not_found: 12`, chunked up to `500` targets).
- **Gateway latency:** **`169ms`** live on RapidAPI `/changelogs`.
- **H2H vs rivals:** SaaS + GitHub + RSS unified (`21` keys, `24.7 MB` peak RAM) vs `zinin` (`$1.20/1K` GitHub only) and `devsef` (`[1, 0, 0]` items across 3 runs, `$60.61/1K`).

## n8n Automation Template

Import [`n8n-template.json`](./n8n-template.json) to read competitor domains/repos from Google Sheets, query `POST /changelog/changelogs`, log momentum snapshots to Sheets, and alert Slack whenever `hasPricingUpdate` or `hasBreakingChange` is detected.
