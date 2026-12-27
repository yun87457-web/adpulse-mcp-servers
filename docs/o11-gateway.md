# AdPulse Labs | o11 Production Gateway Docs (`api.openagentgateway.shop`)

**Independent Provider:** AdPulse Labs (`https://github.com/yun87457-web/adpulse-mcp-servers`) | **Portal:** `https://openagentgateway.shop/`  
**Base URLs:** `https://api.openagentgateway.shop/<prefix>` (APIs 1 to 9), `https://linkedin.openagentgateway.shop` (API 10), and `https://linkedin.openagentgateway.shop/adlib` (API 11)  
**Affiliation Notice:** AdPulse Labs runs these Go data APIs independently. We are not affiliated with Workday, Greenhouse Software, Ashby, Lever, Employ Inc., LinkedIn, Microsoft, SmartRecruiters, BambooHR, Recruitee, Workable, Personio, Google LLC, BuiltWith, Wappalyzer, or the U.S. Securities and Exchange Commission (SEC).

---

## Authentication

All data routes require a static `X-O11-Secret` header injected automatically by o11:

```http
X-O11-Secret: <managed-by-o11>
```

- **Auth failure status codes:** `https://api.openagentgateway.shop/<prefix>` (APIs 1 to 9) returns `HTTP 401` `{"error": "unauthorized"}` on missing or invalid `X-O11-Secret`. `https://linkedin.openagentgateway.shop` (APIs 10 and 11) returns `HTTP 403`. Neither status is billed.
- Unauthenticated health checks live at `GET /healthz` and `GET /<prefix>/healthz`, returning `HTTP 200` `{"status": "ok"}`.

---

## o11 Pricing & Billing Rules

| Tier | Endpoint Pattern | Price on o11 | Batch Cap on o11 |
|---|---|---:|---|
| Lightweight Detect / Lookup | `/detect`, `/scan` (single), `/ticker/{symbol}`, `/funding`, `/insiders`, `/insiders/clusters`, `/events`, `/financials`, `/activist`, `/holdings`, `/filings`, `/sections`, `/risk-diff`, `/screener` | `$0.0005` to `$0.001` / call | 1 target |
| Single Search / Enrich / Org Tree | `/jobs`, `/departments`, `/offices`, `/teams`, `/search`, `/enrich` (GET), `/markdown` | `$0.001` / call | 1 target / query |
| Multi-Target Batch | `POST /screen`, `POST /scan`, `POST /enrich` | `$0.005` / call | Max 10 targets per request |

- **Empty responses & mixed batches:** On o11 (`chargeOn: success`), every `HTTP 200` response bills once at the flat endpoint price. That includes empty arrays (`{"count": 0, "items": []}`), `detected: false`, unreachable domains (`scanStatus: "unreachable"`, `status: "nothing_found"`, `"dns_error"`), and mixed batches.
- **Unbilled errors:** `HTTP 400` (bad params or >10 batch targets), `401` (invalid secret on `api.openagentgateway.shop`), `403` (invalid secret on `linkedin.openagentgateway.shop`), `404` (unknown ticker or route), `424` (upstream unreachable), and `429` (rate limit) are **not billed**.

---

## Pagination & Result Limits (ATS `/jobs` Routes)

On `/workday/jobs`, `/greenhouse/jobs`, `/ashby/jobs`, `/lever/jobs`, and `/rolesignal/jobs`:
- Use **`maxItems`** (integer, default `100`, max `500`) to cap returned postings.
- **`limit` is ignored** by the server. Passing `limit=10` returns up to `100` jobs (or the whole board when smaller).
- Responses return a single non-paginated list (`count` equals `len(items)`). To narrow matches, pass `titleKeywords`, `locations`, `departments`, `workplaceTypes`, `minSalaryUsd`, or `company`.

---

## 1. Workday Global Careers API (`#workday`) {#workday}

