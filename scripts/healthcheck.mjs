#!/usr/bin/env node
/**
 * Weekly zero-cost live healthcheck & regression suite for all 10 flagship MCP servers.
 * - Tier 1 (always runs, $0): Apify Store HTTP 200, Chart PNGs HTTP 200, npm latest matches server.json,
 *   Official MCP Registry latest matches server.json.
 * - Tier 2 (runs when APIFY_TOKEN is set): Live Standby /mcp initialize + tools/list + 1 lightweight
 *   real tool call per server to catch upstream API/DOM breakages before customers hit them.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const TOKEN = (process.env.APIFY_TOKEN || "").trim();
const SKIP_REGISTRY_VERSION = process.env.SKIP_REGISTRY_VERSION === "1";

const SERVERS = [
  {
    id: "adpulse",
    subdir: "google-ads-transparency",
    storeUrl: "https://apify.com/spiky_closet/google-ads-transparency-scraper",
    chartUrl: "https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/adpulse-v20-comparison.png",
    minTools: 3,
    smokeTool: "check_domains_running_ads",
    smokeArgs: { domains: ["shopify.com"], region: "US" },
    assertText: (txt) => /shopify\.com/i.test(txt) && /hasActiveAds|activityStatus|advertiser/i.test(txt),
  },
  {
    id: "rolesignal",
    subdir: "ats-jobs-hiring-intel",
    storeUrl: "https://apify.com/spiky_closet/ats-jobs-hiring-intel",
    chartUrl: "https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/rolesignal-v20-comparison.png",
    minTools: 3,
    smokeTool: "detect_company_ats",
    smokeArgs: { company: "stripe.com" },
    assertText: (txt) => /stripe\.com/i.test(txt) && /greenhouse/i.test(txt),
  },
  {
    id: "stackscope",
    subdir: "tech-stack-ad-pixels",
    storeUrl: "https://apify.com/spiky_closet/tech-stack-ad-pixel-detector",
    chartUrl: "https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/tech-stack-v149-comparison.png",
    minTools: 3,
    smokeTool: "scan_domains",
    smokeArgs: { domains: ["linear.app"], checkDns: true, unpackGtm: false },
    assertText: (txt) => /linear\.app/i.test(txt) && /technologies|signals|dns/i.test(txt),
  },
  {
    id: "sitebrief",
    subdir: "website-contacts-pricing-intel",
    storeUrl: "https://apify.com/spiky_closet/website-contacts-pricing-intel",
    chartUrl: "https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/website-contacts-v132-blind30.png",
    minTools: 3,
    smokeTool: "enrich_company_website",
    smokeArgs: { domain: "stripe.com", includeLlmsTxt: true, maxPages: 2 },
    assertText: (txt) => /stripe\.com/i.test(txt) && /llms|social|status|email|pricing/i.test(txt),
  },
  {
    id: "filingsignal",
    subdir: "sec-edgar-funding-insider",
    storeUrl: "https://apify.com/spiky_closet/sec-funding-insider-mcp",
    chartUrl: "https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/sec-edgar-v143-comparison.png",
    minTools: 13,
    smokeTool: "screen_xbrl_companies",
    smokeArgs: { metric: "revenue", period: "CY2025", maxResults: 3 },
    assertText: (txt) => /AMZN|WMT/i.test(txt) && /xbrl_screener/i.test(txt),
  },
  {
    id: "workday",
    subdir: "workday-jobs-scraper",
    storeUrl: "https://apify.com/spiky_closet/workday-jobs-scraper",
    chartUrl: "https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/workday-jobs-v21-comparison.png",
    minTools: 3,
    smokeTool: "resolve_workday_company",
    smokeArgs: { company: "NVIDIA" },
    assertText: (txt) => /nvidia/i.test(txt) && /NVIDIAExternalCareerSite/i.test(txt),
  },
  {
    id: "greenhouse",
    subdir: "greenhouse-jobs-scraper",
    storeUrl: "https://apify.com/spiky_closet/greenhouse-jobs-scraper",
    chartUrl: "https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/greenhouse-jobs-v20-comparison.png",
    minTools: 3,
    smokeTool: "resolve_greenhouse_company",
    smokeArgs: { company: "Anthropic" },
    assertText: (txt) => /anthropic/i.test(txt) && /anthropicresearch/i.test(txt),
  },
  {
    id: "ashby",
    subdir: "ashby-jobs-scraper",
    storeUrl: "https://apify.com/spiky_closet/ashby-jobs-scraper",
    chartUrl: "https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/ashby-jobs-v20-comparison.png",
    minTools: 3,
    smokeTool: "resolve_ashby_company",
    smokeArgs: { company: "OpenAI" },
    assertText: (txt) => /openai/i.test(txt) && /ashby/i.test(txt),
  },
  {
    id: "lever",
    subdir: "lever-jobs-scraper",
    storeUrl: "https://apify.com/spiky_closet/lever-jobs-scraper",
    chartUrl: "https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/lever-jobs-v20-comparison.png",
    minTools: 3,
    smokeTool: "resolve_lever_company",
    smokeArgs: { company: "Palantir" },
    assertText: (txt) => /palantir/i.test(txt) && /lever/i.test(txt),
  },
  {
    id: "linkedin",
    subdir: "linkedin-jobs-scraper",
    storeUrl: "https://apify.com/spiky_closet/linkedin-jobs-scraper",
    chartUrl: "https://raw.githubusercontent.com/yun87457-web/linkedin-jobs-scraper-mcp/main/assets/linkedin-scraper-v2-overview.png",
    minTools: 3,
    smokeTool: "verify_linkedin_job_ats",
    smokeArgs: { jobIds: ["4472384142"] },
    assertText: (txt) => /4472384142/.test(txt) && /atsVerificationStatus|ghostJobRisk/i.test(txt),
  },
];

const failures = [];
const summary = [];

function record(ok, label, detail) {
  const icon = ok ? "PASS" : "FAIL";
  const line = `[${icon}] ${label}: ${detail}`;
  console.log(line);
  summary.push(line);
  if (!ok) failures.push(line);
}

async function fetchWithTimeout(url, opts = {}, timeoutMs = 25000) {
  return fetch(url, { ...opts, signal: AbortSignal.timeout(timeoutMs) });
}

const MULTI_TENANT_ACTOR_IDS = new Set([
  "UXd9Tz4g6wsNtMPdR", // linkedin-jobs-scraper
  "Z4Kbt45FZcJOiJA8E", // linkedin-ad-library-scraper
]);
const OWNER_USER_ID = "kFSNWqewayx9cP8Ba";

async function freeOneStandbySlot() {
  try {
    const r = await fetchWithTimeout(
      `https://api.apify.com/v2/actor-runs?token=${encodeURIComponent(TOKEN)}&status=RUNNING&limit=10`
    );
    if (!r.ok) return false;
    const d = await r.json();
    const runs = (d?.data?.items || []).filter(
      (item) =>
        item?.meta?.origin === "STANDBY" &&
        item?.userId === OWNER_USER_ID &&
        !MULTI_TENANT_ACTOR_IDS.has(item?.actId)
    );
    runs.sort((a, b) => new Date(a.startedAt || 0) - new Date(b.startedAt || 0));
    if (runs.length === 0) return false;
    const oldest = runs[0];
    const ab = await fetchWithTimeout(
      `https://api.apify.com/v2/actor-runs/${oldest.id}/abort?token=${encodeURIComponent(TOKEN)}`,
      { method: "POST" }
    );
    if (ab.ok) {
      await new Promise((res) => setTimeout(res, 1500));
      return true;
    }
  } catch {
    // ignore cleanup errors; retry will surface real failure
  }
  return false;
}

async function rpc(url, method, params = {}, retried = false) {
  const res = await fetchWithTimeout(
    url,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        Authorization: `Bearer ${TOKEN}`,
      },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    },
    35000
  );
  const txt = await res.text();
  if (!res.ok) {
    if (!retried && /cannot-start-actor-runs|exceed your limit/i.test(txt)) {
      const freed = await freeOneStandbySlot();
      if (freed) return rpc(url, method, params, true);
    }
    throw new Error(`HTTP ${res.status}: ${txt.slice(0, 180)}`);
  }
  const ct = res.headers.get("content-type") || "";
  if (ct.includes("text/event-stream")) {
    const lines = txt.split(/\r?\n/).filter((l) => l.startsWith("data:"));
    for (let i = lines.length - 1; i >= 0; i--) {
      const raw = lines[i].slice(5).trim();
      if (raw && raw !== "[DONE]") return JSON.parse(raw);
    }
    throw new Error("Empty SSE stream");
  }
  return JSON.parse(txt);
}

async function checkTier1(s) {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, s.subdir, "server.json"), "utf8"));
  const expectedVer = manifest.version;
  const npmPkg = manifest.packages[0].identifier;
  const registryName = manifest.name;

  // 1) Apify Store URL
  try {
    const r = await fetchWithTimeout(s.storeUrl, { headers: { "User-Agent": "MarginSwitch-Healthcheck/1.0" } });
    record(r.status === 200, `${s.id} store`, `HTTP ${r.status}`);
  } catch (e) {
    record(false, `${s.id} store`, e.message);
  }

  // 2) Benchmark Chart PNG
  try {
    const r = await fetchWithTimeout(s.chartUrl, { method: "HEAD" });
    record(r.status === 200, `${s.id} chart`, `HTTP ${r.status}`);
  } catch (e) {
    record(false, `${s.id} chart`, e.message);
  }

  // 3) npm latest version matches server.json
  try {
    const r = await fetchWithTimeout(`https://registry.npmjs.org/${encodeURIComponent(npmPkg)}/latest`);
    const d = await r.json();
    record(r.ok && d.version === expectedVer, `${s.id} npm`, `${npmPkg}@${d.version} (expected ${expectedVer})`);
  } catch (e) {
    record(false, `${s.id} npm`, e.message);
  }

  // 4) Official MCP Registry latest version matches server.json
  if (!SKIP_REGISTRY_VERSION) {
    try {
      const r = await fetchWithTimeout(
        `https://registry.modelcontextprotocol.io/v0/servers?search=${encodeURIComponent(registryName)}`
      );
      const d = await r.json();
      const hits = (d.servers || []).filter((item) => (item.server || item).name === registryName);
      const versions = hits.map((item) => (item.server || item).version);
      const hasLatest = versions.includes(expectedVer);
      record(r.ok && hasLatest, `${s.id} mcp-registry`, `found=${JSON.stringify(versions)} (expected ${expectedVer})`);
    } catch (e) {
      record(false, `${s.id} mcp-registry`, e.message);
    }
  }
}

async function checkTier2(s) {
  if (!TOKEN) {
    console.log(`[SKIP] ${s.id} live-mcp: APIFY_TOKEN not set`);
    return;
  }
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, s.subdir, "server.json"), "utf8"));
  const mcpUrl = manifest.remotes[0].url;
  try {
    const t0 = Date.now();
    const init = await rpc(mcpUrl, "initialize", {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: { name: "weekly-healthcheck", version: "1.0.0" },
    });
    const tl = await rpc(mcpUrl, "tools/list", {});
    const tools = tl?.result?.tools || [];
    const ms = Date.now() - t0;
    record(
      Boolean(init?.result?.serverInfo?.name) && tools.length >= s.minTools,
      `${s.id} mcp-handshake`,
      `${init?.result?.serverInfo?.name}@${init?.result?.serverInfo?.version} tools=${tools.length} (${ms}ms)`
    );

    const t1 = Date.now();
    const call = await rpc(mcpUrl, "tools/call", { name: s.smokeTool, arguments: s.smokeArgs });
    const callMs = Date.now() - t1;
    const isErr = Boolean(call?.error || call?.result?.isError);
    const txt = (call?.result?.content || []).map((c) => c.text || "").join("\n");
    const ok = !isErr && txt.length > 20 && s.assertText(txt);
    record(ok, `${s.id} smoke(${s.smokeTool})`, `${callMs}ms bytes=${txt.length}${ok ? "" : " sample=" + txt.slice(0, 140)}`);
  } catch (e) {
    record(false, `${s.id} live-mcp`, e.message);
  }
}

await Promise.all(SERVERS.map(checkTier1));
for (const s of SERVERS) {
  await checkTier2(s);
}

// Tier 1/2 OCI $0 Gateway checks (always tests /healthz; optional authenticated smoke if OCI_GATEWAY_SMOKE_SECRET is set).
async function checkOCIGateway() {
  const ociBase = (process.env.OCI_GATEWAY_BASE_URL || "https://api.openagentgateway.shop").replace(/\/+$/, "");
  const ociPrefixes = ["workday", "greenhouse", "ashby", "lever", "rolesignal", "adpulse", "stackscope", "sitebrief", "sec"];
  for (const pfx of ociPrefixes) {
    try {
      const t0 = Date.now();
      const r = await fetchWithTimeout(`${ociBase}/${pfx}/healthz`, {}, 10000);
      const ms = Date.now() - t0;
      record(r.status === 200, `oci ${pfx}/healthz`, `HTTP ${r.status} (${ms}ms)`);
    } catch (e) {
      record(false, `oci ${pfx}/healthz`, e.message);
    }
  }
  const linkedinBase = (process.env.LINKEDIN_GATEWAY_BASE_URL || "https://linkedin.openagentgateway.shop").replace(/\/+$/, "");
  try {
    const t0 = Date.now();
    const r = await fetchWithTimeout(`${linkedinBase}/healthz`, {}, 10000);
    const ms = Date.now() - t0;
    record(r.status === 200, "oci linkedin/healthz", `HTTP ${r.status} (${ms}ms)`);
  } catch (e) {
    record(false, "oci linkedin/healthz", e.message);
  }
  const smokeSecret = (process.env.OCI_GATEWAY_SMOKE_SECRET || "").trim();
  if (smokeSecret) {
    try {
      const r = await fetchWithTimeout(`${ociBase}/workday/detect?company=nvidia`, {
        headers: { "X-Gateway-Smoke-Secret": smokeSecret },
      }, 15000);
      const txt = await r.text();
      record(r.status === 200 && /nvidia/i.test(txt), "oci smoke workday/detect", `HTTP ${r.status} bytes=${txt.length}`);
    } catch (e) {
      record(false, "oci smoke workday/detect", e.message);
    }
  } else {
    console.log("[SKIP] oci smoke workday/detect: OCI_GATEWAY_SMOKE_SECRET not set");
  }
}

if (process.env.SKIP_OCI_GATEWAY !== "1") {
  await checkOCIGateway();
}

if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(
    process.env.GITHUB_STEP_SUMMARY,
    `## Weekly MCP Healthcheck (${failures.length === 0 ? "ALL PASS" : `${failures.length} FAILED`})\n\n\`\`\`text\n${summary.join("\n")}\n\`\`\`\n`
  );
}

if (failures.length > 0) {
  console.error(`\nHealthcheck FAILED (${failures.length} failure(s)).`);
  process.exit(1);
}
console.log("\nAll healthcheck assertions PASSED.");
