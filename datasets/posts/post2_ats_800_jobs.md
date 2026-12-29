# I pulled 800 live tech jobs across four ATS platforms and Ashby beat Workday on pay transparency

After 15 years writing backend systems before AI coding tools showed up, I retired from big tech two years ago and now build small scraping utilities mostly to stay sharp. Whenever I test commercial job scrapers, I keep running into the same annoying bugs. Stale ghost listings sit around for weeks, salary bands vanish halfway through parsing, and slow browser fleets bill way too much for simple public API data.

This week I grabbed 200 live job postings each from Ashby, Greenhouse, Workday, and Lever using my browserless Go scrapers. That gave me 800 fresh, deduplicated records pulled on the same morning for roughly half a penny of compute. Looking at the four platforms side by side exposed a much sharper gap in salary transparency and remote hiring than I expected.

![Ours RoleSignal 800 Live ATS Jobs Comparison Chart](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/datasets/ats_jobs_4platforms_dec2026.png)

## Salary transparency splits cleanly by platform

Ashby led every other platform by a wide margin. Out of 200 live postings, 131 listed a base salary range, which works out to 65.5 percent. The median disclosed band sat between 204K and 282K dollars.

Greenhouse came in second at 40.5 percent disclosed, followed closely by Workday at 39.5 percent and Lever at 37.5 percent. Workday surprised me on total compensation ceiling, though, since its median disclosed range stretched from 140K to 243K dollars even though fewer companies shared numbers up front.

## Remote work tells the opposite story

When I sorted the same 800 live roles by remote eligibility, Lever jumped straight to the front at 36.5 percent remote. Ashby followed at 27 percent and Greenhouse sat at 18.5 percent.

Workday landed far behind at just 6 percent remote across those 200 enterprise postings. If you are advising candidates or filtering leads by hiring posture, which ATS a company picks already reveals a lot before you read a single paragraph of the job description.

One small honesty note on the raw CSV files. Lever pulls from a broad global index, so a few non engineering listings slipped into that 200 row slice, and I kept them untouched inside the file so anyone running their own filters starts from clean unmodified output.

## Download the 800 row dataset or refresh it live

All four CSV files and the exact summary JSON sit completely free in [Four Platform ATS Jobs Dataset on GitHub](https://github.com/yun87457-web/adpulse-mcp-servers/tree/main/datasets/ats-jobs-dec2026). Every single chart number above comes straight from those downloaded rows with zero duplicate postings.

If you want to refresh the numbers for your own target companies, every scraper runs without headless browsers near server cost and works inside Apify free monthly credit with zero start fee. Jump straight into [Ashby Jobs Scraper on Apify](https://apify.com/spiky_closet/ashby-jobs-scraper), [Greenhouse Jobs Scraper on Apify](https://apify.com/spiky_closet/greenhouse-jobs-scraper), [Workday Jobs Scraper on Apify](https://apify.com/spiky_closet/workday-jobs-scraper), or [Lever Jobs Scraper on Apify](https://apify.com/spiky_closet/lever-jobs-scraper).

```text
Fetch live startup engineering roles using the Ashby Jobs Scraper on Apify (https://apify.com/spiky_closet/ashby-jobs-scraper). POST to https://api.apify.com/v2/acts/spiky_closet~ashby-jobs-scraper/run-sync-get-dataset-items with Bearer ${APIFY_TOKEN} and JSON {"companySlugs": ["openai", "linear", "vercel", "ramp"], "maxItems": 100}. Return title, company, remote flag, and salary range cleanly.
```

Let me know which company list or role slice you want me to snapshot next, and bookmark any actor you end up wiring into your pipeline.