**Base URL:** `https://api.openagentgateway.shop/workday` | **Coverage:** 2,687 live portals, 1,472 employers, 379K+ live jobs.

| Method & Path | o11 Price | Required Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /detect` | `$0.0005` | `company` (name, domain, or slug) | `detected`, `platform`, `slug`, `boardUrl`, `workdayHost`, `workdayTenant`, `workdaySite`, ... |
| `GET /jobs` | `$0.001` | `company` (or `domain` / `slugs`) **OR** `searchAllCompanies=true` | `count`, `items` |
| `POST /screen` | `$0.005` | JSON `{"companies": [...]}` (max 10) | `count`, `summaries` |

- **Cross-ATS fallback on `/detect`:** `/detect` checks Workday first and falls back to other ATS platforms when missing (e.g. `company=stripe` resolves `platform: "greenhouse"`). Check the returned `platform` field.
- **Required identifier on `/jobs`:** Keyword-only `GET /jobs` calls return `HTTP 400`. Pass `company=...` or `searchAllCompanies=true`.

**Success Example (`GET /detect?company=nvidia`):**
```json
{
  "input": "nvidia",
  "companyName": "NVIDIA",
  "companyDomain": "nvidia.com",
  "platform": "workday",
  "slug": "nvidia",
  "boardUrl": "https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite",
  "workdayHost": "nvidia.wd5.myworkdayjobs.com",
  "workdayTenant": "nvidia",
  "workdaySite": "NVIDIAExternalCareerSite",
  "detectedVia": "workday_directory",
  "jobCountHint": 2000,
  "detected": true
}
```

**Success Example (`POST /screen`):**
```json
{
  "count": 1,
  "summaries": [
    {
      "recordType": "company_summary",
      "companyName": "NVIDIA",
      "companyDomain": "nvidia.com",
      "companySlug": "nvidia",
      "ats": "workday",
      "boardUrl": "https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite",
      "status": "ok",
      "totalOpenJobs": 500,
      "boardTotalJobs": 2000
    }
  ]
}
```

**Empty Response (`GET /jobs?company=nvidia&titleKeywords=nonexistentrole&maxItems=5`, HTTP 200, charged):**
```json
{"count": 0, "items": []}
```

---

## 2. Greenhouse Global Boards API (`#greenhouse`) {#greenhouse}

**Base URL:** `https://api.openagentgateway.shop/greenhouse` | **Coverage:** 5,650 live US & EU boards, 191K+ jobs, refreshed every 2 hours.

| Method & Path | o11 Price | Required Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /detect` | `$0.0005` | `company` | `detected`, `platform`, `slug`, `boardUrl`, `boardTotalJobs`, ... |
| `GET /jobs` | `$0.001` | `company` **OR** `searchAllCompanies=true`; optional `maxItems` (default 100, max 500) | `count`, `items` |
| `GET /departments` | `$0.001` | `company` | `count`, `departments` |
| `GET /offices` | `$0.001` | `company` | `count`, `offices` |
| `POST /screen` | `$0.005` | JSON `{"companies": [...]}` (max 10) | `count`, `summaries` |

**Success Example (`GET /detect?company=stripe`):**
```json
{
  "input": "stripe",
  "companyName": "Stripe",
  "companyDomain": "stripe.com",
  "platform": "greenhouse",
  "slug": "stripe",
  "boardUrl": "https://job-boards.greenhouse.io/stripe",
  "detectedVia": "greenhouse_directory_brand",
  "boardTotalJobs": 721,
  "detected": true
}
```

**Empty Response (`GET /jobs?company=stripe&titleKeywords=nonexistentrole&maxItems=5`, HTTP 200, charged):**
```json
{"count": 0, "items": []}
```

---

## 3. Ashby Startup Careers API (`#ashby`) {#ashby}

**Base URL:** `https://api.openagentgateway.shop/ashby` | **Coverage:** 3,771 live boards, 66.9K+ jobs, 614 YC startups, refreshed every 2 hours.

