# AdPulse Labs — o11 Production Gateway Documentation (`api.openagentgateway.shop`)

**Independent Provider:** AdPulse Labs (`https://github.com/yun87457-web/adpulse-mcp-servers`)  
**Production Gateway Base URL:** `https://api.openagentgateway.shop`  
**Affiliation Notice:** AdPulse Labs operates these browserless Go data APIs independently and is not affiliated with Workday, Greenhouse Software, Ashby, Google LLC, BuiltWith, Wappalyzer, or the U.S. Securities and Exchange Commission (SEC).

---

## Authentication

All data routes under `https://api.openagentgateway.shop/<prefix>` require a static `X-O11-Secret` header, which o11 injects automatically on every proxied call:

```http
X-O11-Secret: <managed-by-o11>
```

- Missing or invalid credentials return `HTTP 401`:
  ```json
  {"error": "unauthorized"}
  ```
- Unauthenticated health checks are available at `GET /healthz` and `GET /<prefix>/healthz`, returning `HTTP 200` `{"status": "ok"}`.

---

## o11 Pricing & Billing Rules

| Tier | Endpoint Pattern | Price on o11 | Batch Cap on o11 |
|---|---|---:|---|
| Lightweight Detect / Lookup | `/detect`, `/scan` (single), `/ticker/{symbol}`, `/funding`, `/insiders`, `/insiders/clusters`, `/events`, `/financials`, `/activist`, `/holdings`, `/filings`, `/sections`, `/risk-diff`, `/screener` | `$0.0005` – `$0.001` / call | 1 target |
| Single Search / Enrich / Org Tree | `/jobs`, `/departments`, `/offices`, `/teams`, `/search`, `/enrich` (GET), `/markdown` | `$0.001` / call | 1 target / query |
| Multi-Target Batch | `POST /screen`, `POST /scan`, `POST /enrich` | `$0.005` / call | Max 10 targets per request |

- **Empty responses & mixed batches:** On o11 (`chargeOn: success`), **every HTTP `200` response is charged once at the endpoint's flat call price**, including zero-hit empty arrays (`{"count": 0, "items": []}`), `detected: false` misses, unreachable/no-contact domain lookups (`scanStatus: "unreachable"`, `status: "nothing_found"` or `"dns_error"`), and mixed batches where some targets resolve and others do not.
- **Unbilled errors:** HTTP `400` (invalid parameters or >10 batch targets), `401` (unauthorized), `404` (unknown ticker/route), `424` (upstream unreachable), and `429` (rate limit) responses are **not charged**.

---

## Pagination & Result Limits (ATS `/jobs` Routes)

On `/workday/jobs`, `/greenhouse/jobs`, `/ashby/jobs`, `/lever/jobs`, and `/rolesignal/jobs`:
- Use **`maxItems`** (integer, default `100`, maximum `500`) to cap how many job postings are returned.
- **`limit` is not a supported parameter** and is ignored by the server (passing `limit=10` returns up to the default `100` jobs, or the entire board when a board has fewer than 100 roles such as `30`).
- Responses are returned as a **single non-paginated list** (`count` equals `len(items)`, capped at `maxItems`). There is no cursor or page token; to retrieve more matches up to 500, increase `maxItems` (up to `500`) or narrow with `titleKeywords`, `locations`, `departments`, `workplaceTypes`, `minSalaryUsd`, or `company`.

---

## 1. Workday Global Careers API (`#workday`) {#workday}

**Base URL:** `https://api.openagentgateway.shop/workday`

| Method & Path | o11 Price | Required Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /detect` | `$0.0005` | `company` (name, domain, or slug) | `detected`, `platform`, `slug`, `boardUrl`, `workdayHost`, `workdayTenant`, `workdaySite`, ... |
| `GET /jobs` | `$0.001` | `company` (or `domain` / `slugs`) **OR** `searchAllCompanies=true` | `count`, `items` |
| `POST /screen` | `$0.005` | JSON `{"companies": [...]}` (max 10) | `count`, `summaries` |

- **Cross-ATS fallback on `/detect`:** `/detect` checks the Workday directory first and may fall back to auto-detecting another ATS if the company does not run Workday (for example, `company=stripe` resolves `platform: "greenhouse"`). Always check the returned `platform` field (`"workday"` for Workday portals such as `company=nvidia`).
- **Required identifier on `/jobs`:** Calling `GET /jobs` with only keywords and no company or `searchAllCompanies=true` returns `HTTP 400`. Use `GET /jobs?company=nvidia&maxItems=5` or `GET /jobs?searchAllCompanies=true&titleKeywords=engineer&maxItems=5`.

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
  "count": 2,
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

**Empty Response (`GET /jobs?company=nvidia&titleKeywords=nonexistentrole&maxItems=5` — HTTP 200, charged):**
```json
{"count": 0, "items": []}
```

---

## 2. Greenhouse Global Boards API (`#greenhouse`) {#greenhouse}

**Base URL:** `https://api.openagentgateway.shop/greenhouse`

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

