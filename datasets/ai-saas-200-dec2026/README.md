# AI, DevTool and B2B SaaS 200 Website Dataset

This December 2026 snapshot captures 260 rows across 200 live AI, DevTool, and B2B SaaS domains plus 30 pricing page samples and 30 `llms.txt` samples collected on December 29, 2026. No personal contacts, recruiter profiles, or private identifiers appear in any file.

## Measured Highlights

Across the 200 scanned domains, 155 websites (`77.5%`) serve a live `/llms.txt` file and 176 websites (`88.0%`) expose a public `/pricing` page. Among those pricing pages, 133 (`75.57%`) offer a free tier, `55.68%` include a free trial, `52.27%` use usage based pricing, and `96.59%` list an enterprise tier.

Mail infrastructure skews heavily toward Google Workspace at 175 domains (`87.5%`), compared with 3 domains (`1.5%`) on Microsoft 365 and 18 (`9.0%`) on custom mail servers. Automated contact extraction succeeded on 162 domains (`81.0%`), finding emails on 145 domains (`72.5%`), phones on 55 domains (`27.5%`), and social links on 185 domains (`92.5%`).

## Included Files

| File | Description |
| :--- | :--- |
| `ai_saas_200_enrichment.csv` | Full 200 domain enrichment rows with contacts, DNS mail provider, pricing flags, and socials |
| `saas_pricing_sample.csv` | 30 structured `/pricing` page samples |
| `llms_txt_sample.csv` | 30 parsed `/llms.txt` file samples |
| `summary.json` | Computed dataset summary statistics |

## Refresh Live With Apify Free Tier

Apify includes `$5` in free monthly credits with a `$0` start fee, covering thousands of fresh domain scans every month. Run any of the actors below on your own target list.

[Run SiteBrief Website Contacts and Pricing on Apify](https://apify.com/spiky_closet/website-contacts-pricing-intel)

[Run SaaS Pricing Scraper on Apify](https://apify.com/spiky_closet/saas-pricing-scraper)

[Run llms.txt Scraper on Apify](https://apify.com/spiky_closet/llms-txt-scraper)

```bash
curl -sS -X POST "https://api.apify.com/v2/acts/spiky_closet~website-contacts-pricing-intel/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["linear.app", "vercel.com", "stripe.com"], "includePricing": true, "includeLlmsTxt": true, "includeDns": true}'
```