| Method & Path | o11 Price | Required Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /detect` | `$0.0005` | `company` | `detected`, `platform`, `slug`, `boardUrl`, `boardTotalJobs`, ... |
| `GET /jobs` | `$0.001` | `company` **OR** `searchAllCompanies=true`; optional `maxItems` (default 100, max 500) | `count`, `items` |
| `GET /teams` | `$0.001` | `company` | `count`, `teams` |
| `GET /departments` | `$0.001` | `company` | `count`, `departments` |
| `POST /screen` | `$0.005` | JSON `{"companies": [...]}` (max 10) | `count`, `summaries` |

**Success Example (`GET /detect?company=linear`):**
```json
{
  "input": "linear",
  "companyName": "Linear",
  "companyDomain": "linear.app",
  "platform": "ashby",
  "slug": "linear",
  "boardUrl": "https://jobs.ashbyhq.com/linear",
  "detectedVia": "ashby_directory_slug",
  "boardTotalJobs": 30,
  "detected": true
}
```

**Empty Response (`GET /jobs?company=linear&titleKeywords=nonexistentrole&maxItems=5`, HTTP 200, charged):**
```json
{"count": 0, "items": []}
```

---

## 4. RoleSignal 17-ATS Hiring Detector (`#rolesignal`) {#rolesignal}

**Base URL:** `https://api.openagentgateway.shop/rolesignal`

**Supported ATS Systems (13 auto-detected + 2 explicit URL):**
- **13 auto-detected:** `ashby`, `greenhouse`, `lever`, `smartrecruiters`, `workday`, `bamboohr`, `recruitee`, `workable`, `personio`, `gem`, `teamtailor`, `pinpoint`, `rippling`.
- **2 explicit career-URL platforms:** `oracle` (Oracle Recruiting Cloud), `eightfold` (Eightfold).

| Method & Path | o11 Price | Required Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /detect` | `$0.0005` | `company` (domain, work email, career URL, or slug) | `detected`, `platform`, `slug`, `boardUrl`, `jobCountHint`, ... |
| `GET /jobs` | `$0.001` | `company`; optional `titleKeywords`, `maxItems` (default 100, max 500) | `count`, `items` |
| `POST /screen` | `$0.005` | JSON `{"companies": [...]}` (max 10) | `count`, `summaries` |

**Success Example (`GET /detect?company=stripe.com`):**
```json
{
  "input": "stripe.com",
  "companyName": "Stripe",
  "companyDomain": "stripe.com",
  "platform": "greenhouse",
  "slug": "stripe",
  "boardUrl": "https://boards.greenhouse.io/stripe",
  "detectedVia": "probe",
  "jobCountHint": 721,
  "detected": true
}
```

**Empty Response (`GET /jobs?company=stripe.com&titleKeywords=nonexistentrole&maxItems=5`, HTTP 200, charged):**
```json
{"count": 0, "items": []}
```

---

## 5. AdPulse Google Ads Transparency Search (`#adpulse`) {#adpulse}

**Operator:** Independently operated by **AdPulse Labs** (not affiliated with Google LLC).  
**Base URL:** `https://api.openagentgateway.shop/adpulse`

