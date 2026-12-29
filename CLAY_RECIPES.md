# Clay HTTP API Enrichment Recipes

Copy-paste HTTP configs for Clay tables calling our Apify Standby endpoints. All endpoints use `Authorization: Bearer YOUR_APIFY_TOKEN`. Free Apify accounts include $5/mo credit.

## 1. StackScope Tech Stack, Ad Pixels & DNS SaaS ($0.45 per 1,000 domains, $0.30 Gold+)

Detects 292 unique HTTP & DNS technologies (226 HTTP + 88 TXT/SPF + 10 MX rules), static GTM ad pixels, and 67 unique DNS TXT SaaS tools with flat CSV summary columns.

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

## 2. SiteBrief Website Contacts, MX Check, Forms & Pricing

Extracts verified emails (including decoded Cloudflare protected addresses), MX status, contact form URLs, and live `/pricing` tiers.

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

## 3. RoleSignal Unified 17-ATS Hiring Signals

Screens a domain across 13 auto-detected ATS platforms (`Ashby`, `Greenhouse`, `Lever`, `SmartRecruiters`, `Workday`, `BambooHR`, `Recruitee`, `Workable`, `Personio`, `Gem`, `Teamtailor`, `Pinpoint`, `Rippling`) in one call.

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

Checks whether a domain runs active Google Search, YouTube, or Display ads and returns date window and match confidence.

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

## 5. FilingSignal SEC Form D Startup Funding Feed

Pulls recent US operating startup funding rounds from official SEC EDGAR Form D filings with SPVs and pooled funds filtered out.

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

## 6. Workday Jobs Scraper & Global Enterprise Careers ($0.09 / 1K jobs, $0.06 Gold+, $0 start fee)

Pulls live roles across 2,687 Workday portals (1,472 employers, 379K+ live jobs) plus keyless Oracle Cloud HCM, Eightfold, and 12-ATS fallback.

- Method: `POST`
- Endpoint: `https://spiky-closet--workday-jobs-scraper.apify.actor/jobs` (or `/screen` for 1-row summaries)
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

## 7. LinkedIn Ad Library Scraper & EU DSA Ads ($0.20/1K cards, $0.40/1K full EU DSA Gold+, $0.40/$0.80 Free, $0.0005 start fee)

Cookie-free pure Go HTTP scraper for LinkedIn Ad Library with residential proxies included, EU DSA impressions, country reach %, payer name, targeting facets, MP4 video renditions, Employer Brand ads, and direct `lnkd.in` shortlink unwrapping (`$0` proxy bandwidth). Filtered-out ads and `not_found_or_failed` IDs cost `$0`.

- Method: `POST`
- Endpoint: `https://spiky-closet--linkedin-ad-library-scraper.apify.actor/search`
- Headers:
  - `Authorization`: `Bearer YOUR_APIFY_TOKEN`
  - `Content-Type`: `application/json`
- Body (exact numeric `companyIds` recommended; or replace with `"companies": ["{{Company Name}}"]` when you only have a name):

```json
{
  "companyIds": ["{{LinkedIn Company ID}}"],
  "countries": ["DE"],
  "dateOption": "last-30-days",
  "adFormats": ["SINGLE_IMAGE", "VIDEO"],
  "includeDetails": true,
  "resolveDestinationUrls": true,
  "maxItems": 12
}
```

- Cheap active-ad screening alternative (`onlyTotal: true`, `$0.0001` per query, 1 upstream request):

```json
{
  "companyIds": ["{{LinkedIn Company ID}}"],
  "countries": ["DE"],
  "onlyTotal": true
}
```

- Useful fields to map as Clay columns:
  - `summary.totalAdsInSearch` (or `totals[0].totalAdsInSearch` when `onlyTotal: true`)
  - `ads[0].advertiserName`, `ads[0].payer`
  - `ads[0].format`, `ads[0].isActive`, `ads[0].daysRunning`
  - `ads[0].totalImpressionsRaw`, `ads[0].totalImpressionsMin`, `ads[0].totalImpressionsMax`
  - `ads[0].topCountry`, `ads[0].topCountryPct`
  - `ads[0].targetingIncluded`, `ads[0].targetingExcluded`
  - `ads[0].resolvedDestinationUrls[0]`, `ads[0].primaryDestinationUrl`, `ads[0].bodyText`, `ads[0].adUrl`
  - Standby caps: 1 query per request (`maxItems` up to `24` list / `12` detail on Free; `100` list / `12` detail on Paid). Batch-only fields (`webhookUrl`, `mode: "new-only"`, `proxyConfiguration`/`customProxies`) return `HTTP 400` on Standby.

## 8. SignalRadar B2B Buying Signals, Hiring Velocity & Pricing Diffs

1-call B2B buying signal radar uniting R2 4-ATS daily hiring velocity, SaaS `/pricing` tier & PLG diffs, Google Ads activity, StackScope ad pixels, SiteBrief contacts & `/llms.txt`, and SEC Form D/8-K catalysts into a deterministic `0–100` `signalScore`, `signalTier`, `triggers[]`, and `outreachHook`.

- Method: `POST`
- Endpoint: `https://spiky-closet--b2b-buying-signals-radar.apify.actor/signals`
- Headers:
  - `Authorization`: `Bearer YOUR_APIFY_TOKEN`
  - `Content-Type`: `application/json`
- Body (max `25` domains per Standby call):

```json
{
  "domains": ["{{Company Domain}}"],
  "sinceDays": 14,
  "includePricingDiff": true,
  "includeSec": true
}
```

- Useful fields to map as Clay columns:
  - `items[0].signalScore`, `items[0].signalTier` (`hot` / `warm` / `cold`)
  - `items[0].triggers`, `items[0].outreachHook`
  - `items[0].hiring.ats`, `items[0].hiring.currentOpenJobs`, `items[0].hiring.delta7d`, `items[0].hiring.medianSalaryMidUsd`
  - `items[0].pricing.changed`, `items[0].pricing.changeSummary`, `items[0].pricing.pricingSummary`
  - `items[0].ads.hasActiveAds`, `items[0].tech.adsSummary`, `items[0].contacts.bestEmail`, `items[0].contacts.llmsTxtUrl`
  - `items[0].sec.matched`
