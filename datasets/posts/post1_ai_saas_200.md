# I crawled 200 AI and SaaS websites and 77.5 percent already serve llms.txt

Two years after retiring from big tech as a Senior Staff backend engineer, I spend most mornings building small Go tools out of curiosity. Back before AI coding assistants existed, I spent 15 years writing backend services where every millisecond and megabyte mattered. Most commercial website enrichment tools still feel stuck in the past, firing up heavy headless browsers just to miss pricing pages and drop demo email addresses into your spreadsheet.

Last week I wanted to know how modern AI and developer tool companies actually structure their public websites today. So I pointed my lightweight Go scraper at 200 well known public AI, devtool, and B2B SaaS domains, turned on pricing and DNS checks, and let the whole run finish for less than a tenth of a penny in cloud compute. The results surprised me enough that I decided to share the entire CSV dataset for free.

![Ours SiteBrief 200 AI and SaaS Open Dataset Chart](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/datasets/ai_saas_200_llms_pricing_dec2026.png)

## What actually showed up across 200 sites

Out of 200 real public domains, 155 already serve a live llms.txt file for AI agents and coding assistants. A year ago that felt like a niche experiment, and now more than three quarters of the developer SaaS crowd treats it like robots.txt.

Pricing transparency was even higher. Public pricing pages appeared on 176 of the 200 domains, and among those 176 companies, 75.6 percent offer a free product led tier while 52.3 percent expose usage based pricing alongside an enterprise tier. Almost every single one also listed an enterprise contact option.

The email infrastructure split honestly made me laugh. DNS MX records showed 175 out of 200 domains running Google Workspace, which works out to 87.5 percent. Only three domains in the entire sample ran Microsoft 365.

## Clean contact extraction without browser bloat

Without launching a single Chrome container, my Go crawler pulled clean contact details from 81 percent of those 200 sites and social links from 92.5 percent. Only seven domains hit tough bot walls and one needed browser JavaScript.

You can download the complete deduplicated spreadsheet, the 30 domain pricing sample, and the llms.txt sample right from [Free Open Datasets on GitHub](https://github.com/yun87457-web/adpulse-mcp-servers/tree/main/datasets/ai-saas-200-dec2026). Every number in this post comes straight from the included summary file, with no personal contact records exported.

## Run it yourself on your own domain list

I priced the hosted tool close to server cost, and Apify gives every new account five dollars of free credit each month which covers thousands of fresh domains with zero start fee. You can click straight into [Try SiteBrief on Apify](https://apify.com/spiky_closet/website-contacts-pricing-intel) or paste this prompt into Claude Code or Cursor to wire it up in one shot.

```text
Connect the SiteBrief Website Contacts and Pricing Intel MCP server (https://apify.com/spiky_closet/website-contacts-pricing-intel) using Streamable HTTP endpoint https://spiky-closet--website-contacts-pricing-intel.apify.actor/mcp with Authorization Bearer ${APIFY_TOKEN}. Call enrich_company_website on ["linear.app", "vercel.com", "stripe.com"] with includePricing true, includeLlmsTxt true, and includeDns true.
```

You can also browse the standalone [SaaS Pricing Scraper on Apify](https://apify.com/spiky_closet/saas-pricing-scraper) and the [llms.txt Scraper on Apify](https://apify.com/spiky_closet/llms-txt-scraper) if you only want one piece of the pipeline. If the free dataset saves you an afternoon of manual research, feel free to bookmark the actor or tell me which set of domains I should crawl next.