| Method & Path | o11 Price | Required Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /search` | `$0.001` | `query` (domain, brand, or `AR...` advertiser ID); optional `region` (`US`, `DE`, `EU`), `format`, `includeAdText`, `maxResults` (max 50) | `count`, `items` |
| `POST /screen` | `$0.005` | JSON `{"domains": [...], "region": "US"}` (max 10) | `count`, `items` |

**Success Example with EU DSA Reach (`GET /search?query=shopify.com&region=DE&includeAdText=true&maxResults=2`):**
```json
{
  "count": 1,
  "items": [
    {
      "advertiserId": "AR01625195283841286145",
      "advertiserName": "Shopify Inc.",
      "creativeId": "CR16963135788395003905",
      "format": "TEXT",
      "domain": "shopify.com",
      "firstShownAt": "2022-08-13T07:00:00Z",
      "lastShownAt": "2026-12-26T21:29:42Z",
      "impressionsMin": 80000,
      "impressionsMax": 90000,
      "platforms": ["SHOPPING", "SEARCH", "YOUTUBE"],
      "platformImpressions": [
        {"platform": "SEARCH", "impressionsMin": 40000, "impressionsMax": 45000},
        {"platform": "YOUTUBE", "impressionsMin": 30000, "impressionsMax": 35000}
      ],
      "regionStats": [
        {"countryCode": "FR", "impressionsMin": 2000, "impressionsMax": 3000}
      ]
    }
  ]
}
```

**Success Example (`POST /screen`):**
```json
{
  "count": 1,
  "items": [
    {
      "input": "shopify.com",
      "normalizedTarget": "shopify.com",
      "hasActiveAds": true,
      "activityStatus": "active_7d",
      "sampleAdCount": 40,
      "advertiserId": "AR01625195283841286145",
      "advertiserName": "Shopify Inc.",
      "latestAdShownAt": "2026-12-26T21:30:43Z",
      "formatsObserved": ["TEXT", "IMAGE", "VIDEO"]
    }
  ]
}
```

**Empty Response (`GET /search?query=nonexistent-domain-xyz.example&region=US`, HTTP 200, charged):**
```json
{"count": 0, "items": []}
```

---

## 6. StackScope Tech Stack & Ad Pixels (`#stackscope`) {#stackscope}

**Base URL:** `https://api.openagentgateway.shop/stackscope`  
**Verified Coverage:** **226** web technology signatures, static Google Tag Manager (`gtm.js`) ad pixel unpacking, and **69** DNS TXT/SPF enterprise SaaS verification rules plus MX/DMARC email provider detection.

| Method & Path | o11 Price | Required Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /scan` | `$0.0005` | `domain`; optional `unpackGtm=true`, `checkDns=true`, `skipHttp=false` | `count`, `items` |
| `POST /scan` | `$0.005` | JSON `{"domains": [...], "unpackGtm": true, "checkDns": true}` (max 10) | `count`, `items` |

- Both `GET /scan` and `POST /scan` return `{"count": N, "items": [...]}`. Each item contains `technologies`, `technologyNames`, `verifiedDnsSaaS`, and `adPlatforms`.

**Success Example (`GET /scan?domain=stripe.com&unpackGtm=true&checkDns=true`):**
```json
{
  "count": 1,
  "items": [
    {
      "domain": "stripe.com",
      "finalUrl": "https://stripe.com/",
      "scanStatus": "full",
      "httpStatus": 200,
      "hasAdPixels": false,
      "emailProvider": "Google Workspace",
      "dmarcPolicy": "reject",
      "verifiedDnsSaaS": ["Stripe", "OpenAI", "Anthropic", "Cursor", "Notion", "Linear"],
      "totalTechnologies": 19,
      "technologyNames": ["Nginx", "Vercel", "Stripe", "OpenAI", "Anthropic"],
      "technologies": [
        {"name": "Vercel", "category": "CDN & Hosting", "confidence": 0.99}
      ]
    }
  ]
}
```

**Unreachable Domain Response (`GET /scan?domain=no-such-domain-99999.com`, HTTP 200, charged):**
```json
{
  "count": 1,
  "items": [
    {
      "domain": "no-such-domain-99999.com",
      "scanStatus": "unreachable",
      "httpStatus": 0,
      "totalTechnologies": 0,
      "technologyNames": [],
      "technologies": [],
      "error": "network connection failed"
    }
  ]
}
```

---

## 7. SiteBrief Contacts, Pricing & llms.txt (`#sitebrief`) {#sitebrief}

