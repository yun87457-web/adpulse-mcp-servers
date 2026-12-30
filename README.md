# AdPulse Labs: Hosted MCP Servers and APIs

Headless browser scrapers time out at 20 seconds, burn gigabytes of RAM, and bill $200/mo. These thirteen browserless Go MCP servers and REST APIs answer fast on 40 to 256 MB containers, starting at $0 with Apify's $5/mo free credit.

Every server ships Streamable HTTP MCP, a zero-dependency `npx` stdio wrapper, and REST endpoints for ads (Google & LinkedIn Ad Library), tech stacks, 17-ATS hiring signals (699K+ global jobs), B2B website enrichment, SEC EDGAR filings, Workday, Greenhouse, Ashby, Lever, cookie-free LinkedIn jobs, unified 5-engine B2B buying signals (SignalRadar), and SaaS changelog velocity (ChangelogRadar).

*Independent tools, not affiliated with Google, Meta, BuiltWith, Wappalyzer, Shopify, Ashby, Greenhouse, Lever, Employ Inc., Workday, LinkedIn, Microsoft, SmartRecruiters, BambooHR, Recruitee, Workable, Personio, or the U.S. SEC.*

See [CLAY_RECIPES.md](./CLAY_RECIPES.md) for copy-paste Clay HTTP configs, browse **[6 Free Open Datasets (1,739 verified B2B rows, Dec 2026)](./datasets/README.md)**, or import any `n8n-template.json` / `n8n-template-community-node.json` inside the server folders into n8n.

---

## Live Server Catalog (13 Servers)

