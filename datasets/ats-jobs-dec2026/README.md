# Four Platform ATS Jobs Dataset

This December 2026 snapshot includes 800 live job postings collected on December 29, 2026, with 200 postings each from Ashby, Greenhouse, Workday, and Lever. Zero personal recruiter names or private profiles are included in any CSV.

## Measured Highlights

Ashby leads salary transparency at `65.5%` disclosed with a median range of `$204,000` to `$282,000` and `27.0%` remote roles. Greenhouse shows `40.5%` salary disclosure (`$122,080` to `$159,000` median) and `18.5%` remote roles.

Workday records `39.5%` salary disclosure across 8 enterprise employers (`$140,300` to `$243,300` median) and `6.0%` remote roles. Lever records `37.5%` salary disclosure (`$108,000` to `$140,000` median) and the highest remote share at `36.5%`. In `lever_jobs.csv`, broad keyword matching kept non engineering roles in the unfiltered pool for transparency.

## Included Files

| File | Rows | Description |
| :--- | :---: | :--- |
| `ashby_jobs.csv` | 200 | Live Ashby startup job postings with pay and remote flags |
| `greenhouse_jobs.csv` | 200 | Live Greenhouse job postings with pay and location data |
| `workday_jobs.csv` | 200 | Live Workday enterprise postings across 8 employers |
| `lever_jobs.csv` | 200 | Live Lever job postings including remote roles |
| `summary.json` | 1 | Computed cross platform summary statistics |

## Refresh Live With Apify Free Tier

Apify provides `$5` in free monthly credits with a `$0` start fee, which covers thousands of fresh live job lookups across all four platforms.

[Run Ashby Jobs Scraper on Apify](https://apify.com/spiky_closet/ashby-jobs-scraper)

[Run Greenhouse Jobs Scraper on Apify](https://apify.com/spiky_closet/greenhouse-jobs-scraper)

[Run Workday Jobs Scraper on Apify](https://apify.com/spiky_closet/workday-jobs-scraper)

[Run Lever Jobs Scraper on Apify](https://apify.com/spiky_closet/lever-jobs-scraper)

```bash
curl -sS -X POST "https://api.apify.com/v2/acts/spiky_closet~ashby-jobs-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"companySlugs": ["openai", "linear", "vercel", "ramp"], "maxItems": 100}'
```