**Base URL:** `https://api.openagentgateway.shop/sitebrief`

| Method & Path | o11 Price | Required Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /enrich` | `$0.001` | `domain`; optional `includePricing=true`, `includeLlmsTxt=true`, `maxPagesPerDomain` (1 to 6) | Single-domain object (`domain`, `status`, `bestEmail`, `emails`, `phones`, `socialLinks`, `dns`, `companyBrief`, ...) |
| `POST /enrich` | `$0.005` | JSON `{"domains": [...], "includePricing": true, "maxPagesPerDomain": 2}` (max 10) | `count`, `items` |
| `GET /markdown` | `$0.001` | `url` (public `http://` or `https://` URL) | `url`, `statusCode`, `title`, `markdown`, `wordCount`, `latencyMs` |

- **o11 Billing Note:** Unlike Apify pay-per-event billing, o11 charges per HTTP `200` call (`$0.001` GET, `$0.005` POST). Zero-contact `200` lookups (`nothing_found`, `dns_error`) bill once. Non-200 errors (`400`, `401`, `424`) are unbilled.

**Single-Domain Success Example (`GET /enrich?domain=linear.app&includePricing=true&includeLlmsTxt=true`):**
```json
{
  "domain": "linear.app",
  "finalDomain": "linear.app",
  "status": "found",
  "statusReason": "1 email(s), 0 phone(s)",
  "statusCode": 200,
  "companyName": "Linear",
  "bestEmail": "hello@linear.app",
  "emails": [
    {"email": "hello@linear.app", "role": "general", "sourcePage": "https://linear.app/contact", "deliverabilityHint": "valid_mx_role"}
  ],
  "contactFormUrl": "https://linear.app/contact",
  "socialLinks": {
    "github": "https://github.com/linear",
    "x": "https://x.com/linear",
    "youtube": "https://youtube.com/@linear"
  },
  "dns": {"hasMx": true, "hasSpf": true, "emailProvider": "Google Workspace"},
  "briefSource": "llms.txt",
  "llmsTxtUrl": "https://linear.app/llms.txt"
}
```

**Batch Success Example (`POST /enrich` with `{"domains": ["stripe.com"]}`):**
```json
{
  "count": 1,
  "items": [
    {
      "domain": "stripe.com",
      "status": "found",
      "statusCode": 200,
      "companyName": "Stripe",
      "bestEmail": "sales@stripe.com",
      "bestPhone": "+18889262289",
      "emails": [{"email": "sales@stripe.com", "role": "sales"}],
      "phones": ["+18889262289"],
      "socialLinks": {"x": "https://twitter.com/stripe"}
    }
  ]
}
```

**Empty / DNS Miss Response (`GET /enrich?domain=nonexistent-domain-xyz.invalid`, HTTP 200, charged):**
```json
{
  "domain": "nonexistent-domain-xyz.invalid",
  "status": "dns_error",
  "statusCode": 0,
  "htmlInspected": false,
  "scanConfidence": "error",
  "error": "lookup nonexistent-domain-xyz.invalid: no such host"
}
```

---

## 8. FilingSignal SEC EDGAR Intelligence (`#sec`) {#sec}

**Operator:** Independently operated by **AdPulse Labs** (not affiliated with the U.S. SEC).  
**Base URL:** `https://api.openagentgateway.shop/sec`

