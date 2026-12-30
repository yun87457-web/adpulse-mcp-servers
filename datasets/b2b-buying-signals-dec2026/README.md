# B2B Buying Signals 50 Company Dataset

This December 2026 snapshot scores 50 B2B software and public tech domains on December 29, 2026 using five live signals in one pass. No personal emails or private contact profiles appear in the exported CSV.

## Measured Highlights

Signal scores range from 10 to 55 with a median of 37.5 and a mean of 35.2, splitting into 30 warm accounts and 20 cold accounts. Live ATS boards matched 47 out of 50 companies, totaling 7,998 open roles and 328 fresh roles posted within 7 days.

Google Ads Transparency returned active creatives for 49 out of 50 companies. Forty domains (`80.0%`) exposed a public `/pricing` page, 34 domains (`68.0%`) served a live `/llms.txt` file, 25 showed detected ad pixels, and 12 matched official SEC EDGAR filings. Among the 33 companies disclosing salary medians, the median midpoint reached `$198,000`.

## Included Files

| File | Rows | Description |
| :--- | :---: | :--- |
| `b2b_buying_signals_50.csv` | 50 | Composite buying signal scores, triggers, hiring counts, ads, pixels, pricing, and SEC matches |
| `summary.json` | 1 | Computed signal breakdown and top trigger counts |

## Refresh Live With Apify Free Tier

Apify includes `$5` in free monthly credits with a `$0` start fee, letting you score fresh prospect domains in one API call without managing multiple scrapers.

[Run SignalRadar B2B Buying Signals on Apify](https://apify.com/spiky_closet/b2b-buying-signals-radar)

```bash
curl -sS -X POST "https://api.apify.com/v2/acts/spiky_closet~b2b-buying-signals-radar/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["klaviyo.com", "datadoghq.com", "ramp.com", "linear.app"], "sinceDays": 14, "includePricingDiff": true, "includeSec": true}'
```
