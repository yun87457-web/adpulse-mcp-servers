# AdPulse Labs: Hosted MCP Servers and APIs

Nine browserless Go MCP servers (Streamable HTTP plus zero-dependency `npx` stdio wrappers) and REST APIs for Google Ads transparency, website tech stacks, 13-ATS hiring signals, B2B website enrichment, SEC EDGAR filings, enterprise Workday careers, global Greenhouse jobs, global Ashby startup jobs, and global US & EU Lever jobs.

*Independent tools, not affiliated with Google, Meta, BuiltWith, Wappalyzer, Shopify, Ashby, Greenhouse, Lever, Workday, SmartRecruiters, BambooHR, Recruitee, Workable, Personio, or the U.S. SEC.*

Free Apify accounts include $5/month in credit when you set `APIFY_TOKEN`, which covers thousands of lookups across all nine servers.

See [CLAY_RECIPES.md](./CLAY_RECIPES.md) for copy-paste Clay HTTP API configs, or import the `n8n-template.json` files inside the server folders into n8n.

---

## Live Server Catalog

| # | Server | Live Apify Version | Published `npx` Package | Apify Store | RapidAPI REST | Interactive Explorer | Video Demo |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- | :---: |
| 1 | [**Google Ads Transparency**](./google-ads-transparency/) | `v1.6.4` | `adpulse-google-ads-transparency-mcp` | [Apify](https://apify.com/spiky_closet/google-ads-transparency-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/google-ads-transparency-creative-spy) | [Live Tester](https://yun87457-web.github.io/google-ads-transparency-mcp/) | [Watch](https://youtu.be/HMAotZxj84g) |
| 2 | [**Tech Stack, Ad Pixels, and DNS SaaS**](./tech-stack-ad-pixels/) | `v1.4.9` | `stackscope-tech-stack-ad-pixel-mcp` | [Apify](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector) | [RapidAPI](https://rapidapi.com/HYunLe/api/website-tech-stack-ad-pixels-and-saas-detector) | [Live Tester](https://yun87457-web.github.io/tech-stack-ad-pixel-mcp/) | [Watch](https://youtu.be/usgnYxpwmpY) |
| 3 | [**Unified 13-ATS Jobs and Hiring Intel**](./ats-jobs-hiring-intel/) | `v1.4.11` | `rolesignal-ats-jobs-intel-mcp` | [Apify](https://apify.com/spiky_closet/ats-jobs-hiring-intel) | [RapidAPI](https://rapidapi.com/HYunLe/api/unified-multi-ats-jobs-salary-hiring-intelligence) | [Live Tester](https://yun87457-web.github.io/ats-jobs-hiring-intel-mcp/) | [Watch](https://youtu.be/UUYPICzVIDs) |
| 4 | [**SiteBrief — Website Contacts, Pricing & `/llms.txt`**](./website-contacts-pricing-intel/) | `v1.3.2` | `sitebrief-website-contacts-pricing-mcp` | [Apify](https://apify.com/spiky_closet/website-contacts-pricing-intel) | [RapidAPI](https://rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api) | [Live Tester](https://yun87457-web.github.io/website-contacts-pricing-mcp/) | [Watch](https://youtu.be/kJ6jlNMGiyM) |
| 5 | [**FilingSignal — All-in-One SEC EDGAR & 13-Tool MCP**](./sec-edgar-funding-insider/) | `v1.4.3` | `filingsignal-sec-edgar-mcp` | [Apify](https://apify.com/spiky_closet/sec-funding-insider-mcp) | [RapidAPI](https://rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api) | [Live Tester](https://yun87457-web.github.io/sec-edgar-funding-insider-mcp/) | [Watch](https://youtu.be/OqJYYcRUYWg) |
| 6 | [**Workday Jobs Scraper & Global Careers MCP**](./workday-jobs-scraper/) | `v2.1.1` | `workday-jobs-scraper-mcp` | [Apify](https://apify.com/spiky_closet/workday-jobs-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/workday-jobs-scraper-global-careers-api) | [Coverage Checker](https://yun87457-web.github.io/workday-jobs-scraper-mcp/) | — |
| 7 | [**Greenhouse Jobs Scraper & Global API MCP**](./greenhouse-jobs-scraper/) | `v2.0.0` | `greenhouse-jobs-scraper-mcp` | [Apify](https://apify.com/spiky_closet/greenhouse-jobs-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/greenhouse-jobs-scraper-global-careers-api) | [Coverage Checker](https://yun87457-web.github.io/greenhouse-jobs-scraper-mcp/) | — |
| 8 | [**Ashby Jobs Scraper & Global API MCP**](./ashby-jobs-scraper/) | `v2.0.0` | `ashby-jobs-scraper-mcp` | [Apify](https://apify.com/spiky_closet/ashby-jobs-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/ashby-jobs-scraper-global-careers-api) | [Coverage Checker](https://yun87457-web.github.io/ashby-jobs-scraper-mcp/) | — |
| 9 | [**Lever Jobs Scraper & Global US+EU API MCP**](./lever-jobs-scraper/) | `v2.0.0` | `lever-jobs-scraper-mcp` | [Apify](https://apify.com/spiky_closet/lever-jobs-scraper) | [RapidAPI](https://rapidapi.com/HYunLe/api/lever-jobs-scraper-global-61k-us-eu-careers-api) | [Coverage Checker](https://yun87457-web.github.io/lever-jobs-scraper-mcp/) | — |

### Multi-Marketplace REST & AI Agent Access

All nine APIs run on our hardened browserless Go gateway (`https://api.openagentgateway.shop`) and are also available across major developer & AI agent marketplaces:

- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs) (all 9 REST APIs)
- **o11 AI Agent Marketplace Docs:** [docs/o11-gateway.md](./docs/o11-gateway.md) (per-call `$0.0005`–`$0.001` single, `$0.005` batch)
- **Zyla API Hub (Live Public Pages):** [Greenhouse Jobs API](https://zylalabs.com/api-marketplace/search+%26+discovery/greenhouse+jobs+scraper+global+careers+api/17538) · [Ashby Jobs API](https://zylalabs.com/api-marketplace/search+%26+discovery/ashby+jobs+scraper+startup+careers+api/17542) · [Google Ads Transparency API](https://zylalabs.com/api-marketplace/search+%26+discovery/google+ads+transparency+creative+spy+api/17546) · [SEC EDGAR API](https://zylalabs.com/api-marketplace/finance+%26+payments/sec+edgar+form+d+form+4+8k+xbrl+13f+api/17550)

---

## 1. Google Ads Transparency MCP Server (`v1.6.4`)

![Google Ads Transparency Scraper v1.6.4 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/google-ads-v164-comparison.png)

[![yun87457-web/google-ads-transparency-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp)

Search active and historical creatives from the Google Ads Transparency Center in real time — including YouTube video oEmbed metadata & KVS thumbnails, HTML5 `clickTag` landing URLs, EU/EEA DSA impression ranges, audience targeting disclosures, structured ad copy, archived KVS creative images, 7-year political ad spend, and bulk domain ad-activity screening.

- **Remote MCP URL:** `https://spiky-closet--google-ads-transparency-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/google-ads-transparency-mcp`
- **npm (`stdio`):** `npx -y adpulse-google-ads-transparency-mcp`
- **GitHub Repo & Explorer:** https://github.com/yun87457-web/google-ads-transparency-mcp | https://yun87457-web.github.io/google-ads-transparency-mcp/
- **n8n Workflow Template:** [`google-ads-transparency/n8n-template.json`](./google-ads-transparency/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `search_google_ads` | Search creatives by domain (`shopify.com`), work email (`ceo@shopify.com`), brand (`삼성전자`, `Nike`), Advertiser ID (`AR...`), `AR.../CR...` pair, or Transparency URL with region/EU/EEA, format, platform, date preset, and `politicalAds` filters. |
| `check_domains_running_ads` | Batch-screen domains/emails/URLs to return 1 deterministic active-ad summary row per company (`hasActiveAds`, ad count range, `activityStatus`, `matchConfidence`, latest ad date). |
| `get_google_ad_creative` | Fetch full creative details, A/B variations, per-country EU DSA reach, and targeting disclosures for an `advertiserId` + `creativeId`. |

---

## 2. Website Tech Stack, Ad Pixels, and SaaS Detector MCP Server (`v1.4.9`)

![Tech Stack & Ad Pixel Detector v1.4.9 vs OSS Wappalyzer and named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/tech-stack-v149-comparison.png)

[![yun87457-web/tech-stack-ad-pixel-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/tech-stack-ad-pixel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/tech-stack-ad-pixel-mcp)

Browserless Go engine detecting 226 website technologies, unpacking static Google Tag Manager (`gtm.js`) containers for consent-gated ad pixel IDs (`AW-`, `GT-`, Meta, LinkedIn, TikTok, Bing UET, Pinterest, Reddit, X, GA4), emitting 7 flat CSV summary columns (`cmsSummary`, `ecommerceSummary`, `analyticsSummary`, `adsSummary`, `crmSummary`, `hostingSummary`, `aiDevToolsSummary`), and verifying 69+ internal SaaS tools via DNS (`MX`/`SPF`/`TXT`/`_dmarc`) even when homepages return HTTP 403. Priced at $0.90 per 1,000 domains on Apify ($0 start fee).

- **Remote MCP URL:** `https://spiky-closet--tech-stack-ad-pixel-detector.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/tech-stack-ad-pixel-detector-mcp`
- **npm (`stdio`):** `npx -y stackscope-tech-stack-ad-pixel-mcp`
- **GitHub Repo & Explorer:** https://github.com/yun87457-web/tech-stack-ad-pixel-mcp | https://yun87457-web.github.io/tech-stack-ad-pixel-mcp/
- **n8n Workflow Template:** [`tech-stack-ad-pixels/n8n-template.json`](./tech-stack-ad-pixels/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `scan_domains` | Full 4-layer scan (HTTP headers/HTML, static GTM pixel unpacking, DNS enterprise SaaS, optional `/ads.txt` even on WAF `403` publishers) with `mustHaveAny`, `mustHaveAll`, `mustNotHave`, and `onlyWithAdPixels` filters. |
| `extract_ad_pixels` | Focused paid-ad pixel & tracking ID extractor (`AW-`, Meta, LinkedIn, TikTok, Bing, GA4, HubSpot Portal ID). |
| `check_enterprise_saas` | Ultra-fast DNS-only (`skipHttp: true`) enterprise SaaS & email infrastructure check (`Google Workspace`, `Microsoft 365`, `DMARC`, `Stripe`, `OpenAI`, `Anthropic`, etc.). |

---

## 3. Unified 13-ATS Jobs, Salary, and Hiring Intelligence MCP Server (`v1.4.11`)

![B2B Hiring Signals & ATS API v1.4.11 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/ats-jobs-v1411-comparison.png)

[![yun87457-web/ats-jobs-hiring-intel-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp)

Browserless Go engine unifying 13 ATS platforms (`Ashby`, `Greenhouse`, `Lever`, `SmartRecruiters`, `Workday`, `BambooHR`, `Recruitee`, `Workable`, `Personio`, `Rippling`, `Gem`, `BreezyHR`, `Teamtailor`) behind a single input (`stripe.com`, `ceo@ramp.com`, career URLs, curated `boardPreset` lists, or slugs) with single-fetch ATS detection, normalized USD salary/equity bands, 135+ JD tech-stack signals, company rollups, and `onlyNewJobs` monitoring.

- **Remote MCP URL:** `https://spiky-closet--ats-jobs-hiring-intel.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/ats-jobs-hiring-intel-mcp`
- **npm (`stdio`):** `npx -y rolesignal-ats-jobs-intel-mcp`
- **GitHub Repo & Explorer:** https://github.com/yun87457-web/ats-jobs-hiring-intel-mcp | https://yun87457-web.github.io/ats-jobs-hiring-intel-mcp/
- **n8n Workflow Template:** [`ats-jobs-hiring-intel/n8n-template.json`](./ats-jobs-hiring-intel/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `get_company_jobs` | Fetch normalized open jobs across 13 ATS platforms from domains, emails, URLs, or slugs with remote/salary/department/title/recency/tech filters. |
| `detect_company_ats` | Auto-detect which ATS platform and board slug a company uses in `<400ms`. |
| `screen_hiring_signals` | Batch-screen companies into 1 summary row per company (`totalOpenJobs`, `boardTotalJobs`, `medianSalaryUsd`, `salaryCoveragePct`, `remotePct`, `topJdTechSignals`, `freshJobs7d`). |

---

## 4. SiteBrief — Website Contacts, People, Socials, Pricing & `/llms.txt` MCP Server (`v1.3.2`)

![Ours - SiteBrief v1.3.2 Blind 30-Domain Batch Benchmark vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/website-contacts-v132-blind30.png)

[![yun87457-web/website-contacts-pricing-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/website-contacts-pricing-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/website-contacts-pricing-mcp)

Browserless Go link-graph BFS enricher (`256 MB` RAM default, `87.4 MB` peak, **`$0` charged on 0 contacts by default**, `$0.50/1K` Free / `$0.35` Gold+, `$0` start fee): multilingual EN/DE/FR/ES/IT/NL/JP/KR discovery + sibling subdomains + adaptive Wave 2/`/sitemap.xml` fallback, `bestEmail` vs `otherEmails`, E.164 `bestPhone` & `fax` split, `contactFormKind`, `people` & EU `/impressum`, street-verified `address`, **20 social platforms**, live `/pricing`, DNS `MX`/`SPF`, `/llms.txt` briefs, and `watchName` diff monitoring. Blind 30-domain cold-start Batch: **`15.5s`** (`3.7–12.6×` faster than 5 named Apify competitors), **`24/30` clean email or phone**, **`0` demo/placeholder leaks** (`holded.com` & `webflow.com`), **`124` socials**, and **`$0.00050`/clean contacted**.

- **Apify Store:** [apify.com/spiky_closet/website-contacts-pricing-intel](https://apify.com/spiky_closet/website-contacts-pricing-intel)
- **RapidAPI REST:** [rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api](https://rapidapi.com/HYunLe/api/website-contacts-socials-pricing-llm-brief-api)
- **Remote MCP URL:** `https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/website-contacts-pricing-intel-mcp`
- **npm (`stdio`):** `npx -y sitebrief-website-contacts-pricing-mcp`
- **GitHub Repo & Explorer:** https://github.com/yun87457-web/website-contacts-pricing-mcp | https://yun87457-web.github.io/website-contacts-pricing-mcp/
- **n8n Workflow Template:** [`website-contacts-pricing-intel/n8n-template.json`](./website-contacts-pricing-intel/n8n-template.json)

```text
AI Coding Prompt — Integrate SiteBrief (https://apify.com/spiky_closet/website-contacts-pricing-intel) via Streamable HTTP MCP https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp (Bearer ${APIFY_TOKEN}) or npx -y sitebrief-website-contacts-pricing-mcp. Wire enrich_company_website, batch_enrich_domains, and extract_page_markdown, reading APIFY_TOKEN from env vars and handling status/statusReason cleanly.
```

| Tool | Description |
| :--- | :--- |
| `enrich_company_website` | Extract `bestEmail`, `otherEmails`, `bestPhone` (E.164), `fax`, `contactFormKind`, `address`, key `people`, 20 socials, `/pricing` tiers, DNS `MX`/`SPF`, and `/llms.txt` or clean Markdown brief (`$0` on 0 contacts). |
| `batch_enrich_domains` | Enrich up to 50 domains concurrently with optional `dedupeByFinalDomain` (`mergedInputs`), `watchName` diff mode, and `$0` billing on 0-contact rows. |
| `extract_page_markdown` | Convert any public webpage URL into clean, token-efficient Markdown for AI agents and RAG pipelines. |

---

## 5. FilingSignal — All-in-One SEC EDGAR & 13-Tool MCP Server (`v1.4.3`)

![Ours - FilingSignal v1.4.3 Head-to-Head SEC EDGAR Benchmark](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/sec-edgar-v143-comparison.png)

[![yun87457-web/sec-edgar-funding-insider-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/sec-edgar-funding-insider-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/sec-edgar-funding-insider-mcp)

Browserless Go SEC EDGAR engine (`256 MB` RAM default, `$0` start fee, `$1.50/1K` Free / `$0.90/1K` Gold+) unifying **11 SEC modes** and **13 Streamable HTTP MCP tools**: universal `10-K`/`10-Q`/`S-1`/`DEF 14A` search (`1.7s` / `2.9 MB` across 5 tickers balanced), TOC-filtered 10-K/10-Q narrative sections & overlapping RAG chunks (`3.5s` / `32.5 MB` across NVDA+AAPL+TSLA), deterministic YoY `Item 1A` Risk Factor Diff (`2.4s` / `$0` LLM), all-US XBRL Frames financial screener (`2.6s` / `2.3 MB` merging GAAP revenue frames for AMZN+WMT+AAPL+GOOGL), normalized 3-statement XBRL financials (10-K + standalone Q FCF), `100%` pure SPV/REIT-filtered Form D startups, VWAP Form 4 insider buys & cluster buys, Form 8-K + `EX-99.1`, Schedule `13D/13G` activist stakes, and 48 MB streaming `13F-HR` portfolios (`$6.79T` BlackRock in `2.5s`).

- **Apify Store:** [apify.com/spiky_closet/sec-funding-insider-mcp](https://apify.com/spiky_closet/sec-funding-insider-mcp)
- **RapidAPI REST:** [rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api](https://rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api)
- **Remote MCP URL:** `https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/sec-edgar-funding-insider-mcp`
- **npm (`stdio`):** `npx -y filingsignal-sec-edgar-mcp`
- **GitHub Repo & Explorer:** https://github.com/yun87457-web/sec-edgar-funding-insider-mcp | https://yun87457-web.github.io/sec-edgar-funding-insider-mcp/
- **n8n Workflow Template:** [`sec-edgar-funding-insider/n8n-template.json`](./sec-edgar-funding-insider/n8n-template.json)

```text
AI Coding Prompt — Integrate FilingSignal SEC EDGAR MCP (https://apify.com/spiky_closet/sec-funding-insider-mcp) via Streamable HTTP https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp (Bearer ${APIFY_TOKEN}) or npx -y filingsignal-sec-edgar-mcp. Use its 13 tools (search_sec_filings, extract_filing_sections, diff_risk_factors, screen_xbrl_companies, get_company_financials, search_startup_funding, search_insider_trades, find_insider_cluster_buys, search_corporate_events, search_activist_stakes, search_13f_holdings, get_company_sec_dossier, get_filing_document) reading APIFY_TOKEN from env vars.
```

| Tool | Description |
| :--- | :--- |
| `search_sec_filings` | Search ANY SEC form (`10-K`, `10-Q`, `S-1`, `DEF 14A`, `20-F`, `6-K`) across 1–50 tickers or full-text EFTS search. |
| `extract_filing_sections` | Extract TOC-filtered `Item 1`, `Item 1A`, `Item 1C`, `Item 7`, `10-Q` sections + overlapping UTF-8 safe RAG chunks. |
| `diff_risk_factors` | Deterministic Year-over-Year 10-K `Item 1A` Risk Factor Diff (`addedRisks`, `modifiedRisks`, `removedRisks`, `$0` LLM). |
| `screen_xbrl_companies` | Cross-company US public stock screener (`revenue`, `net_income`, `rd`, `assets`, `cash`, `debt`, `ocf`, `capex`, `eps`) via SEC XBRL Frames. |
| `get_company_financials` | Normalized XBRL 3-statement financials (up to 10y 10-K + standalone quarterly cash flow & FCF). |
| `search_startup_funding` | SPV/REIT-filtered Form D startup funding rounds with `sortBy`, `entityTypes`, `states`, `industries`, `ceoName`, `signerName`. |
| `search_insider_trades` | Form 4 open-market buys/sells with VWAP consolidation, joint-filer dedup, footnote price recovery, `exclude10b51`, `cSuiteOnly`. |
| `find_insider_cluster_buys` | Multi-insider open-market cluster buys (`minBuyers >= 2`, `netBuyOnly: true`, cross-filing D/I anti-gaming dedup). |
| `search_corporate_events` | Form 8-K events (all 33 official item codes including rare `1.05` Cybersecurity & `2.05` Layoffs) with `EX-99.1` press releases. |
| `search_activist_stakes` | Schedule `13D` activist stakes (with Item 4 Purpose) and `13G` passive 5%+ stakes enriched with ticker & exchange. |
| `search_13f_holdings` | Quarterly `13F-HR` institutional portfolios (48 MB streaming XML, CUSIP consolidation, `holdingQuery`). |
| `get_company_sec_dossier` | Single-call ticker/CIK dossier combining XBRL financials, recent Form 8-K events, and consolidated Form 4 activity. |
| `get_filing_document` | Fetch and clean any SEC EDGAR filing or `EX-99.1` exhibit with auto-CIK recovery into agent-safe text. |

---

## 6. Workday Jobs Scraper & Global Enterprise Careers MCP Server (`v2.1.1`)

![Workday Jobs Scraper v2.1 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/workday-jobs-v21-comparison.png)

[![yun87457-web/workday-jobs-scraper-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/workday-jobs-scraper-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/workday-jobs-scraper-mcp)

Browserless Go Workday scraper & global careers index covering **2,687 live Workday portals (1,471 employers · 371,961+ live jobs)** across `myworkdayjobs.com` & `myworkdaysite.com`, automatic `>2,000` `jobFamilyGroup` bypass (NVIDIA 2,654/2,654 in 57s), pre-hydrated `workday/jd/` 2.7s bulk JD streaming, keyless **Oracle Cloud HCM & Eightfold** enterprise fallback (Microsoft, Goldman Sachs, Oracle, Dell, Ford, Ericsson), USD salary parsing, 135+ tech signals, and SEC/Wikidata firmographics at **$1.00 / 1K jobs** ($0.70 Gold+, $0 start fee).

- **Remote MCP URL:** `https://spiky-closet--workday-jobs-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/workday-jobs-scraper-mcp`
- **npm (`stdio`):** `npx -y workday-jobs-scraper-mcp`
- **GitHub Repo & Live Coverage Checker:** https://github.com/yun87457-web/workday-jobs-scraper-mcp | https://yun87457-web.github.io/workday-jobs-scraper-mcp/

| Tool | Description |
| :--- | :--- |
| `search_workday_jobs` | Direct live scrape by company name/domain/URL OR global search across 371K+ Workday jobs (`searchAllCompanies: true`) with USD salary, tech stack, deterministic geo, SEC/Wikidata filters, and Oracle/Eightfold/12-ATS fallback. |
| `resolve_workday_company` | Resolve any company to all verified 1:N Workday/Oracle/Eightfold career portals, live open job counts, and SEC/Wikidata company profile. |
| `get_workday_hiring_signals` | Generate 1-row-per-company enterprise hiring summaries (live open roles, 7d velocity, remote share %, median USD salary, top JD tech stack). |

---

## 7. Greenhouse Jobs Scraper & Global Careers MCP Server (`v2.0.0`)

![Ours - Greenhouse Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/greenhouse-jobs-v20-comparison.png)

Zero-browser Go engine covering **5,642 live-verified US & EU Greenhouse boards (191,214 100%-hydrated jobs, refreshed every 2 hours)** with uncapped single-GET board pulls (128 MB streaming decoder for 46 MB SpaceX/Anduril boards), multi-zone `pay_input_ranges` (91,699 salaried roles, 29-currency FX, hourly/OTE separation), full application form questions (`?questions=true`), single-job `?gh_jid=` lookups (`$0 closed_job` on 404), live `/departments` & `/offices` trees (streams Stripe's 28.99 MB `/offices` in `< 4 MB` RAM), official LinkedIn company URLs (1,956 boards / 47.0% job-weighted), 212 YC startups, 319 SEC major-exchange companies, and Cross-ATS fallback. Priced at **$1.00 / 1K jobs** ($0.70 Gold+, `$0` start fee).

- **Apify Store:** [apify.com/spiky_closet/greenhouse-jobs-scraper](https://apify.com/spiky_closet/greenhouse-jobs-scraper)
- **RapidAPI REST:** [rapidapi.com/HYunLe/api/greenhouse-jobs-scraper-global-careers-api](https://rapidapi.com/HYunLe/api/greenhouse-jobs-scraper-global-careers-api)
- **Live Employer Coverage Checker (`$0`):** [yun87457-web.github.io/greenhouse-jobs-scraper-mcp/](https://yun87457-web.github.io/greenhouse-jobs-scraper-mcp/)
- **Remote MCP URL:** `https://spiky-closet--greenhouse-jobs-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/greenhouse-jobs-scraper-mcp`
- **npm (`stdio`):** `npx -y greenhouse-jobs-scraper-mcp`
- **GitHub Repo:** https://github.com/yun87457-web/greenhouse-jobs-scraper-mcp
- **n8n Workflow Template:** [`greenhouse-jobs-scraper/n8n-template.json`](./greenhouse-jobs-scraper/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `search_greenhouse_jobs` | Search live Greenhouse jobs by company/slug, single `jobIds` (`?gh_jid=`), board org trees (`departments`/`offices`), or globally across all 5,642 boards (`searchAllCompanies: true`) with multi-zone USD salaries, `?questions=true`, official LinkedIn, YC/SEC filters, and Cross-ATS fallback. |
| `resolve_greenhouse_company` | Resolve any company name, domain, slug, or URL to its live Greenhouse board slug, open job count, official LinkedIn URL, and YC/SEC/Wikidata firmographics. |
| `get_greenhouse_hiring_signals` | Generate 1-row-per-company hiring summaries (direct or global across 5,642 boards): live open roles, 7d/30d velocity, remote share %, median USD salary, top JD tech stack, official LinkedIn, YC batch, and SEC exchange. |

---

## 8. Ashby Jobs Scraper & Global Careers MCP Server (`v2.0.0`)

![Ours - Ashby Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/ashby-jobs-v20-comparison.png)

Zero-browser Go engine covering **3,771 live-verified Ashby boards (66,976 100%-hydrated jobs, refreshed every 2 hours)** with uncapped 128 MB streaming board pulls (OpenAI 878 jobs / 15.17 MB in 0.86s), Dual-Layer Compensation (32,874 salaried roles, 30-currency FX, Harvey `MXV` preservation, plus Notion 131 & Cohere CAD/hr JD recovery), OpenAI Hybrid false-remote fix (`0%` hybrid leakage), post-filter GraphQL application form questions (`includeQuestions: true`), single-job `?ashby_jid=` lookups (`$0 closed_job` on 404), recursive `/teams` & `/departments` org trees (`0.07s`), **614 Y Combinator startups**, **1,289 official LinkedIn company URLs** (`60.5%` job-weighted), **19 verified NYSE/Nasdaq SEC issuers**, and Cross-ATS fallback. Priced at **$1.00 / 1K jobs** ($0.70 Gold+, `$0` start fee).

- **Apify Store:** [apify.com/spiky_closet/ashby-jobs-scraper](https://apify.com/spiky_closet/ashby-jobs-scraper)
- **RapidAPI REST:** [rapidapi.com/HYunLe/api/ashby-jobs-scraper-global-careers-api](https://rapidapi.com/HYunLe/api/ashby-jobs-scraper-global-careers-api)
- **Live Employer Coverage Checker (`$0`):** [yun87457-web.github.io/ashby-jobs-scraper-mcp/](https://yun87457-web.github.io/ashby-jobs-scraper-mcp/)
- **Remote MCP URL:** `https://spiky-closet--ashby-jobs-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/ashby-jobs-scraper-mcp`
- **npm (`stdio`):** `npx -y ashby-jobs-scraper-mcp`
- **GitHub Repo:** https://github.com/yun87457-web/ashby-jobs-scraper-mcp
- **n8n Workflow Template:** [`ashby-jobs-scraper/n8n-template.json`](./ashby-jobs-scraper/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `search_ashby_jobs` | Search live Ashby jobs by company/slug, single `jobIds` (`?ashby_jid=`), recursive org trees (`teams`/`departments`), or globally across all 3,771 boards (`searchAllCompanies: true`) with dual-layer USD salaries, equity signals, OpenAI Hybrid fix, application form questions, 614 YC startups, official LinkedIn, SEC tickers, and Cross-ATS fallback. |
| `resolve_ashby_company` | Resolve any company name, domain, slug, or URL to its live Ashby board slug, open job count, official website/LinkedIn URL, YC batch, and SEC ticker. |
| `get_ashby_hiring_signals` | Generate 1-row-per-company hiring summaries (direct or global across 3,771 boards): live open roles, 7d/30d velocity, remote/hybrid share %, median USD salary, equity share, top JD tech stack, official LinkedIn, YC batch, and SEC exchange. |

---

## 9. Lever Jobs Scraper & Global US+EU Careers MCP Server (`v2.0.0`)

![Ours - Lever Jobs Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/lever-jobs-v20-comparison.png)

Zero-browser Go engine covering **1,663 live-verified US & EU Lever boards (`1,591` US + `72` EU, `61,708` 100%-hydrated jobs, refreshed every 2 hours)** with uncapped 128 MB streaming board pulls (Veeva 11.93 MB / 869 jobs in `2.24s`), native `api.eu.lever.co` dual-cluster routing (`boardRegion: us|eu`), Dual-Layer 7-Interval Compensation (25,058 salaried roles, 30-currency FX, plus Palantir 240/315 = `76.2%` JD salary recovery), post-filter `/apply` custom application form questions (`includeQuestions: true`), single-job UUID lookups (`$0 closed_job` on 404), live `/teams`, `/departments` & `/locations` structures, **1,000 official LinkedIn pages**, **89 Y Combinator startups**, **20 verified NYSE/Nasdaq SEC issuers**, and Cross-ATS fallback. Priced at **$1.00 / 1K jobs** ($0.70 Gold+, `$0` start fee).

- **Apify Store:** [apify.com/spiky_closet/lever-jobs-scraper](https://apify.com/spiky_closet/lever-jobs-scraper)
- **Live US+EU Coverage Checker (`$0`):** [yun87457-web.github.io/lever-jobs-scraper-mcp/](https://yun87457-web.github.io/lever-jobs-scraper-mcp/)
- **Remote MCP URL:** `https://spiky-closet--lever-jobs-scraper.apify.actor/mcp`
- **Official MCP Registry:** `io.github.yun87457-web/lever-jobs-scraper-mcp`
- **npm (`stdio`):** `npx -y lever-jobs-scraper-mcp`
- **GitHub Repo:** https://github.com/yun87457-web/lever-jobs-scraper-mcp
- **n8n Workflow Template:** [`lever-jobs-scraper/n8n-template.json`](./lever-jobs-scraper/n8n-template.json)

| Tool | Description |
| :--- | :--- |
| `search_lever_jobs` | Search live US & EU Lever jobs by company/slug/eu:{slug}, single `jobIds`, board structures (`teams`/`departments`/`locations`), or globally across all 1,663 US+EU boards (`searchAllCompanies: true`, `boardRegion: us|eu`) with dual-layer 7-interval USD salaries, `/apply` questions, official LinkedIn, YC/SEC filters, and Cross-ATS fallback. |
| `resolve_lever_company` | Resolve any company name, domain, slug, or URL to its live US or EU Lever board slug, `boardRegion`, open job count, official website/LinkedIn URL, YC batch, and SEC ticker. |
| `get_lever_hiring_signals` | Generate 1-row-per-company hiring summaries (direct or global across 1,663 US+EU boards): live open roles, `boardRegion`, 7d/30d velocity, remote/hybrid share %, median USD salary, equity share, top JD tech stack, official LinkedIn, YC batch, and SEC exchange. |

---

## Quick Setup (Claude Code, Claude Desktop, Cursor, VS Code)

### Option A: Zero-Install Remote Streamable HTTP (Recommended)

All nine remote servers authenticate using your standard Apify API token (`Authorization: Bearer <APIFY_TOKEN>`):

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
    }
  }
}
```

### Option B: Local `npx` (`stdio`) Wrappers

For clients that prefer `stdio` MCP servers (set `APIFY_TOKEN` in `env` for full quota across all nine servers; free Apify accounts include $5/month credit):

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
    "lever-jobs-scraper": { "command": "npx", "args": ["-y", "lever-jobs-scraper-mcp"] }
  }
}
```

### Example Prompts Once Connected
- *"Check whether `allbirds.com`, `klaviyo.com`, and `linear.app` run paid ad pixels, extract their Meta/Google Ads IDs, and check which ones use Stripe and OpenAI."*
- *"Pull the top 5 highest-impression EU Google Ads for `shopify.com` in the last 30 days with structured ad copy."*
- *"Screen `stripe.com`, `ramp.com`, and `anthropic.com` for open engineering roles, median salary bands, and JD tech signals."*
- *"Enrich `linear.app` and `vercel.com` with verified emails, `/pricing` tiers, and `/llms.txt` briefs."*
- *"Find US operating startups that raised $2M+ in SEC Form D filings over the last 7 days (excluding SPVs and funds) plus any multi-insider Form 4 cluster buys."*
- *"Search all 2,687 Workday career portals for remote US staff software engineers with $150K+ USD salaries posted in the last 7 days, plus pull Microsoft (Eightfold) and Goldman Sachs (Oracle Cloud HCM) roles."*

---

## Pricing & Examples

- **Apify Pay-Per-Event (`$0` start fee):** Free Apify tier includes `$5/mo` credit (up to 10,000 enriched domains or 5,000 ATS/Workday jobs/mo), with tiered volume discounts (`FREE` → `GOLD`+) and `$0` charged on filtered-out, unreachable, or deduplicated rows.
- **RapidAPI REST Tiers:** Free Basic plan (`$0/mo`, hard cap) plus Pro, Ultra, and Mega plans across the RapidAPI-listed servers (Workday also exposes direct Apify Standby REST endpoints).
- **Code Quickstarts:** See [`examples/curl_examples.sh`](./examples/curl_examples.sh) and [`examples/python_quickstart.py`](./examples/python_quickstart.py).
