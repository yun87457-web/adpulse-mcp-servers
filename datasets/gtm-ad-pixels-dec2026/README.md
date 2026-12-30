# GTM Ad Pixels and Consent 100 Brand Dataset

This December 2026 snapshot inspects 100 brand websites collected on December 29, 2026, split evenly between 50 B2B SaaS domains and 50 DTC ecommerce brands. No personal identifiers are exported.

## Measured Highlights

Full HTML inspection succeeded on 87 domains (`87.0%`), while 13 domains fell back to DNS inspection behind WAF rules. Overall, 54 sites (`54.0%`) loaded Google Tag Manager, 61 sites (`61.0%`) exposed ad pixels, and 55 sites (`55.0%`) gated ad pixels behind consent banners.

Within the B2B SaaS cohort, 31 out of 50 sites (`62.0%`) used consent gating and 29 sites (`58.0%`) ran the LinkedIn Insight Tag compared with `4.0%` in DTC. TikTok Pixel skewed in the opposite direction at `30.0%` in DTC versus `6.0%` in B2B SaaS. OneTrust led detected consent platforms at 41 sites, followed by Ketch at 5, TrustArc at 4, and Osano at 4.

## Included Files

| File | Rows | Description |
| :--- | :---: | :--- |
| `gtm_ad_pixels_100.csv` | 100 | Per domain GTM container, pixel flags, consent tool, and DNS email provider |
| `summary.json` | 1 | Cohort and platform summary statistics |

## Refresh Live With Apify Free Tier

Apify includes `$5` in free monthly credits with a `$0` start fee, covering thousands of fast browserless tech stack and static GTM container checks every month.

[Run Ad Pixel and GTM Detector on Apify](https://apify.com/spiky_closet/gtm-ad-pixel-detector)

[Run StackScope Tech Stack Detector on Apify](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector)

```bash
curl -sS -X POST "https://api.apify.com/v2/acts/spiky_closet~gtm-ad-pixel-detector/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["hubspot.com", "linear.app", "figma.com"]}'
```