| # | Server | Ver | `npx` Package | Apify | RapidAPI | API.market | o11 Gateway | Zyla | Live Explorer | Video |
| :--- | :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | [**Google Ads Transparency**](./google-ads-transparency/) | `v2.0.0` (npm `1.6.6`) | `adpulse-google-ads-transparency-mcp` | [Apify](https://apify.com/spiky_closet/google-ads-transparency-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/google-ads-transparency-creative-spy) | [API.market](https://api.market/store/adpulse-labs) | [o11](./docs/o11-gateway.md#adpulse) | [Zyla](https://zylalabs.com/api-marketplace/search+%26+discovery/google+ads+transparency+creative+spy+api/17546) | [Live Tester](https://yun87457-web.github.io/google-ads-transparency-mcp/) | [Watch](https://youtu.be/HMAotZxj84g) |
| 2 | [**StackScope Tech Stack & DNS SaaS**](./tech-stack-ad-pixels/) | `v1.4.11` | `stackscope-tech-stack-ad-pixel-mcp` | [Apify](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector) | [RapidAPI](https://rapidapi.com/HYunLe/api/website-tech-stack-ad-pixels-and-saas-detector) | [API.market](https://api.market/store/adpulse-labs) | [o11](./docs/o11-gateway.md#stackscope) | - | [Live Tester](https://yun87457-web.github.io/tech-stack-ad-pixel-mcp/) | [Watch](https://youtu.be/usgnYxpwmpY) |
| 3 | [**RoleSignal 17-ATS Hiring Intel**](./ats-jobs-hiring-intel/) | `v2.0.0` (npm `1.4.13`) | `rolesignal-ats-jobs-intel-mcp` | [Apify](https://apify.com/spiky_closet/ats-jobs-hiring-intel) | [RapidAPI](https://rapidapi.com/HYunLe/api/unified-multi-ats-jobs-salary-hiring-intelligence) | [API.market](https://api.market/store/adpulse-labs) | [o11](./docs/o11-gateway.md#rolesignal) | - | [Live Tester](https://yun87457-web.github.io/ats-jobs-hiring-intel-mcp/) | [Watch](https://youtu.be/UUYPICzVIDs) |
| 4 | [**SiteBrief Contacts, Pricing & `/llms.txt`**](./website-contacts-pricing-intel/) | `v1.3` (npm `1.3.3`) | `sitebrief-website-contacts-pricing-mcp` | [Apify](https://apify.com/spiky_closet/website-contacts-pricing-intel) | [RapidAPI](https://rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api) | [API.market](https://api.market/store/adpulse-labs) | [o11](./docs/o11-gateway.md#sitebrief) | - | [Live Tester](https://yun87457-web.github.io/website-contacts-pricing-mcp/) | [Watch](https://youtu.be/kJ6jlNMGiyM) |
| 5 | [**FilingSignal SEC EDGAR (13 Tools)**](./sec-edgar-funding-insider/) | `v1.4` (npm `1.4.4`) | `filingsignal-sec-edgar-mcp` | [Apify](https://apify.com/spiky_closet/sec-funding-insider-mcp) | [RapidAPI](https://rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api) | [API.market](https://api.market/store/adpulse-labs) | [o11](./docs/o11-gateway.md#sec) | [Zyla](https://zylalabs.com/api-marketplace/market+data+%26+trading/sec+edgar+filings+form+d+form+4+xbrl+and+13f+api/17550) | [Live Tester](https://yun87457-web.github.io/sec-edgar-funding-insider-mcp/) | [Watch](https://youtu.be/OqJYYcRUYWg) |
| 6 | [**Workday Jobs Scraper**](./workday-jobs-scraper/) | `v2.1.1` | `workday-jobs-scraper-mcp` | [Apify](https://apify.com/spiky_closet/workday-jobs-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/workday-jobs-scraper-global-careers-api) | [API.market](https://api.market/store/adpulse-labs) | [o11](./docs/o11-gateway.md#workday) | [Zyla](https://zylalabs.com/api-marketplace/other/workday+jobs+scraper+and+enterprise+careers+api/17537) | [Coverage Checker](https://yun87457-web.github.io/workday-jobs-scraper-mcp/) | - |
| 7 | [**Greenhouse Jobs Scraper**](./greenhouse-jobs-scraper/) | `v2.0.0` | `greenhouse-jobs-scraper-mcp` | [Apify](https://apify.com/spiky_closet/greenhouse-jobs-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/greenhouse-jobs-scraper-global-careers-api) | [API.market](https://api.market/store/adpulse-labs) | [o11](./docs/o11-gateway.md#greenhouse) | [Zyla](https://zylalabs.com/api-marketplace/search+%26+discovery/greenhouse+jobs+scraper+global+careers+api/17538) | [Coverage Checker](https://yun87457-web.github.io/greenhouse-jobs-scraper-mcp/) | - |
| 8 | [**Ashby Jobs Scraper**](./ashby-jobs-scraper/) | `v2.0.0` | `ashby-jobs-scraper-mcp` | [Apify](https://apify.com/spiky_closet/ashby-jobs-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/ashby-jobs-scraper-global-careers-api) | [API.market](https://api.market/store/adpulse-labs) | [o11](./docs/o11-gateway.md#ashby) | [Zyla](https://zylalabs.com/api-marketplace/search+%26+discovery/ashby+jobs+scraper+startup+careers+api/17542) | [Coverage Checker](https://yun87457-web.github.io/ashby-jobs-scraper-mcp/) | - |
| 9 | [**Lever Jobs Scraper (US + EU)**](./lever-jobs-scraper/) | `v2.0.0` | `lever-jobs-scraper-mcp` | [Apify](https://apify.com/spiky_closet/lever-jobs-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/lever-jobs-scraper-global-61k-us-eu-careers-api) | [API.market](https://api.market/store/adpulse-labs) | [o11](./docs/o11-gateway.md#lever) | - | [Coverage Checker](https://yun87457-web.github.io/lever-jobs-scraper-mcp/) | - |
| 10 | [**LinkedIn Jobs & 4-ATS Verifier**](./linkedin-jobs-scraper/) | `v1.1.0` (npm `1.0.3`) | `linkedin-jobs-scraper-mcp` | [Apify](https://apify.com/spiky_closet/linkedin-jobs-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/linkedin-jobs-scraper-4-ats-ghost-job-verifier-api) | [API.market](https://api.market/store/adpulse-labs) | [o11](./docs/o11-gateway.md#linkedin) | - | [Coverage Checker](https://yun87457-web.github.io/linkedin-jobs-scraper-mcp/) | - |
| 11 | [**LinkedIn Ad Library & Ads API**](./linkedin-ad-library-scraper/) | `v1.0.2` (npm `1.0.2`) | `linkedin-ad-library-mcp` | [Apify](https://apify.com/spiky_closet/linkedin-ad-library-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/linkedin-ad-library-scraper-eu-dsa-ads-api) | - | [o11](./docs/o11-gateway.md#linkedin-ad-library) | [Zyla](https://zylalabs.com/id/17749) | [Query Builder](https://yun87457-web.github.io/linkedin-ad-library-mcp/) | - |
| 12 | [**SignalRadar B2B Buying Signals**](./b2b-signal-radar/) | `v1.0.0` | `signalradar-b2b-signals-mcp` | [Apify](https://apify.com/spiky_closet/b2b-buying-signals-radar) | [RapidAPI](https://rapidapi.com/HYunLe/api/signalradar-b2b-buying-signals-hiring-velocity-api) | - | [o11](./docs/o11-gateway.md#radar) | - | [Docs](https://yun87457-web.github.io/b2b-signal-radar-mcp/) | - |
| 13 | [**ChangelogRadar SaaS Releases**](./changelog-radar/) | `v1.0.0` | `changelog-radar-mcp` | [Apify](https://apify.com/spiky_closet/changelog-radar-mcp) | [RapidAPI](https://rapidapi.com/HYunLe/api/changelogradar-saas-changelogs-rss-github-releases-api) | - | [Gateway](https://api.openagentgateway.shop/openapi/changelog.openapi-3.0.3.json) | - | [Docs](https://yun87457-web.github.io/changelog-radar-mcp/) | - |

### Multi-Marketplace REST & AI Agent Access

All thirteen APIs run on our hardened Go gateway portal at [openagentgateway.shop](https://openagentgateway.shop/). Servers 1 to 9 plus SignalRadar (`/radar`) and ChangelogRadar (`/changelog`) sit under `https://api.openagentgateway.shop/<prefix>` (`HTTP 401`/`403` on unauthenticated calls). Server 10 sits on `https://linkedin.openagentgateway.shop` and Server 11 sits on `https://linkedin.openagentgateway.shop/adlib` (`HTTP 403` on invalid secret).

- **Gateway Hub:** [openagentgateway.shop](https://openagentgateway.shop/)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs) (10 live REST APIs; API #11 OpenAPI staged)
- **o11 AI Agent Docs:** [docs/o11-gateway.md](./docs/o11-gateway.md) (`$0.0005` to `$0.001` single call, `$0.005` batch)
- **Zyla API Hub (Live Public Pages):** [Workday Jobs API](https://zylalabs.com/api-marketplace/other/workday+jobs+scraper+and+enterprise+careers+api/17537) | [Greenhouse Jobs API](https://zylalabs.com/api-marketplace/search+%26+discovery/greenhouse+jobs+scraper+global+careers+api/17538) | [Ashby Jobs API](https://zylalabs.com/api-marketplace/search+%26+discovery/ashby+jobs+scraper+startup+careers+api/17542) | [Google Ads Transparency API](https://zylalabs.com/api-marketplace/search+%26+discovery/google+ads+transparency+creative+spy+api/17546) | [SEC EDGAR API](https://zylalabs.com/api-marketplace/market+data+%26+trading/sec+edgar+filings+form+d+form+4+xbrl+and+13f+api/17550)

---

## 1. Google Ads Transparency MCP Server (`v2.0.0`, npm `1.6.4`)

![Google Ads Transparency Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/adpulse-v20-comparison.png)

[![yun87457-web/google-ads-transparency-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp)

Most ad scrapers spin up Chrome, burn residential proxies, or leak raw signed `googlevideo.com` `ip=` URLs. **AdPulse `v2.0`** achieves `99.66%` success (`0` timeouts, `256 MB` RAM default) and extracts active ads, ad copy, landing page meta/H1/primary CTA, 11 `dateRangePreset` values (incl. `CUSTOM`), sanitized `videoStreams`/`videoDurationSec` metadata, Batch-only MP4/WebM KVS archiving (`downloadVideos`), static escaped HTML preview cards (`downloadPreviews`), `$0` `noAdsFound` empty-check rows, EU/EEA DSA reach, and advertiser autocomplete (`suggest_advertisers`). Active pricing is **`$0.18 / 1K` ad creatives Free** (`$0.18` Gold+, all enrichment bundled `$0` extra, `$0` start, `$0` no-ads rows).

- **Apify Store:** [apify.com/spiky_closet/google-ads-transparency-scraper](https://apify.com/spiky_closet/google-ads-transparency-scraper) | **RapidAPI:** [google-ads-transparency-creative-spy](https://rapidapi.com/HYunLe/api/google-ads-transparency-creative-spy) | **Zyla:** [API #17546](https://zylalabs.com/api-marketplace/search+%26+discovery/google+ads+transparency+creative+spy+api/17546)
- **Remote MCP URL:** `https://spiky-closet--google-ads-transparency-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/google-ads-transparency-mcp` | **npm:** `npx -y adpulse-google-ads-transparency-mcp`
- **Explorer & Source:** [Live Tester](https://yun87457-web.github.io/google-ads-transparency-mcp/) | [GitHub](https://github.com/yun87457-web/google-ads-transparency-mcp) | [n8n Template](./google-ads-transparency/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `search_google_ads` | Search creatives by domain, work email, brand, `AR...` ID, `AR.../CR...` pair, or Transparency URL with region, EU/EEA, format, platform, 11 `dateRangePreset` values, landing meta/CTA, video metadata, `includeNoAdsMarker` (`$0`), and `politicalAds` filters. |
| `check_domains_running_ads` | Batch-screen domains into 1 summary row per company (`hasActiveAds`, ad count range, `activityStatus`, `matchConfidence`, latest ad date). |
| `get_google_ad_creative` | Fetch full creative details, A/B variations, per-country EU DSA reach, and targeting disclosures. |
| `suggest_advertisers` | Autocomplete Google Ads advertisers (with `isUnverified` flag) and domains (`GET|POST /suggest`). |

---

## 2. StackScope Tech Stack, Ad Pixels & DNS SaaS MCP Server (`v1.4.9`)

![Tech Stack & Ad Pixel Detector v1.4.9 vs OSS Wappalyzer and named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/tech-stack-v149-comparison.png)

[![yun87457-web/tech-stack-ad-pixel-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/tech-stack-ad-pixel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/tech-stack-ad-pixel-mcp)

Wappalyzer stalls when Cloudflare throws a 403. StackScope checks 226 web technologies, unpacks static `gtm.js` containers for consent-gated ad pixel IDs, and verifies 67 unique internal SaaS tools over DNS TXT (88 TXT/SPF + 10 MX rules, 292 unique technologies total) even when homepages block HTTP. Priced at **$0.45 per 1,000 domains** ($0.30 Gold+, `$0` start fee, 11,100+ domains free/mo on `$5` credit).

- **Apify Store:** [apify.com/spiky_closet/tech-stack-ad-pixel-detector](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector) | **RapidAPI:** [website-tech-stack-ad-pixels-and-saas-detector](https://rapidapi.com/HYunLe/api/website-tech-stack-ad-pixels-and-saas-detector)
- **Remote MCP URL:** `https://spiky-closet--tech-stack-ad-pixel-detector.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/tech-stack-ad-pixel-detector-mcp` | **npm:** `npx -y stackscope-tech-stack-ad-pixel-mcp`
- **Explorer & Source:** [Live Tester](https://yun87457-web.github.io/tech-stack-ad-pixel-mcp/) | [GitHub](https://github.com/yun87457-web/tech-stack-ad-pixel-mcp) | [n8n Template](./tech-stack-ad-pixels/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `scan_domains` | 4-layer scan (HTTP headers/HTML, static GTM pixel unpacking, 69 TXT SaaS rules / 67 unique + 19 SPF + 10 MX, `/ads.txt` even on WAF 403 sites) with `mustHaveAny`, `mustHaveAll`, `mustNotHave`, and `onlyWithAdPixels`. |
| `extract_ad_pixels` | Focused paid-ad pixel extractor (`AW-`, `GT-`, Meta, LinkedIn, TikTok, Bing UET, Pinterest, Reddit, X, GA4, HubSpot Portal ID). |
| `check_enterprise_saas` | DNS-only (`skipHttp: true`) check for Google Workspace, Microsoft 365, DMARC, Stripe, OpenAI, Anthropic, and 67 unique TXT-verified SaaS tools (69 TXT rules). |

---

## 3. RoleSignal Unified 17-ATS Hiring Intel MCP Server (`v2.0.0`, npm `1.4.11`)

![RoleSignal v2.0 vs Apify Multi-ATS Competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/rolesignal-v20-comparison.png)

[![yun87457-web/ats-jobs-hiring-intel-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp)

Maintaining separate ATS scrapers breaks every week. **RoleSignal `v2.0`** unifies **17 verified proxy-free ATS platforms** (`Ashby`, `Greenhouse`, `Lever`, `SmartRecruiters`, `Workday`, `BambooHR`, `Recruitee`, `Workable`, `Personio`, `Rippling`, `Gem`, `Pinpoint`, `Teamtailor`, `Oracle Cloud HCM`, `Eightfold`, `BreezyHR`, `Phenom`) plus **global search across 4 R2 indices** (`searchAllCompanies: true` — **699,617 live jobs across 13,763 portals**). Returns USD salary bands, 135+ JD tech tags, `descriptionStatus`, `perAtsStats`, hiring velocity, and Batch-only HMAC delta webhooks. Priced at **`$0.19 / 1K` jobs Free** (`$0.14` Gold+, `$0.17` Bronze, `$0.155` Silver), **`$0.25 / 1K` summaries Free** (`$0.18` Gold+), `$0` start fee — **26,300+ jobs free/mo** on `$5` credit.

- **Apify Store:** [apify.com/spiky_closet/ats-jobs-hiring-intel](https://apify.com/spiky_closet/ats-jobs-hiring-intel) | **RapidAPI:** [unified-multi-ats-jobs-salary-hiring-intelligence](https://rapidapi.com/HYunLe/api/unified-multi-ats-jobs-salary-hiring-intelligence)
- **Remote MCP URL:** `https://spiky-closet--ats-jobs-hiring-intel.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/ats-jobs-hiring-intel-mcp` | **npm:** `npx -y rolesignal-ats-jobs-intel-mcp`
- **Explorer & Source:** [Live Tester](https://yun87457-web.github.io/ats-jobs-hiring-intel-mcp/) | [GitHub](https://github.com/yun87457-web/ats-jobs-hiring-intel-mcp) | [n8n Template](./ats-jobs-hiring-intel/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `get_company_jobs` | Fetch normalized open roles across 17 proxy-free ATS platforms or globally (`searchAllCompanies: true` across 699K+ jobs) with `ats`, remote, salary, department, title, recency, and tech filters. |
| `detect_company_ats` | Identify which of the 17 ATS platforms and board slug a company runs from a domain, email, or career URL. |
| `screen_hiring_signals` | Batch or global 1-row-per-company summaries (`totalOpenJobs`, `medianSalaryMidUsd`, `remoteSharePct`, `topTechStack`, `previousOpenJobs`, `netJobDelta`, `velocityPct`). |

---

## 4. SiteBrief Website Contacts, Pricing & `/llms.txt` MCP Server (`v1.3`, npm `1.3.2`)

![Ours - SiteBrief v1.3.2 Blind 30-Domain Batch Benchmark vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/website-contacts-v132-blind30.png)

[![yun87457-web/website-contacts-pricing-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/website-contacts-pricing-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/website-contacts-pricing-mcp)

Five competing Apify contact scrapers took 58s to 196s on 30 unseen domains and leaked placeholder demo emails. SiteBrief finished in 15.5 seconds at 87.4 MB RAM, hit 24/30 clean email or phone matches with zero demo leaks, grabbed 124 social links across 20 platforms, and billed $0 on empty rows ($0.35/1K Free, $0.25 Gold+, $0 start fee, 14,200+ domains free/mo on $5 credit).

- **Apify Store:** [apify.com/spiky_closet/website-contacts-pricing-intel](https://apify.com/spiky_closet/website-contacts-pricing-intel) | **RapidAPI:** [website-contacts-socials-pricing-llm-brief-api](https://rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api)
- **Remote MCP URL:** `https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/website-contacts-pricing-intel-mcp` | **npm:** `npx -y sitebrief-website-contacts-pricing-mcp`
- **Explorer & Source:** [Live Tester](https://yun87457-web.github.io/website-contacts-pricing-mcp/) | [GitHub](https://github.com/yun87457-web/website-contacts-pricing-mcp) | [n8n Template](./website-contacts-pricing-intel/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `enrich_company_website` | Extract `bestEmail`, `otherEmails`, E.164 `bestPhone`, `fax`, `contactFormKind`, `address`, `people`, 20 socials, `/pricing` tiers, DNS `MX`/`SPF`, and `/llms.txt` briefs (`$0` on 0 contacts). |
| `batch_enrich_domains` | Enrich up to 50 domains concurrently with optional `dedupeByFinalDomain` and `watchName` diff mode. |
| `extract_page_markdown` | Convert any public webpage URL into clean Markdown for AI agents and RAG pipelines. |

---

## 5. FilingSignal SEC EDGAR & 13-Tool MCP Server (`v1.4`, npm `1.4.3`)

![Ours - FilingSignal v1.4.3 Head-to-Head SEC EDGAR Benchmark](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/sec-edgar-v143-comparison.png)

[![yun87457-web/sec-edgar-funding-insider-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/sec-edgar-funding-insider-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/sec-edgar-funding-insider-mcp)

Pulling a 23 MB BlackRock 13F-HR XML file crashes naive scrapers. FilingSignal streams it in 2.5 seconds inside 61 MB RAM, covers 11 SEC modes across 13 MCP tools, diffs YoY 10-K `Item 1A` risks for $0 LLM cost, and filters SPV/REIT noise out of Form D startup rounds. Priced at $0.20/1K Free ($0.14 Gold+, $0 start fee, 25,000 filings free/mo on $5 credit).

- **Apify Store:** [apify.com/spiky_closet/sec-funding-insider-mcp](https://apify.com/spiky_closet/sec-funding-insider-mcp) | **RapidAPI:** [sec-edgar-form-d-funding-form-4-insider-8-k-api](https://rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api) | **Zyla:** [API #17550](https://zylalabs.com/api-marketplace/market+data+%26+trading/sec+edgar+filings+form+d+form+4+xbrl+and+13f+api/17550)
- **Remote MCP URL:** `https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/sec-edgar-funding-insider-mcp` | **npm:** `npx -y filingsignal-sec-edgar-mcp`
- **Explorer & Source:** [Live Tester](https://yun87457-web.github.io/sec-edgar-funding-insider-mcp/) | [GitHub](https://github.com/yun87457-web/sec-edgar-funding-insider-mcp) | [n8n Template](./sec-edgar-funding-insider/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `search_sec_filings` | Search `10-K`, `10-Q`, `S-1`, `DEF 14A`, `20-F`, and `6-K` across 1 to 50 tickers or full-text EFTS. |
| `extract_filing_sections` | Extract TOC-filtered `Item 1`, `Item 1A`, `Item 1C`, `Item 7`, and `10-Q` sections plus overlapping RAG chunks. |
| `diff_risk_factors` | Deterministic YoY 10-K `Item 1A` diff (`addedRisks`, `modifiedRisks`, `removedRisks`, `$0` LLM cost). |
| `screen_xbrl_companies` | US public stock screener (`revenue`, `net_income`, `rd`, `assets`, `cash`, `debt`, `ocf`, `capex`, `eps`) via XBRL Frames. |
| `get_company_financials` | Normalized XBRL 3-statement history (up to 10y 10-K plus standalone quarterly FCF). |
| `search_startup_funding` | SPV/REIT-filtered Form D rounds with `sortBy`, `entityTypes`, `states`, `industries`, `ceoName`, and `signerName`. |
| `search_insider_trades` | Form 4 open-market trades with VWAP consolidation, joint-filer dedup, footnote prices, `exclude10b51`, and `cSuiteOnly`. |
| `find_insider_cluster_buys` | Multi-insider cluster buys (`minBuyers >= 2`, `netBuyOnly: true`, cross-filing D/I dedup). |
| `search_corporate_events` | Form 8-K events (all 33 item codes including `1.05` and `2.05`) with `EX-99.1` press releases. |
| `search_activist_stakes` | Schedule `13D` activist stakes (Item 4 Purpose) and `13G` passive 5%+ stakes with ticker and exchange. |
| `search_13f_holdings` | Quarterly `13F-HR` portfolios via 48 MB streaming XML, CUSIP consolidation, and `holdingQuery`. |
| `get_company_sec_dossier` | Single-call dossier combining XBRL financials, recent 8-K events, and consolidated Form 4 trades. |
| `get_filing_document` | Fetch and clean any SEC filing or `EX-99.1` exhibit with auto-CIK recovery. |

---

## 6. Workday Jobs Scraper & Global Enterprise Careers MCP Server (`v2.1.1`)

![Workday Jobs Scraper v2.1 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/workday-jobs-v21-comparison.png)

[![yun87457-web/workday-jobs-scraper-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/workday-jobs-scraper-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/workday-jobs-scraper-mcp)

Workday cuts off standard pagination at 2,000 jobs and hides `myworkdaysite.com` portals. This Go binary splits facets past the 2,000 ceiling (all 2,654 NVIDIA roles in 57s), indexes **2,687 live portals (1,472 employers, 379K+ live jobs)**, streams pre-cached full JDs in 2.7s, and falls back to Oracle Cloud HCM and Eightfold (Microsoft, Goldman Sachs, Oracle, Dell). Priced at **$0.09 / 1K jobs** ($0.06 Gold+, **$0.15 / 1K summaries** / $0.10 Gold+, $0 start fee, 55,500+ jobs free/mo on $5 credit).

- **Apify Store:** [apify.com/spiky_closet/workday-jobs-scraper](https://apify.com/spiky_closet/workday-jobs-scraper) | **RapidAPI:** [workday-jobs-scraper-global-careers-api](https://rapidapi.com/HYunLe/api/workday-jobs-scraper-global-careers-api)
- **Coverage Checker (`$0`):** [yun87457-web.github.io/workday-jobs-scraper-mcp/](https://yun87457-web.github.io/workday-jobs-scraper-mcp/)
- **Remote MCP URL:** `https://spiky-closet--workday-jobs-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/workday-jobs-scraper-mcp` | **npm:** `npx -y workday-jobs-scraper-mcp`
- **GitHub:** [workday-jobs-scraper-mcp](https://github.com/yun87457-web/workday-jobs-scraper-mcp)

| Tool | Description |
| :--- | :--- |
| `search_workday_jobs` | Scrape any company or search globally across 379K+ live Workday jobs (`searchAllCompanies: true`) with USD salary, tech tags, geo, SEC/Wikidata metadata, and Oracle/Eightfold fallback. |
| `resolve_workday_company` | Resolve any company to verified 1:N Workday, Oracle, or Eightfold portals, live job counts, and SEC/Wikidata firmographics. |
| `get_workday_hiring_signals` | 1-row-per-company summary: live open roles, 7d velocity, remote share %, median USD salary, and top tech stack. |

---

## 7. Greenhouse Jobs Scraper & Global Careers MCP Server (`v2.0.0`)

![Ours - Greenhouse Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/greenhouse-jobs-v20-comparison.png)

[![yun87457-web/greenhouse-jobs-scraper-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/greenhouse-jobs-scraper-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/greenhouse-jobs-scraper-mcp)

Large Greenhouse boards like SpaceX (46 MB) and Stripe `/offices` (29 MB) choke buffered scrapers. This Go engine streams 128 MB payloads in under 4 MB RAM, indexes **5,650 live US & EU boards (191K+ jobs, refreshed every 2 hours)**, preserves multi-zone `pay_input_ranges` across 29 currencies, pulls `?questions=true` forms, and maps 1,956 official LinkedIn URLs, 212 YC startups, and 319 SEC issuers. Priced at **$0.50 / 1K jobs** ($0.35 Gold+, **$0.75 / 1K summaries** / $0.50 Gold+, $0 start fee, 10,000 jobs free/mo on $5 credit).

- **Apify Store:** [apify.com/spiky_closet/greenhouse-jobs-scraper](https://apify.com/spiky_closet/greenhouse-jobs-scraper) | **RapidAPI:** [greenhouse-jobs-scraper-global-careers-api](https://rapidapi.com/HYunLe/api/greenhouse-jobs-scraper-global-careers-api) | **Zyla:** [API #17538](https://zylalabs.com/api-marketplace/search+%26+discovery/greenhouse+jobs+scraper+global+careers+api/17538)
- **Coverage Checker (`$0`):** [yun87457-web.github.io/greenhouse-jobs-scraper-mcp/](https://yun87457-web.github.io/greenhouse-jobs-scraper-mcp/)
- **Remote MCP URL:** `https://spiky-closet--greenhouse-jobs-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/greenhouse-jobs-scraper-mcp` | **npm:** `npx -y greenhouse-jobs-scraper-mcp`
- **GitHub & n8n:** [greenhouse-jobs-scraper-mcp](https://github.com/yun87457-web/greenhouse-jobs-scraper-mcp) | [n8n Template](./greenhouse-jobs-scraper/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `search_greenhouse_jobs` | Search by company, `?gh_jid=` ID, org tree (`departments`/`offices`), or globally across 5,650 boards (`searchAllCompanies: true`) with multi-zone USD pay, `?questions=true`, LinkedIn, and YC/SEC filters. |
| `resolve_greenhouse_company` | Resolve any company to its Greenhouse board slug, open job count, official LinkedIn URL, and YC/SEC/Wikidata metadata. |
| `get_greenhouse_hiring_signals` | 1-row-per-company summary across direct targets or all 5,650 boards: velocity, remote %, median USD salary, LinkedIn, YC batch, and SEC exchange. |

---

## 8. Ashby Jobs Scraper & Global Careers MCP Server (`v2.0.0`)

![Ours - Ashby Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/ashby-jobs-v20-comparison.png)

[![yun87457-web/ashby-jobs-scraper-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/ashby-jobs-scraper-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/ashby-jobs-scraper-mcp)

OpenAI tags hybrid jobs with `isRemote: true`, poisoning naive remote filters. This Go engine fixes that leakage (`0%` false remote on OpenAI), streams all 878 OpenAI jobs (15.17 MB) in 0.86 seconds, and indexes **3,771 live boards (66.9K+ jobs, refreshed every 2 hours)** with **614 YC startups**, **1,289 official LinkedIn URLs**, dual-layer pay across 30 currencies, GraphQL form schemas, and recursive `/teams` trees. **FREE** (**$0 creator fee**; user pays Apify compute, ~$0.00006/batch run).

- **Apify Store:** [apify.com/spiky_closet/ashby-jobs-scraper](https://apify.com/spiky_closet/ashby-jobs-scraper) | **RapidAPI:** [ashby-jobs-scraper-global-careers-api](https://rapidapi.com/HYunLe/api/ashby-jobs-scraper-global-careers-api) | **Zyla:** [API #17542](https://zylalabs.com/api-marketplace/search+%26+discovery/ashby+jobs+scraper+startup+careers+api/17542)
- **Coverage Checker (`$0`):** [yun87457-web.github.io/ashby-jobs-scraper-mcp/](https://yun87457-web.github.io/ashby-jobs-scraper-mcp/)
- **Remote MCP URL:** `https://spiky-closet--ashby-jobs-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/ashby-jobs-scraper-mcp` | **npm:** `npx -y ashby-jobs-scraper-mcp`
- **GitHub & n8n:** [ashby-jobs-scraper-mcp](https://github.com/yun87457-web/ashby-jobs-scraper-mcp) | [n8n Template](./ashby-jobs-scraper/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `search_ashby_jobs` | Search by company, `?ashby_jid=` UUID, org trees (`teams`/`departments`), or globally across 3,771 boards (`searchAllCompanies: true`) with dual-layer USD pay, hybrid fix, form questions, 614 YC startups, and LinkedIn/SEC tags. |
| `resolve_ashby_company` | Resolve any company to its live Ashby slug, open job count, website, LinkedIn URL, YC batch, and SEC ticker. |
| `get_ashby_hiring_signals` | 1-row-per-company summary across direct targets or all 3,771 boards: velocity, remote/hybrid %, median USD pay, equity share, and YC/SEC tags. |

---

## 9. Lever Jobs Scraper & Global US+EU Careers MCP Server (`v2.0.0`)

![Ours - Lever Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/lever-jobs-v20-comparison.png)

[![yun87457-web/lever-jobs-scraper-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/lever-jobs-scraper-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/lever-jobs-scraper-mcp)

Most Lever scrapers hardcode `api.lever.co` and silently drop EU GDPR boards. This Go binary routes both US and EU clusters (`1,591` US + `72` EU = **1,663 boards, 61.7K+ jobs, refreshed every 2 hours**), streams Veeva's 11.93 MB board in 2.24 seconds, recovers hidden Palantir JD salaries (240/315 roles), parses `/apply` custom forms, and adds **1,000 LinkedIn pages**, **89 YC startups**, and **20 SEC tickers**. **FREE** (**$0 creator fee**; user pays Apify compute, ~$0.00006/batch run).

- **Apify Store:** [apify.com/spiky_closet/lever-jobs-scraper](https://apify.com/spiky_closet/lever-jobs-scraper) | **RapidAPI:** [lever-jobs-scraper-global-61k-us-eu-careers-api](https://rapidapi.com/HYunLe/api/lever-jobs-scraper-global-61k-us-eu-careers-api)
- **Coverage Checker (`$0`):** [yun87457-web.github.io/lever-jobs-scraper-mcp/](https://yun87457-web.github.io/lever-jobs-scraper-mcp/)
- **Remote MCP URL:** `https://spiky-closet--lever-jobs-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/lever-jobs-scraper-mcp` | **npm:** `npx -y lever-jobs-scraper-mcp`
- **GitHub & n8n:** [lever-jobs-scraper-mcp](https://github.com/yun87457-web/lever-jobs-scraper-mcp) | [n8n Template](./lever-jobs-scraper/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `search_lever_jobs` | Search US/EU boards by company, `eu:{slug}`, UUID, org tree (`teams`/`departments`/`locations`), or globally (`boardRegion: us|eu`) with 7-interval USD pay, `/apply` questions, and LinkedIn/YC/SEC filters. |
| `resolve_lever_company` | Resolve any company to its live US or EU Lever slug, `boardRegion`, open job count, website, LinkedIn URL, YC batch, and SEC ticker. |
| `get_lever_hiring_signals` | 1-row-per-company summary across direct targets or all 1,663 US+EU boards: `boardRegion`, velocity, remote/hybrid %, median USD pay, equity share, and YC/SEC tags. |

---

## 10. LinkedIn Jobs Scraper & 4-ATS Ghost-Job Verifier (core `v1.1.0`, Apify `1.0.7`, npm `1.0.1`)

![LinkedIn Jobs Scraper & API Benchmarks and Architecture](https://raw.githubusercontent.com/yun87457-web/linkedin-jobs-scraper-mcp/main/assets/linkedin-scraper-v2-overview.png)

[![yun87457-web/linkedin-jobs-scraper-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/linkedin-jobs-scraper-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/linkedin-jobs-scraper-mcp)

Cookie-based LinkedIn scrapers get accounts banned and miss stale reposts. This cookie-free Go engine runs in 89 MB RAM (`0.6s` to `5.4s` live latency, `6 calls / 5 jobs` for 76% lower proxy overhead) and cross-checks listings against **13,000+ live 4-ATS boards** (`ashby 3,771`, `greenhouse 5,650`, `lever 1,663`, `workday 1,988` tenant boards) to flag closed or stale roles and recover direct ATS apply URLs. Priced at **$0.24 / 1K full details** ($0.18 Gold+, `$0.08/1K` listings-only / `$0.05` Gold+, `$0.65/1K` company dossiers / `$0.45` Gold+, `$0` start fee, `$0` on closed/404 rows; 20,800+ details free/mo on `$5` credit).

- **Apify Store:** [apify.com/spiky_closet/linkedin-jobs-scraper](https://apify.com/spiky_closet/linkedin-jobs-scraper) | **RapidAPI:** [linkedin-jobs-scraper-4-ats-ghost-job-verifier-api](https://rapidapi.com/HYunLe/api/linkedin-jobs-scraper-4-ats-ghost-job-verifier-api)
- **o11 Gateway:** [linkedin.openagentgateway.shop](https://linkedin.openagentgateway.shop) ([route docs](./docs/o11-gateway.md#linkedin))
- **Coverage Checker (`$0`):** [yun87457-web.github.io/linkedin-jobs-scraper-mcp/](https://yun87457-web.github.io/linkedin-jobs-scraper-mcp/)
- **Remote MCP URL:** `https://spiky-closet--linkedin-jobs-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/linkedin-jobs-scraper-mcp` | **npm:** `npx -y linkedin-jobs-scraper-mcp`
- **GitHub:** [linkedin-jobs-scraper-mcp](https://github.com/yun87457-web/linkedin-jobs-scraper-mcp)

| Tool | Description |
| :--- | :--- |
| `search_linkedin_jobs` | Cookie-free search with workplace, employment type, seniority, salary, title/tech, company size, recruiter, YC/SEC, and live 4-ATS verification filters. |
| `verify_linkedin_job_ats` | Batch ghost-job and closed-role check for 1 to 20 LinkedIn job IDs or URLs (`$0` on confirmed closed/404). |
| `get_linkedin_hiring_signals` | 1-row-per-company dossier combining LinkedIn volume, 4-ATS board aggregates, and adaptive SMB sampling. |

---

## 11. LinkedIn Ad Library Scraper & Ads API (`v1.0.2`, npm `1.0.2`)

![LinkedIn Ad Library Scraper comparison chart — AdPulse Labs vs silva95gustavo, memo23, alexmorain, ivanvs, scrapesage, and unseenuser](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/linkedin-ad-library-v1-comparison.png)

[![yun87457-web/linkedin-ad-library-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/linkedin-ad-library-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/linkedin-ad-library-mcp)

Most LinkedIn Ad Library scrapers run headless Chromium at 2,048 MB RAM for $2 to $14 per 1,000 ads. The #1 Store actor (`silva95gustavo`) sits at **85.38% success** with **11.44% timeouts** (17 fields, 18.9s, 581 MB peak vs our **44 fields, 8.9s, 10.6 MB peak, 87.5× lower compute** on live 1:1 HubSpot DE audit, Dec 27, 2026), while `memo23` returns **0 items on Free plans** without your own proxy. This cookie-free static Go binary (**10.6 MB** cloud peak / **23 MB RSS** local, **256 MB** RAM, no login, works on Free plans with residential proxies included) extracts B2B competitor ads across all creative formats with EU DSA impressions, country percentages, payer metadata, targeting matrices, MP4 video renditions, carousels, documents, Employer Brand ads, and direct `lnkd.in` unwrapping (**15/15 cloud runs**, **85 Vercel ads in 5.24s**, **5/5 cloud `lnkd.in` unwraps**). Priced at **`$0.20 / 1K` list ads Gold+** (`$0.40` Free) and **`$0.40 / 1K` full EU DSA details Gold+** (`$0.80` Free), `$0.0005` start fee (`1×` at `256 MB`), `$0.0001` `only-total`, and **`$0`** on filtered-out or `not_found_or_failed` rows.

- **Apify Store:** [apify.com/spiky_closet/linkedin-ad-library-scraper](https://apify.com/spiky_closet/linkedin-ad-library-scraper) | **RapidAPI:** [linkedin-ad-library-scraper-eu-dsa-ads-api](https://rapidapi.com/HYunLe/api/linkedin-ad-library-scraper-eu-dsa-ads-api) | **Zyla:** [zylalabs.com/id/17749](https://zylalabs.com/id/17749) | **OpenAPI 3.0.3:** [linkedin-ad-library.openapi-3.0.3.json](https://api.openagentgateway.shop/openapi/linkedin-ad-library.openapi-3.0.3.json)
- **o11 Gateway:** [linkedin.openagentgateway.shop/adlib](https://linkedin.openagentgateway.shop/adlib) ([route docs](./docs/o11-gateway.md#linkedin-ad-library))
- **Query Builder (`$0`):** [yun87457-web.github.io/linkedin-ad-library-mcp/](https://yun87457-web.github.io/linkedin-ad-library-mcp/)
- **Remote MCP URL:** `https://spiky-closet--linkedin-ad-library-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/linkedin-ad-library-mcp` | **npm:** `npx -y linkedin-ad-library-mcp`
- **GitHub:** [linkedin-ad-library-mcp](https://github.com/yun87457-web/linkedin-ad-library-mcp)

| Tool | Description |
| :--- | :--- |
| `search_linkedin_ads` | Search LinkedIn Ad Library ads by keyword, company name, numeric `companyIds`, `payers`, `countries`, date range, impression bounds, targeting facets, or `adFormats`. |
| `get_linkedin_ad_detail` | Fetch full details for a single numeric ad ID (supports `employerBrand: true` and `resolveDestinationUrls: true`). |
| `count_linkedin_ads` | Return LinkedIn's total matching count (unfiltered across `adFormats`) using 1 page fetch (`$0.0001`). |

---

## 12. SignalRadar B2B Buying Signals, Hiring Velocity & Pricing Diff MCP Server (`v1.0.0`)

Most outbound enrichment workflows glue together 5 separate SaaS tools and lose pricing history or ATS velocity. **SignalRadar** unites R2 daily 4-ATS hiring time series (Workday, Greenhouse, Ashby, Lever), 5-engine parallel enrichment (17-ATS hiring signals, Google Ads Transparency, StackScope pixels & DNS SaaS, SiteBrief contacts & `/llms.txt`, and SEC Form D / 8-K filings), and daily-bucketed `/pricing` tier & PLG diffs into a single deterministic `0–100` `signalScore`, `signalTier` (`hot` / `warm` / `cold`), `triggers[]`, and `outreachHook`.

- **Apify Store:** [apify.com/spiky_closet/b2b-buying-signals-radar](https://apify.com/spiky_closet/b2b-buying-signals-radar) | **OCI Gateway:** `https://api.openagentgateway.shop/radar` | **OpenAPI 3.0.3:** [radar.openapi-3.0.3.json](./openapi/radar.openapi-3.0.3.json)
- **o11 Gateway:** [docs/o11-gateway.md#radar](./docs/o11-gateway.md#radar)
- **Remote MCP URL:** `https://spiky-closet--b2b-buying-signals-radar.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/b2b-signal-radar-mcp` | **npm:** `npx -y signalradar-b2b-signals-mcp`
- **GitHub:** [b2b-signal-radar-mcp](https://github.com/yun87457-web/b2b-signal-radar-mcp) | [n8n Template](./b2b-signal-radar/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `get_buying_signals` | 1-call 5-engine enrichment + R2 hiring velocity + `/pricing` diff returning `signalScore` (`0–100`), `signalTier`, `triggers[]`, and `outreachHook`. |
| `track_hiring_velocity` | Sub-200ms disk-sharded R2 ATS hiring time series across Workday, Greenhouse, Ashby, and Lever (`sinceDays <= 35`, `minDeltaJobs`). |
| `detect_pricing_changes` | Live SiteBrief `/pricing` parse + diff against daily-bucketed canonical baselines (`addedTiers`, `removedTiers`, `plgFlagsDiff`). |

---

## Quick Setup (Claude Code, Claude Desktop, Cursor, VS Code)

### Option A: Zero-Install Remote Streamable HTTP (Recommended)

All twelve remote servers authenticate using your standard Apify API token (`Authorization: Bearer <APIFY_TOKEN>`):

```json
{
  "mcpServers": {
    "google-ads-transparency": {
      "url": "https://spiky-closet--google-ads-transparency-scraper.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "tech-stack-ad-pixels": {
      "url": "https://spiky-closet--tech-stack-ad-pixel-detector.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "ats-jobs-hiring-intel": {
      "url": "https://spiky-closet--ats-jobs-hiring-intel.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "website-contacts-pricing": {
      "url": "https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "sec-edgar-funding-insider": {
      "url": "https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "workday-jobs-scraper": {
      "url": "https://spiky-closet--workday-jobs-scraper.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "greenhouse-jobs-scraper": {
      "url": "https://spiky-closet--greenhouse-jobs-scraper.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "ashby-jobs-scraper": {
      "url": "https://spiky-closet--ashby-jobs-scraper.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "lever-jobs-scraper": {
      "url": "https://spiky-closet--lever-jobs-scraper.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "linkedin-jobs-scraper": {
      "url": "https://spiky-closet--linkedin-jobs-scraper.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "linkedin-ad-library": {
      "url": "https://spiky-closet--linkedin-ad-library-scraper.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "b2b-signal-radar": {
      "url": "https://spiky-closet--b2b-buying-signals-radar.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_API_TOKEN" }
    },
    "changelog-radar": {
      "url": "https://api.openagentgateway.shop/changelog/mcp",
      "headers": { "X-O11-Secret": "YOUR_GATEWAY_SECRET" }
    }
  }
}
```

### Option B: Local `npx` (`stdio`) Wrappers

Set `APIFY_TOKEN` in `env` for full quota across all twelve servers. Free Apify accounts include $5/month credit.

```json
{
  "mcpServers": {
    "google-ads-transparency": { "command": "npx", "args": ["-y", "adpulse-google-ads-transparency-mcp"] },
    "tech-stack-ad-pixels": { "command": "npx", "args": ["-y", "stackscope-tech-stack-ad-pixel-mcp"] },
    "ats-jobs-hiring-intel": { "command": "npx", "args": ["-y", "rolesignal-ats-jobs-intel-mcp"] },
    "website-contacts-pricing": { "command": "npx", "args": ["-y", "sitebrief-website-contacts-pricing-mcp"] },
    "sec-edgar-funding-insider": { "command": "npx", "args": ["-y", "filingsignal-sec-edgar-mcp"] },
    "workday-jobs-scraper": { "command": "npx", "args": ["-y", "workday-jobs-scraper-mcp"] },
    "greenhouse-jobs-scraper": { "command": "npx", "args": ["-y", "greenhouse-jobs-scraper-mcp"] },
    "ashby-jobs-scraper": { "command": "npx", "args": ["-y", "ashby-jobs-scraper-mcp"] },
    "lever-jobs-scraper": { "command": "npx", "args": ["-y", "lever-jobs-scraper-mcp"] },
    "linkedin-jobs-scraper": { "command": "npx", "args": ["-y", "linkedin-jobs-scraper-mcp"] },
    "linkedin-ad-library": { "command": "npx", "args": ["-y", "linkedin-ad-library-mcp"] },
    "b2b-signal-radar": { "command": "npx", "args": ["-y", "signalradar-b2b-signals-mcp"] }
  }
}
```

### Example Prompts Once Connected
- *"Check whether `allbirds.com`, `klaviyo.com`, and `linear.app` run paid ad pixels, pull their Meta and Google Ads IDs, and check which ones use Stripe and OpenAI."*
- *"Pull the top 5 highest-impression EU Google Ads for `shopify.com` in the last 30 days with structured ad copy."*
- *"Screen `stripe.com`, `ramp.com`, and `anthropic.com` across 17 ATS platforms (or search 699K+ global jobs via `searchAllCompanies: true`) for open engineering roles, median salary bands, and JD tech tags."*
- *"Enrich `linear.app` and `vercel.com` with verified emails, `/pricing` tiers, and `/llms.txt` briefs."*
- *"Find US operating startups that raised $2M+ in SEC Form D filings over the last 7 days (no SPVs) plus multi-insider Form 4 cluster buys."*
- *"Search all 2,687 Workday portals for remote US staff engineers paying $150K+ posted in the last 7 days, then pull Microsoft and Goldman Sachs via fallback."*
- *"Verify 5 LinkedIn job URLs against our 13,000+ board 4-ATS index to flag stale reposts and grab direct apply links."*

---

## Pricing & Examples

- **Apify Pay-Per-Event (`$0` start fee):** Free Apify tier includes `$5/mo` credit (FREE Ashby & Lever creator fees, up to 55,500+ Workday jobs, 26,300+ RoleSignal jobs, 25,000 SEC filings, 20,800+ LinkedIn details, 14,200+ enriched domains, 11,100+ StackScope domains, or 10,000 Greenhouse jobs/mo). Empty, filtered, and deduplicated rows cost `$0`.
- **RapidAPI, API.market & Zyla:** Free Basic plans across RapidAPI and API.market ([store/adpulse-labs](https://api.market/store/adpulse-labs)), plus 5 live Zyla Hub listings.
- **o11 Agent Gateway:** Per-call pricing (`$0.0005` to `$0.001` single, `$0.005` batch) documented in [docs/o11-gateway.md](./docs/o11-gateway.md) and [openagentgateway.shop](https://openagentgateway.shop/).
- **Code Quickstarts:** See [`examples/curl_examples.sh`](./examples/curl_examples.sh) and [`examples/python_quickstart.py`](./examples/python_quickstart.py).