**Empty Response (`GET /jobs?company=stripe&titleKeywords=nonexistentrole&maxItems=5` — HTTP 200, charged):**
```json
{"count": 0, "items": []}
```

---

## 3. Ashby Startup Careers API (`#ashby`) {#ashby}

**Base URL:** `https://api.openagentgateway.shop/ashby`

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

**Empty Response (`GET /jobs?company=linear&titleKeywords=nonexistentrole&maxItems=5` — HTTP 200, charged):**
```json
{"count": 0, "items": []}
```

---

## 4. RoleSignal 13-ATS Hiring Detector (`#rolesignal`) {#rolesignal}

**Base URL:** `https://api.openagentgateway.shop/rolesignal`

**Supported ATS Systems (13 auto-detected + 2 explicit URL):**
- **13 auto-detected platforms:** `ashby`, `greenhouse`, `lever`, `smartrecruiters`, `workday`, `bamboohr`, `recruitee`, `workable`, `personio`, `gem`, `teamtailor`, `pinpoint`, `rippling`.
- **2 additional explicit career-URL platforms:** `oracle` (Oracle Recruiting Cloud), `eightfold` (Eightfold).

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

**Empty Response (`GET /jobs?company=stripe.com&titleKeywords=nonexistentrole&maxItems=5` — HTTP 200, charged):**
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
  "count": 2,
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
  "count": 2,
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

**Empty Response (`GET /search?query=nonexistent-domain-xyz.example&region=US` — HTTP 200, charged):**
```json
{"count": 0, "items": []}
```

---

## 6. StackScope Tech Stack & Ad Pixels (`#stackscope`) {#stackscope}

**Base URL:** `https://api.openagentgateway.shop/stackscope`  
**Verified Coverage:** **226** HTML/JS/header web technology signatures, static Google Tag Manager (`gtm.js`) ad pixel extraction, and **69** DNS TXT/SPF enterprise SaaS verification rules plus MX/DMARC email provider detection.

| Method & Path | o11 Price | Required Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /scan` | `$0.0005` | `domain`; optional `unpackGtm=true`, `checkDns=true`, `skipHttp=false` | `count`, `items` |
| `POST /scan` | `$0.005` | JSON `{"domains": [...], "unpackGtm": true, "checkDns": true}` (max 10) | `count`, `items` |

- Both `GET /scan` and `POST /scan` return `{"count": N, "items": [...]}`. Each domain's detections live inside `items[i].technologies` (array of `{name, category, confidence, evidence}`), `items[i].technologyNames` (string array), `items[i].verifiedDnsSaaS`, and `items[i].adPlatforms`.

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
        {"name": "Vercel", "category": "CDN & Hosting", "confidence": 100}
      ]
    }
  ]
}
```

**Unreachable / Empty Domain Response (`GET /scan?domain=no-such-domain-99999.com` — HTTP 200, charged):**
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
| `GET /enrich` | `$0.001` | `domain`; optional `includePricing=true`, `includeLlmsTxt=true`, `maxPagesPerDomain` (1–6) | Single-domain object (`domain`, `status`, `bestEmail`, `emails`, `phones`, `socialLinks`, `dns`, `companyBrief`, ...) |
| `POST /enrich` | `$0.005` | JSON `{"domains": [...], "includePricing": true, "maxPagesPerDomain": 2}` (max 10) | `count`, `items` |
| `GET /markdown` | `$0.001` | `url` (public `http://` or `https://` URL) | `url`, `statusCode`, `title`, `markdown`, `wordCount`, `latencyMs` |

- **o11 Billing Note:** Unlike pay-per-event marketplaces, o11 charges per successful HTTP `200` request (`$0.001` for `GET /enrich`, `$0.005` for `POST /enrich`). An HTTP `200` lookup with zero contacts (`status: "nothing_found"` or `status: "dns_error"`) or a mixed batch where some domains find contacts and others do not is charged at the normal request rate. Only non-200 errors (`400`, `401`, `424`) are unbilled.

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

**Empty / DNS Miss Response (`GET /enrich?domain=nonexistent-domain-xyz.invalid` — HTTP 200, charged):**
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
| `GET /filings` | `$0.001` | Required `tickers` (ticker or 10-digit CIK, e.g. `tickers=AAPL`); optional `forms=10-K,10-Q`, `maxResults` | `count`, `items` |
| `GET /sections` | `$0.001` | Required `tickers` (ticker or 10-digit CIK) **OR** `accessionNumber` (optional `cik` hint); optional `forms=10-K`, `targetSections=1A` | `count`, `items` |
| `GET /risk-diff` | `$0.001` | Required `tickers` (ticker or 10-digit CIK, e.g. `tickers=AAPL` or `tickers=0000320193`) | `count`, `items` |
| `GET /screener` | `$0.001` | Required `metric` (`revenue`, `net_income`, `rd`, `assets`, `cash`, `debt`, `ocf`, `capex`, `eps`) & `period` (e.g. `CY2025`); optional `maxResults` | `count`, `items` |