| Method & Path | o11 Price | Required / Key Query Params | Top-Level Response Keys |
|---|---:|---|---|
| `GET /ticker/{symbol}` | `$0.0005` | Path `{symbol}` (e.g. `AAPL`) | `company`, `latestFinancials`, `recentEvents`, `recentInsiderTrades` |
| `GET /funding` | `$0.0005` | Optional `days=14`, `excludeSpvs=true`, `minAmountSoldUsd`, `maxResults` | `count`, `items` |
| `GET /insiders` | `$0.001` | Optional `tickers=AAPL`, `days=60`, `maxResults` | `count`, `items` |
| `GET /insiders/clusters` | `$0.001` | Optional `days=30`, `minBuyers=2`, `maxResults` | `count`, `items` |
| `GET /events` | `$0.001` | Optional `tickers=AAPL`, `days=60`, `maxResults` | `count`, `items` |
| `GET /financials` | `$0.001` | Required `tickers` (CSV of tickers or 10-digit CIKs, e.g. `tickers=AAPL` or `tickers=0000320193`) | `count`, `items` |
| `GET /activist` | `$0.001` | Optional `days=30`, `tickers`, `maxResults` | `count`, `items` |
| `GET /holdings` | `$0.001` | Optional `tickers=NVDA`, `holdingQuery`, `maxResults` | `count`, `items` |
| `GET /filings` | `$0.001` | Required `tickers` (ticker or 10-digit CIK); optional `forms=10-K,10-Q`, `maxResults` | `count`, `items` |
| `GET /sections` | `$0.001` | Required `tickers` **OR** `accessionNumber` (optional `cik` hint); optional `forms=10-K`, `targetSections=1A` | `count`, `items` |
| `GET /risk-diff` | `$0.001` | Required `tickers` (ticker or 10-digit CIK) | `count`, `items` |
| `GET /screener` | `$0.001` | Optional `metric` (default `revenue`; aliases: `net_income`, `rd`, `assets`, `cash`, `debt`, `ocf`, `capex`, `eps`) & `period` (default `CY2025`; instant metrics auto-append `Q4I`/`I`); optional `maxResults` (default `25`) | `count`, `items` |

- **Ticker parameter name:** Query-based SEC routes require plural **`tickers`** (`?tickers=AAPL`), not singular `ticker`. Missing `tickers` or `cik` returns `HTTP 400`.
- **Unknown ticker on `/ticker/{symbol}`:** Returns `HTTP 404` `{"error": "ticker not found"}` (not charged).
- **Empty Result Example (`GET /funding?days=1&minAmountSoldUsd=999999999999`, HTTP 200, charged):**
  ```json
  {"count": 0, "items": []}
  ```

---

## 9. Lever Global Boards API (`#lever`) {#lever}

**Operator:** Independently operated by **AdPulse Labs** (not affiliated with Lever or Employ Inc.).  
**Base URL:** `https://api.openagentgateway.shop/lever`  
**Coverage:** `1,663` live US (`api.lever.co`, 1,591) and EU (`api.eu.lever.co`, 72) boards covering `61.7K+` hydrated postings refreshed every 2 hours, with `boardRegion` (`all`, `us`, `eu`), single-job UUID lookup, `/apply` form questions (`includeQuestions=true`), and `/teams`, `/departments`, and `/locations`. Calling `/lever/offices` returns `HTTP 404`.

