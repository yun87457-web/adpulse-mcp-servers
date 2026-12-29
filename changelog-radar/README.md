# ChangelogRadar — SaaS Changelog, Release Notes & GitHub Releases Radar (`v1.0`)

Browserless Go MCP server and REST API (`GOMEMLIMIT=40MiB`) that monitors SaaS `/changelog` pages, RSS/Atom feeds, and GitHub Releases without headless Chrome. Classifies every entry (`ai`, `api`, `pricing`, `security`, `breaking_change`, `feature`) and computes release velocity and `0-100` momentum scores.

## Endpoints & MCP Tools

- **Gateway Base:** `https://api.openagentgateway.shop/changelog`
- **OpenAPI 3.0.3 Spec:** `https://api.openagentgateway.shop/openapi/changelog.openapi-3.0.3.json`
- **MCP Endpoint:** `POST /mcp` (Streamable HTTP `2025-06-18`)
  1. `track_product_changelogs` — Full `/changelog` HTML, RSS/Atom, and GitHub Releases extraction
  2. `fetch_github_releases` — Focused GitHub Releases + `releases.atom` fallback
  3. `compare_release_velocity` — Side-by-side 7d/30d shipping cadence and momentum scores

## n8n Automation Template

Import [`n8n-template.json`](./n8n-template.json) to read competitor domains/repos from Google Sheets, query `POST /changelog/changelogs`, log momentum snapshots to Sheets, and alert Slack whenever `hasPricingUpdate` or `hasBreakingChange` is detected.
