# FilingSignal SEC EDGAR API & 13-Tool MCP Server (`v1.4`, npm `1.4.3`)

![Ours - FilingSignal v1.4.3 Head-to-Head SEC EDGAR Benchmark](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/sec-edgar-v143-comparison.png)

[![yun87457-web/sec-edgar-funding-insider-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/sec-edgar-funding-insider-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/sec-edgar-funding-insider-mcp)

Parsing BlackRock's 23 MB `13F-HR` XML file in Python OOMs cheap workers. FilingSignal streams it in **2.5 seconds** inside **61 MB RAM**, unifies **11 SEC modes** across **13 MCP tools**, diffs YoY 10-K `Item 1A` risks for `$0` LLM cost, and strips SPV/REIT noise from Form D startup rounds. Priced at `$0.20/1K` Free (`$0.14` Gold+, `$0` start fee, 25,000 filings free/mo on `$5`, `$0` empty rows).

## Head-to-Head Benchmark (`Dec 24 to 25, 2026`)

- **5-Ticker `10-K / 10-Q / DEF 14A` (15 rows):** `1.7s` (`2.9 MB` RAM, `5/5` tickers balanced) vs `constructive_calm` `5.5s` (`50.5 MB`, NVDA only) and `autofacts` `4.4s` (`57.4 MB`, NVDA only).
- **3-Ticker 10-K Sections (`NVDA, AAPL, TSLA`):** `3.5s` (`32.5 MB`, `71` RAG chunks, `0` TOC leaks) vs `autofacts` `3.8s` (`131.7 MB`, NVDA only).
- **YoY 10-K `Item 1A` Risk Diff:** `2.4s` (`29.5 MB`, `$0` LLM cost across 6 full 10-Ks).
- **US Revenue Screener (`CY2025` Top 20):** `2.6s` (`2.3 MB`, catches AMZN, WMT, AAPL, GOOGL with tickers) vs `autofacts` `4.1s` (`46.2 MB`, missed AMZN and AAPL).
- **Form D & 13F-HR:** `30/30` pure startups (`0` SPV/REIT/dup) and `$6.79T` BlackRock (`5,805` positions) in `2.5s`.

## MCP Tools (13 Tools, Streamable HTTP & `npx`)

Endpoint: `https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp`

| Tool | Description |
| :--- | :--- |
| `search_sec_filings` | Search `10-K`, `10-Q`, `S-1`, `DEF 14A`, `20-F`, and `6-K` across 1 to 50 tickers or full-text EFTS. |
| `extract_filing_sections` | Extract TOC-filtered `Item 1`, `Item 1A`, `Item 1C`, `Item 7`, and `10-Q` sections plus overlapping RAG chunks. |
| `diff_risk_factors` | Deterministic YoY 10-K `Item 1A` risk diff at `$0` LLM cost. |
| `screen_xbrl_companies` | Cross-company US stock screener via SEC XBRL Frames (`revenue`, `net_income`, `rd`, `assets`, `cash`, `debt`, `ocf`, `capex`, `eps`). |
| `get_company_financials` | Normalized XBRL 3-statement annual history (10-K) plus standalone quarterly cash flow and FCF. |
| `search_startup_funding` | SPV/REIT-filtered Form D startup rounds with `sortBy`, `entityTypes`, `states`, `industries`, `ceoName`, and `signerName`. |
| `search_insider_trades` | Form 4 open-market trades with VWAP consolidation, joint-filer dedup, footnote prices, `exclude10b51`, and `cSuiteOnly`. |
| `find_insider_cluster_buys` | Multi-insider cluster buys (`minBuyers >= 2`, `netBuyOnly: true`, cross-filing D/I dedup). |
| `search_corporate_events` | Form 8-K events (all 33 items including `1.05` and `2.05`) with `EX-99.1` press releases. |
| `search_activist_stakes` | Schedule `13D` activist stakes (Item 4 Purpose) and `13G` passive 5%+ stakes with ticker and exchange. |
| `search_13f_holdings` | Quarterly `13F-HR` institutional portfolios (48 MB streaming XML, CUSIP consolidation, `holdingQuery`). |
| `get_company_sec_dossier` | Single-call ticker/CIK dossier combining XBRL financials, 8-K events, and Form 4 trades. |
| `get_filing_document` | Fetch and clean any SEC filing or `EX-99.1` exhibit with auto-CIK recovery. |

## Quick Setup

```json
{
  "mcpServers": {
    "filingsignal-sec-edgar": {
      "url": "https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

Or run locally over stdio: `npx -y filingsignal-sec-edgar-mcp`.

## n8n Workflow Template

Import [`n8n-template.json`](./n8n-template.json) to monitor SPV-filtered Form D startup funding rounds (`$1M+`) with Slack alerts.

## Verified Scale Run (`2,000 × 3` Exact, Jan 2027) & Free Datasets

- **`sec-funding-insider-mcp` (`1.4.14`):** `2000/2000 × 3` exact (`10-K`), `0` dups, `p50=39.4s / p95=64.3s`, `26.1 MB` peak RAM, `cik 100%`, `secFilingUrl 100%`, `$0.20/1K` list (`$0.0030` compute/2K — 4.4× cheaper than `logiover` `$0.8775/1K`).
- **Free Live Open Datasets:** [Hugging Face (`kannsky1/ats-jobs-36k-2026-q4`)](https://huggingface.co/datasets/kannsky1/ats-jobs-36k-2026-q4) · [Kaggle (`hyunle/ats-jobs-36k-live-tech-jobs`)](https://www.kaggle.com/datasets/hyunle/ats-jobs-36k-live-tech-jobs)

## Also Available On

- **Apify Store:** [apify.com/spiky_closet/sec-funding-insider-mcp](https://apify.com/spiky_closet/sec-funding-insider-mcp)
- **RapidAPI REST:** [sec-edgar-form-d-funding-form-4-insider-8-k-api](https://rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api)
- **API.market Store:** [api.market/store/adpulse-labs](https://api.market/store/adpulse-labs)
- **o11 Gateway Docs:** [o11-gateway.md#sec](https://github.com/yun87457-web/adpulse-mcp-servers/blob/main/docs/o11-gateway.md#sec)
- **Zyla API Hub:** [SEC EDGAR API (#17550)](https://zylalabs.com/api-marketplace/market+data+%26+trading/sec+edgar+filings+form+d+form+4+xbrl+and+13f+api/17550)
- **Live Explorer:** [yun87457-web.github.io/sec-edgar-funding-insider-mcp/](https://yun87457-web.github.io/sec-edgar-funding-insider-mcp/)
- **Gateway Portal:** [openagentgateway.shop](https://openagentgateway.shop/)
- **Video Demo:** [youtu.be/OqJYYcRUYWg](https://youtu.be/OqJYYcRUYWg)
- **Official MCP Registry:** `io.github.yun87457-web/sec-edgar-funding-insider-mcp` | **npm:** `npx -y filingsignal-sec-edgar-mcp`
- **All 10 AdPulse Labs APIs:** [adpulse-mcp-servers](https://github.com/yun87457-web/adpulse-mcp-servers)
