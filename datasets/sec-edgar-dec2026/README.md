# SEC EDGAR Form D and Form 4 Dataset

This December 2026 snapshot exports 201 official U.S. SEC EDGAR filings collected on December 29, 2026, combining 101 Form D private offering notices (filed December 23 to December 29, 2026) and 100 Form 4 insider transaction rows (filed December 28 to December 29, 2026).

## Measured Highlights

Form D filings disclosed `$1.06B` in total amount sold across 93 reporting filings, with a median amount sold of `$500,000` and a median offering size of `$2,075,000`. Exactly 95 filings (`94.06%`) are headquartered in the United States and 54 (`53.47%`) involve SAFE or convertible structures. Two zero sold placeholder filings of `$990B` and `$999B` remain in the CSV for transparency and are flagged under `outlierOfferingsOver10B` in `summary.json`.

Form 4 filings cover 39 public issuers across Nasdaq (58 rows) and NYSE (42 rows), split into 60 buy rows (`$20.93M` total volume) and 40 sell rows (`$31.43M` total volume). C suite executives accounted for 48 rows (`48.0%`).

## Included Files

| File | Rows | Description |
| :--- | :---: | :--- |
| `form_d_dec2026.csv` | 101 | Official SEC Form D private offering notices |
| `form_4_dec2026.csv` | 100 | Official SEC Form 4 insider buys and sells |
| `summary.json` | 1 | Computed funding totals, outlier flags, and insider breakdowns |

## Refresh Live With Apify Free Tier

Apify includes `$5` in free monthly credits with a `$0` start fee, covering thousands of fast structured SEC EDGAR lookups including Form D, Form 4 VWAP clusters, Form 8K, XBRL financials, 13D, and 13F.

[Run FilingSignal SEC EDGAR MCP on Apify](https://apify.com/spiky_closet/sec-funding-insider-mcp)

```bash
curl -sS -X POST "https://api.apify.com/v2/acts/spiky_closet~sec-funding-insider-mcp/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"mode": "form_d", "sinceDays": 7, "maxItems": 50}'
```
