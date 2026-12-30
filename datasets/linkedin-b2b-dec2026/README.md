# LinkedIn B2B Ads and AI Jobs Dataset

This December 2026 snapshot contains 328 deduplicated rows collected on December 29, 2026 across 228 public LinkedIn B2B ads from 12 software brands and 100 LinkedIn AI and backend job listings verified against live ATS boards. Zero cookies, logins, or personal profiles were used.

## Measured Highlights

Across the 228 sampled ads, Single Image Ads accounted for 166 creatives (`72.8%`), Video Ads for 41 creatives (`18.0%`), and Message Ads for 13 creatives. Nine creatives (`3.95%`) were Thought Leader ads. Snowflake showed the highest reported search inventory at 11,156 active ads, followed by Datadog at 6,170 and Notion at 5,965.

Across the 100 sampled job listings spanning 72 companies posted between December 22 and December 29, 2026, 57 listings (`57.0%`) matched an indexed ATS company and 25 (`25.0%`) verified live on the employer ATS board. Platform matches split across Ashby (17), Greenhouse (17), Workday (16), Lever (5), and Oracle HCM (2).

## Included Files

| File | Rows | Description |
| :--- | :---: | :--- |
| `linkedin_b2b_ads_dec2026.csv` | 228 | Public LinkedIn B2B ads across 12 SaaS advertisers |
| `linkedin_ai_jobs_dec2026.csv` | 100 | LinkedIn AI and backend roles cross checked against live ATS boards |
| `summary.json` | 1 | Computed ad format and ATS verification statistics |

## Refresh Live With Apify Free Tier

Apify includes `$5` in free monthly credits with a `$0` start fee, so you can pull fresh competitor ad creatives and verified employer apply links without risking an account login.

[Run LinkedIn Ad Library Scraper on Apify](https://apify.com/spiky_closet/linkedin-ad-library-scraper)

[Run LinkedIn Jobs and ATS Verifier on Apify](https://apify.com/spiky_closet/linkedin-jobs-scraper)

```bash
curl -sS -X POST "https://api.apify.com/v2/acts/spiky_closet~linkedin-ad-library-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"companies": ["HubSpot", "Linear", "Datadog"], "maxItems": 30}'
```