| Method & Path | o11 Price | Required Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /detect` | `$0.0005` | `company` (name, domain, slug, or Lever URL) | `detected`, `platform`, `slug`, `boardRegion`, `boardUrl`, `jobCountHint`, ... |
| `GET /jobs` | `$0.001` | `company` (or `jobIds` for single-job UUID lookup) **OR** `searchAllCompanies=true`; optional `boardRegion`, `includeQuestions=true`, `titleKeywords`, `maxItems` (default 100, max 500) | `count`, `items` |
| `GET /teams` | `$0.001` | `company` | `count`, `teams` |
| `GET /departments` | `$0.001` | `company` | `count`, `departments` |
| `GET /locations` | `$0.001` | `company` | `count`, `locations` |
| `POST /screen` | `$0.005` | JSON `{"companies": [...]}` (max 10) | `count`, `summaries` |

**Success Example (`GET /detect?company=Palantir`):**
```json
{
  "input": "Palantir",
  "companyName": "Palantir Technologies",
  "companyDomain": "palantir.com",
  "platform": "lever",
  "slug": "palantir",
  "boardRegion": "us",
  "boardUrl": "https://jobs.lever.co/palantir",
  "companyTicker": "PLTR",
  "detectedVia": "lever_directory_slug",
  "jobCountHint": 315,
  "detected": true
}
```

**Success Example (`GET /jobs?searchAllCompanies=true&boardRegion=eu&maxItems=2`):**
```json
{
  "count": 1,
  "items": [
    {
      "recordType": "job",
      "jobId": "lever:eu:ivcevidensia:213effc2-2047-408e-a75e-6b7d39bf14af",
      "ats": "lever",
      "companySlug": "ivcevidensia",
      "boardRegion": "eu",
      "companyName": "inspiring vet care",
      "title": "Registered Veterinary Nurse",
      "servedFromIndex": true
    }
  ]
}
```

**Empty Response (`GET /jobs?company=Palantir&titleKeywords=nonexistentrole&maxItems=2`, HTTP 200, charged):**
```json
{"count": 0, "items": []}
```

---

## 10. LinkedIn Jobs Scraper & 4-ATS Ghost-Job Verifier (`#linkedin`) {#linkedin}

**Operator:** Independently operated by **AdPulse Labs** (not affiliated with LinkedIn, Microsoft, Workday, Greenhouse, Ashby, or Lever).  
**Base URL:** `https://linkedin.openagentgateway.shop`  
**Coverage:** Cookie-free public LinkedIn job search, live 4-ATS ghost-job verification against `13,000+` indexed boards (`5,650` Greenhouse, `3,771` Ashby, `1,663` Lever, `1,988` Workday tenant boards), direct ATS apply URL recovery, and R2-backed hiring dossiers.

- **Auth on o11:** `X-O11-Secret` header (plus `X-O11-User` injected per caller). Missing or invalid secret returns `HTTP 403` (unbilled; note APIs 1 to 9 on `api.openagentgateway.shop` return `HTTP 401`).
- **Health check:** `GET /healthz` returns `HTTP 200` `{"atsBoards":{"total":13072,...},"bucketsReady":true,"status":"ok"}`.
- **Per-call limits on o11:** `10` details / `25` listings / `10` verify / `10` RPM.
- **GDPR/CCPA zero-PII option:** Pass `includeRecruiterInfo=false` to omit hiring-team fields. Automated `ghostJobScore` measures staleness and ATS match signals only, not employer intent.

| Method & Path | o11 Price | Required / Key Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /screen` | `$0.001` | `companies` (CSV, e.g. `Stripe`) or `keywords` + `location`; `maxItems` | `summaries`, `meta` |
| `POST /screen` | `$0.005` | JSON `{"companies": ["Stripe", "OpenAI"], "maxItems": 2}` | `summaries`, `meta` |
| `GET /jobs` | `$0.005` | `keywords`, `location`, `maxItems` (1 to 25 on o11), optional `fetchDetails=false`, `workplaceTypes`, `jobTypes` | `jobs`, `meta` |
| `POST /jobs` | `$0.005` | JSON search filters (`keywords`, `location`, `maxItems`, `verifyAts`, `fetchDetails`) | `jobs`, `meta` |
| `GET /job` | `$0.002` | `id` (or `jobId`), optional `includeRecruiterInfo` | `jobs`, `meta` |
| `POST /verify` | `$0.005` | JSON `{"jobIds": ["4497727067"]}` (1 to 10 IDs on o11) | `jobs`, `meta` |

- **Billing on o11:** Every `HTTP 200` bills once at the listed price (including empty `jobs: []` or closed/404 job lookups inside `200`). `HTTP 400`, `403`, and `429` are unbilled.

**Empty Response (`GET /jobs?keywords=zzzznonexistent99999&location=United+States&maxItems=2&fetchDetails=false`, HTTP 200, charged):**
```json
{"jobs": [], "meta": {"mode": "jobs", "emittedJobs": 0}}
```

---

## 11. LinkedIn Ad Library Scraper & Ads API (`#linkedin-ad-library`) {#linkedin-ad-library}

