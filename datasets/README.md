# Free Open Datasets (December 2026 Snapshot)

Download **1,739 verified, deduplicated B2B records** collected live on December 29, 2026 across 6 standalone datasets — ready for pandas, DuckDB, Clay, or AI agent evals. No personal PII (`people`, recruiter names, or private profiles) is exported in any CSV.

Want fresh data on your own target list? Every dataset links directly to its **1-click Apify Actor** below — Apify's free `$5/mo` tier covers thousands of fresh rows every month with `$0` start fee.

| # | Dataset | Rows | Key Measured Findings (Dec 29, 2026) | Files | Refresh Live (Free `$5/mo` Apify Tier) |
| :--- | :--- | :---: | :--- | :--- | :--- |
| 1 | **AI, DevTool & B2B SaaS 200** | `260` (`200` + `30` + `30`) | **`77.5%`** ship `/llms.txt` · **`88.0%`** expose `/pricing` (`75.6%` PLG free tier, `52.3%` usage-based, `96.6%` enterprise) · **`87.5%`** Google Workspace vs `1.5%` M365 · `81.0%` clean contact extracted | [ai_saas_200_enrichment.csv](./ai-saas-200-dec2026/ai_saas_200_enrichment.csv) · [saas_pricing_sample.csv](./ai-saas-200-dec2026/saas_pricing_sample.csv) · [llms_txt_sample.csv](./ai-saas-200-dec2026/llms_txt_sample.csv) · [summary.json](./ai-saas-200-dec2026/summary.json) | [SiteBrief](https://apify.com/spiky_closet/website-contacts-pricing-intel) · [SaaS Pricing](https://apify.com/spiky_closet/saas-pricing-scraper) · [llms.txt](https://apify.com/spiky_closet/llms-txt-scraper) |
| 2 | **4-Platform ATS Jobs (Live)** | `800` (`200 × 4`) | **Ashby `65.5%`** salary disclosed (median `$204K–$282K`) · Greenhouse `40.5%` (`$122K–$159K`) · Workday `39.5%` (`$140K–$243K`, `6.0%` remote) · Lever `37.5%` (`$108K–$140K`, **`36.5%` remote**) | [ashby_jobs.csv](./ats-jobs-dec2026/ashby_jobs.csv) · [greenhouse_jobs.csv](./ats-jobs-dec2026/greenhouse_jobs.csv) · [workday_jobs.csv](./ats-jobs-dec2026/workday_jobs.csv) · [lever_jobs.csv](./ats-jobs-dec2026/lever_jobs.csv) · [summary.json](./ats-jobs-dec2026/summary.json) | [Ashby](https://apify.com/spiky_closet/ashby-jobs-scraper) · [Greenhouse](https://apify.com/spiky_closet/greenhouse-jobs-scraper) · [Workday](https://apify.com/spiky_closet/workday-jobs-scraper) · [Lever](https://apify.com/spiky_closet/lever-jobs-scraper) |
| 3 | **GTM Ad Pixels & Consent (100 Brands)** | `100` (`50` B2B + `50` DTC) | **`55.0%`** overall (**`62.0%`** B2B SaaS) hide ad pixels behind cookie consent banners · LinkedIn Insight **`58.0%` B2B vs `4.0%` DTC** · TikTok **`30.0%` DTC vs `6.0%` B2B** | [gtm_ad_pixels_100.csv](./gtm-ad-pixels-dec2026/gtm_ad_pixels_100.csv) · [summary.json](./gtm-ad-pixels-dec2026/summary.json) | [Ad Pixel & GTM](https://apify.com/spiky_closet/gtm-ad-pixel-detector) · [StackScope](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector) |
| 4 | **LinkedIn B2B Ads & AI Jobs** | `328` (`228` ads + `100` jobs) | `12` top B2B SaaS advertisers (Snowflake reports `11,156` active ads in search; `72.8%` Single Image, `18.0%` Video) · `57%` of AI/Backend jobs match an indexed ATS company (`25%` verified live) | [linkedin_b2b_ads_dec2026.csv](./linkedin-b2b-dec2026/linkedin_b2b_ads_dec2026.csv) · [linkedin_ai_jobs_dec2026.csv](./linkedin-b2b-dec2026/linkedin_ai_jobs_dec2026.csv) · [summary.json](./linkedin-b2b-dec2026/summary.json) | [LinkedIn Ad Library](https://apify.com/spiky_closet/linkedin-ad-library-scraper) · [LinkedIn Jobs](https://apify.com/spiky_closet/linkedin-jobs-scraper) |
| 5 | **SEC EDGAR Form D & Form 4** | `201` (`101` Form D + `100` Form 4) | **`$1.06B`** total sold disclosed (`53.5%` SAFE/convertible; 2 zero-sold `$999B`/`$990B` placeholder LLC filings flagged in `summary.json`) · Form 4: `60` buys vs `40` sells, `48.0%` C-suite | [form_d_dec2026.csv](./sec-edgar-dec2026/form_d_dec2026.csv) · [form_4_dec2026.csv](./sec-edgar-dec2026/form_4_dec2026.csv) · [summary.json](./sec-edgar-dec2026/summary.json) | [SEC EDGAR MCP](https://apify.com/spiky_closet/sec-funding-insider-mcp) |
| 6 | **B2B Buying Signals (50 Companies)** | `50` | **`47/50`** ATS boards (`7,998` live open roles, `328` fresh 7d) · **`49/50`** active Google Ads · **`40/50`** `/pricing` (`80.0%`) · **`34/50`** `/llms.txt` (`68.0%`) · **`12/50`** SEC matches (`klaviyo.com` `55/100`) | [b2b_buying_signals_50.csv](./b2b-buying-signals-dec2026/b2b_buying_signals_50.csv) · [summary.json](./b2b-buying-signals-dec2026/summary.json) | [SignalRadar](https://apify.com/spiky_closet/b2b-buying-signals-radar) |

---

## Charts

![Ours - SiteBrief Open Dataset: 200 AI, DevTool & B2B SaaS Websites](../assets/datasets/ai_saas_200_llms_pricing_dec2026.png)

![Ours - RoleSignal ATS Open Dataset: 800 Live Jobs Across 4 Platforms](../assets/datasets/ats_jobs_4platforms_dec2026.png)

![Ours - SignalRadar Open Dataset: 50 B2B SaaS & Public Tech Signals](../assets/datasets/b2b_buying_signals_50_dec2026.png)

---

## Refresh Any Dataset in One Command

```bash
# Refresh the 200 AI & SaaS contacts + /pricing + /llms.txt dataset via Apify API
curl -sS -X POST "https://api.apify.com/v2/acts/spiky_closet~website-contacts-pricing-intel/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["linear.app", "vercel.com", "stripe.com"], "includePricing": true, "includeLlmsTxt": true, "includeDns": true}'

# Pull fresh live Ashby jobs with salary & remote flags
curl -sS -X POST "https://api.apify.com/v2/acts/spiky_closet~ashby-jobs-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"companySlugs": ["openai", "linear", "vercel", "ramp"], "maxItems": 100}'

# Score 50 B2B accounts in one call with SignalRadar (5 engines + ATS history + /pricing diff)
curl -sS -X POST "https://api.apify.com/v2/acts/spiky_closet~b2b-buying-signals-radar/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["klaviyo.com", "datadoghq.com", "ramp.com", "linear.app"], "sinceDays": 14, "includePricingDiff": true, "includeSec": true}'
```

*Note on data notes & outliers:* Every number above is computed directly from the saved CSVs inside `summary.json`. In `lever_jobs.csv`, global index keyword matching returned a mixed pool including non-engineering roles (kept unfiltered in CSV for transparency). In `form_d_dec2026.csv`, two zero-sold placeholder filings (`$999B`, `$990B`) are preserved in the CSV and explicitly called out under `outlierOfferingsOver10B` in `summary.json`.