- **Note on ticker parameter name:** Query-based SEC endpoints require plural **`tickers`** (e.g. `?tickers=AAPL`), not singular `ticker`. Passing `?ticker=AAPL` without `tickers` or `cik` returns `HTTP 400`.
- **Unknown ticker on `/ticker/{symbol}`:** Returns `HTTP 404` `{"error": "ticker not found"}` (not charged).
- **Empty Result Example (`GET /funding?days=1&minAmountSoldUsd=999999999999` — HTTP 200, charged):**
  ```json
  {"count": 0, "items": []}
  ```

---

## 9. Lever Global Boards API (`#lever`) {#lever}

**Operator:** Independently operated by **AdPulse Labs** (not affiliated with Lever / Employ Inc.).  
**Base URL:** `https://api.openagentgateway.shop/lever`  
**Coverage:** `1,663` live US (`api.lever.co`) & EU (`api.eu.lever.co`) Lever boards covering `61,708+` hydrated postings refreshed hourly, with `boardRegion` (`all`, `us`, `eu`), single-job UUID lookup, `/apply` form questions (`includeQuestions=true`), and live `/teams`, `/departments`, and `/locations` structures. (Note: Lever does not expose `/offices`; calling `/lever/offices` returns `HTTP 404`.)

| Method & Path | o11 Price | Required Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /detect` | `$0.0005` | `company` (name, domain, slug, or Lever URL) | `detected`, `platform`, `slug`, `boardRegion`, `boardUrl`, `jobCountHint`, ... |
| `GET /jobs` | `$0.001` | `company` (or `jobIds` for single-job UUID lookup) **OR** `searchAllCompanies=true`; optional `boardRegion` (`all`, `us`, `eu`), `includeQuestions=true` (`/apply` questions), `titleKeywords`, `maxItems` (default 100, max 500) | `count`, `items` |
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
  "count": 2,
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

**Empty Response (`GET /jobs?company=Palantir&titleKeywords=nonexistentrole&maxItems=2` — HTTP 200, charged):**
```json
{"count": 0, "items": []}
```

---

## 10. LinkedIn Jobs Scraper, ATS Ghost-Job Verifier & Hiring Signals (`#linkedin`) {#linkedin}

**Operator:** Independently operated by **AdPulse Labs** (not affiliated with LinkedIn, Microsoft, Workday, Greenhouse, Ashby, or Lever).  
**Base URL:** `https://linkedin.openagentgateway.shop`  
**Coverage:** Cookie-free public LinkedIn job search, live 4-ATS ghost-job verification against `12,548` indexed boards (`5,642` Greenhouse, `3,771` Ashby, `1,663` Lever, `1,472` Workday), direct ATS apply URL recovery, and R2-backed hiring intelligence summaries.

- **Auth on o11:** `X-O11-Secret` header (plus `X-O11-User` injected per caller). Missing/invalid secret returns `HTTP 403`.
- **Unauthenticated health check:** `GET /healthz` returns `HTTP 200` `{"atsBoards":{"total":12548,...},"bucketsReady":true,"status":"ok"}`.
- **Per-call limits on o11:** `10` details / `25` listings / `10` verify / `10` RPM.
- **GDPR/CCPA zero-PII option:** Pass `includeRecruiterInfo=false` to omit hiring-team fields. Automated `ghostJobScore` reflects staleness and ATS match signals only, not employer intent.

| Method & Path | o11 Price | Required / Key Inputs | Top-Level Response Keys |
|---|---:|---|---|
| `GET /screen` | `$0.001` | `companies` (CSV, e.g. `Stripe`) or `keywords` + `location`; `maxItems` | `summaries`, `meta` |
| `POST /screen` | `$0.005` | JSON `{"companies": ["Stripe", "OpenAI"], "maxItems": 2}` | `summaries`, `meta` |
| `GET /jobs` | `$0.005` | `keywords`, `location`, `maxItems` (1–25 on o11), optional `fetchDetails=false`, `workplaceTypes`, `jobTypes` | `jobs`, `meta` |
| `POST /jobs` | `$0.005` | JSON search filters (`keywords`, `location`, `maxItems`, `verifyAts`, `fetchDetails`) | `jobs`, `meta` |
| `GET /job` | `$0.002` | `id` (or `jobId`), optional `includeRecruiterInfo` | `jobs`, `meta` |
| `POST /verify` | `$0.005` | JSON `{"jobIds": ["4497727067"]}` (1–10 IDs on o11) | `jobs`, `meta` |

- **Billing on o11:** Every `HTTP 200` response is billed once at the listed call price (including zero-hit `jobs: []` or closed/404 job lookups returned inside `200`). `HTTP 400`, `403`, and `429` responses are not billed.

**Empty Response (`GET /jobs?keywords=zzzznonexistent99999&location=United+States&maxItems=2&fetchDetails=false` — HTTP 200, charged):**
```json
{"jobs": [], "meta": {"mode": "jobs", "emittedJobs": 0}}
```