**Operator:** Independently operated by **AdPulse Labs** (not affiliated with LinkedIn).  
**Base URL:** `https://linkedin.openagentgateway.shop/adlib`  
**OpenAPI 3.0.3 Spec:** `https://api.openagentgateway.shop/openapi/linkedin-ad-library.openapi-3.0.3.json`  
**Coverage:** Cookie-free pure HTTP LinkedIn Ad Library search and detail API (23 MB RSS, 256 MB Go binary, no login). Returns B2B competitor ads across all creative formats with EU DSA impressions, country percentages, payer metadata, 6-row targeting matrix, MP4 video renditions, carousel slides, document manifest metadata, Employer Brand ads (`employerBrand=true`), and direct `lnkd.in` shortlink unwrapping.

- **Auth on o11:** `X-O11-Secret` header (plus `X-O11-User` injected per caller). Missing or invalid secret returns `HTTP 403` (unbilled).
- **Health check:** `GET /healthz` returns `HTTP 200` `{"status":"ok","ready":true}`.
- **Per-call limits:** Max 1 query per request, 22s upstream deadline. Standalone tier caps: `BASIC` `24` list / `12` detail / `6` RPM; `PRO` `75` / `12` / `20` RPM; `ULTRA` `100` / `12` / `30` RPM; `MEGA` `100` / `12` / `60` RPM. Batch-only options (`webhookUrl`, `mode=new-only`, `proxyConfiguration`/`customProxies`) return `HTTP 400`.
- **EU DSA data boundary:** Impressions, availability dates, country percentages, and targeting facets are published by LinkedIn only for ads delivered in the EU (filters cover EU and Brazil only). `onlyTotal=true` counts are unfiltered across `adFormats`.

| Method & Path | o11 Price | Required / Key Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /search` | `$0.002` | `keywords`, `companies`, `companyIds`, `payers`, `countries`, `dateOption`, `adFormats`, `includeDetails`, `resolveDestinationUrls`, `onlyTotal`, `maxItems` | `ads` + `summary` (or `totals` + `summary` when `onlyTotal=true`) |
| `POST /search` | `$0.002` | JSON body matching `GET /search` (plus `startUrls`, `adUrls`, `includedTargetingFacetCategories` aliases) | `ads` + `summary` (or `totals` + `summary`) |
| `GET /ads/{id}` | `$0.001` | Path numeric `id` (`5-20` digits); optional `employerBrand=true`, `resolveDestinationUrls=true` | `ad`, `summary` |
| `POST /mcp` | `$0.002` | JSON-RPC 2.0 (`tools/call` for `search_linkedin_ads`, `get_linkedin_ad_detail`, `count_linkedin_ads`) | `jsonrpc`, `id`, `result` |

- **Billing on o11:** Every `HTTP 200` bills once at the listed price. `HTTP 400`, `403`, `429`, and `503` are unbilled.

**Example (`GET /ads/16181286?employerBrand=true`, HTTP 200):**
```json
{
  "ad": {
    "recordType": "ad",
    "adId": "16181286",
    "adUrl": "https://www.linkedin.com/ad-library/employer-brand/16181286?talentMarketplaceChannelId=4",
    "creativeType": "EMPLOYER_BRAND",
    "format": "Company Discovery Ad",
    "advertiserName": "Vercel",
    "payer": "VERCEL INC.",
    "employeeCount": "501-1,000 employees · San Francisco Bay Area",
    "headline": "The future is up to us",
    "detailIncluded": true,
    "detailFetchStatus": "ok"
  },
  "summary": {
    "mode": "all",
    "emittedCount": 1,
    "stopReason": "completed",
    "disclaimer": "Independent tool, not affiliated with LinkedIn."
  }
}
```
