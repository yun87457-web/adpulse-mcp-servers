# Clay HTTP API Enrichment Recipes

Copy-paste HTTP API enrichment configs for Clay tables using the six Apify Standby endpoints.

All endpoints use standard Bearer auth (`Authorization: Bearer YOUR_APIFY_TOKEN`). Free Apify accounts include $5/month in credit, so you can test thousands of rows before paying anything.

## 1. Tech Stack, Ad Pixels, and DNS SaaS ($0.90 per 1,000 domains)

Use this to enrich a `Company Domain` column with flat CSV columns (`cmsSummary`, `ecommerceSummary`, `analyticsSummary`, `adsSummary`, `crmSummary`, `hostingSummary`, `aiDevToolsSummary`) and paid ad pixel flags.

- Method: `POST`
- Endpoint: `https://spiky-closet--tech-stack-ad-pixel-detector.apify.actor/scan`
- Headers:
  - `Authorization`: `Bearer YOUR_APIFY_TOKEN`
  - `Content-Type`: `application/json`
- Body:

```json
{
  "domains": ["{{Company Domain}}"],
  "checkDns": true,
  "unpackGtm": true
}
```

- Useful fields to map as Clay columns:
  - `items[0].hasAdPixels`
  - `items[0].adsSummary`
  - `items[0].cmsSummary`
  - `items[0].crmSummary`
  - `items[0].hostingSummary`
  - `items[0].emailProvider`
  - `items[0].scanConfidence`

## 2. Website Contacts, MX Check, Contact Forms, and Pricing

Use this when you want verified emails (including decoded Cloudflare protected emails), MX deliverability status, contact form URLs, and live SaaS pricing tiers in one column.

- Method: `POST`
- Endpoint: `https://spiky-closet--website-contacts-pricing-intel.apify.actor/enrich`
- Headers:
  - `Authorization`: `Bearer YOUR_APIFY_TOKEN`
  - `Content-Type`: `application/json`
- Body:

```json
{
  "domains": ["{{Company Domain}}"],
  "includePricing": true,
  "includeDns": true,
  "includeLlmsTxt": true
}
```

- Useful fields to map:
  - `results[0].primaryEmails`
  - `results[0].emailVerificationStatus`
  - `results[0].contactFormUrl`
  - `results[0].pricingSummary`
  - `results[0].socialLinksSummary`
  - `results[0].dns.emailProvider`

## 3. Unified 9-ATS Hiring Signals

Screens a company domain across Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, and Personio in one call.

- Method: `POST`
- Endpoint: `https://spiky-closet--ats-jobs-hiring-intel.apify.actor/screen`
- Headers:
  - `Authorization`: `Bearer YOUR_APIFY_TOKEN`
  - `Content-Type`: `application/json`
- Body:

```json
{
  "companies": ["{{Company Domain}}"]
}
```

- Useful fields to map:
  - `summaries[0].ats`
  - `summaries[0].totalOpenJobs`
  - `summaries[0].freshJobs7d`
  - `summaries[0].medianSalaryUsd`
  - `summaries[0].remotePct`
  - `summaries[0].topJdTechSignals`

## 4. Google Ads Active Spend Screening

Checks whether a domain is running active Google Search, YouTube, or Display ads and returns date window metadata plus match confidence.

- Method: `POST`
- Endpoint: `https://spiky-closet--google-ads-transparency-scraper.apify.actor/screen`
- Headers:
  - `Authorization`: `Bearer YOUR_APIFY_TOKEN`
  - `Content-Type`: `application/json`
- Body:

```json
{
  "domains": ["{{Company Domain}}"],
  "dateRangePreset": "LAST_30_DAYS"
}
```

- Useful fields to map:
  - `items[0].hasActiveAds`
  - `items[0].activityStatus`
  - `items[0].adCountRange`
  - `items[0].matchConfidence`
  - `items[0].latestAdDate`

## 5. SEC Form D Startup Funding Lead Feed

Pulls recent US operating startup funding rounds from official SEC EDGAR Form D filings with SPVs and pooled funds filtered out, plus pre-formatted outbound fields.

- Method: `POST`
- Endpoint: `https://spiky-closet--sec-funding-insider-mcp.apify.actor/funding`
- Headers:
  - `Authorization`: `Bearer YOUR_APIFY_TOKEN`
  - `Content-Type`: `application/json`
- Body:

```json
{
  "daysBack": 7,
  "excludeFunds": true,
  "excludeSpvs": true,
  "minAmountSoldUsd": 1000000,
  "maxResults": 25
}
```

- Useful fields to map:
  - `items[*].cleanCompanyName`
  - `items[*].leadHeadline`
  - `items[*].ceoName`
  - `items[*].relatedPersonNames`
  - `items[*].linkedinSearchUrl`
  - `items[*].totalAmountSoldUsd`
  - `items[*].city` and `items[*].stateOrCountry`

## 6. Workday Jobs Scraper & Global Enterprise Careers ($1.00 / 1K jobs, $0 start fee)

Pulls live Workday job openings across 2,687 verified enterprise portals (plus keyless Oracle Cloud HCM, Eightfold, and 12-ATS fallback) with USD salaries, 135+ tech signals, and SEC/Wikidata firmographics — or screens any company into 1 hiring-signal summary row.

- Method: `POST`
- Endpoint: `https://spiky-closet--workday-jobs-scraper.apify.actor/jobs` (or `/screen` for 1-row-per-company summaries)
- Headers:
  - `Authorization`: `Bearer YOUR_APIFY_TOKEN`
  - `Content-Type`: `application/json`
- Body (per-company enrichment):

```json
{
  "companies": ["{{Company Domain}}"],
  "locations": ["US"],
  "maxItems": 10,
  "includeDescription": false
}
```

- Useful fields to map:
  - `items[*].title`, `items[*].location`, `items[*].countryCode`
  - `items[*].salaryAnnualMinUsd`, `items[*].salaryAnnualMaxUsd`
  - `items[*].techStack`, `items[*].seniority`, `items[*].normalizedDepartment`
  - `items[*].companyTicker`, `items[*].companyEmployeeCount`, `items[*].applyUrl`
