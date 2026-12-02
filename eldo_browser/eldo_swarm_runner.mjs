/**
 * ELDO Swarm Browser Runner (CONNECT AI Browser / @CONNECT-AI-LAB)
 *
 * Run via:
 *   CAB_AGENT=case_collector node /Users/henryoh/.connect-ai/connect-ai-browser/0.7.10/bin/cab.mjs nodejs -f \
 *     "/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/eldo_browser/eldo_swarm_runner.mjs"
 *
 * Environment variables:
 *   EPISODE_DIR   Absolute path to the episode folder (e.g., .../episodes/EP-001_klarna-ai-agents)
 *   SWARM_MODE    "research" | "verify" | "stage_all" (default: "research")
 *   TARGET_URL    Optional URL for quick research/clipping
 */

const { default: fs } = await import("node:fs");
const { default: path } = await import("node:path");

const EPISODE_DIR =
  process.env.EPISODE_DIR ||
  "/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/episodes/EP-001_real-ai-swarm";
const SWARM_MODE = process.env.SWARM_MODE || "research";
const AGENT_NAME = process.env.CAB_AGENT || "eldo_browser_ops";

const RESEARCH_TARGETS = [
  {
    key: "yc_agents",
    label: "YC AI Agent Companies",
    url: "https://www.ycombinator.com/companies?tags=AI%20Assistant",
  },
  {
    key: "producthunt_agents",
    label: "Product Hunt AI Agents",
    url: "https://www.producthunt.com/search?q=ai%20agent",
  },
];

const CHANNEL_URLS = {
  youtube_studio: "https://studio.youtube.com",
  google_blog: "https://www.blogger.com",
  naver_blog: "https://blog.naver.com",
  tistory_blog: "https://www.tistory.com",
  naver_band: "https://band.us",
  facebook: "https://www.facebook.com",
  threads: "https://www.threads.net",
  instagram: "https://www.instagram.com",
  whatsapp: "https://web.whatsapp.com",
};

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

async function runResearchSpace() {
  const spaceName = `${AGENT_NAME}-research`;
  const task = await taskSpace(spaceName);
  const shotsDir = path.join(EPISODE_DIR, "screenshots", "research");
  ensureDir(shotsDir);

  await task.plan([
    "Open global AI Agent directories",
    "Capture snapshots and evidence screenshots",
    "Save research summary for Agent 04 & 05",
  ]);

  const findings = [];
  const targets = process.env.TARGET_URL
    ? [{ key: "custom_target", label: "Custom Target", url: process.env.TARGET_URL }]
    : RESEARCH_TARGETS;

  await task.step("Open global AI Agent directories");
  const existingPages = await task.pages();
  const page = existingPages[0] || (await task.newPage());

  for (const target of targets) {
    await page.goto(target.url, { label: `Opening ${target.label}` });
    await page.waitForLoadState();
    const title = await page.title();
    const extracted = await page.extract({ maxChars: 4000 });
    const shotPath = path.join(shotsDir, `${target.key}.png`);
    await page.screenshot({ path: shotPath });

    const extractedText =
      typeof extracted === "string"
        ? extracted
        : extracted?.text || extracted?.content || JSON.stringify(extracted);

    findings.push({
      key: target.key,
      url: target.url,
      title,
      screenshot: shotPath,
      excerpt: String(extractedText).slice(0, 1200),
      collectedAt: new Date().toISOString(),
    });
  }

  await task.step("Capture snapshots and evidence screenshots");
  const outPath = path.join(EPISODE_DIR, "research_eldo_bundle.json");
  ensureDir(path.dirname(outPath));
  fs.writeFileSync(outPath, JSON.stringify({ spaceId: task.spaceId, findings }, null, 2), "utf8");

  await task.step("Save research summary for Agent 04 & 05");
  console.log(JSON.stringify({ status: "ok", mode: "research", spaceId: task.spaceId, outPath }, null, 2));

  // Always keep the browser window and tabs open for the Human CEO
  await task.done();
}

async function runStageAllChannels() {
  const task = await taskSpace(`${AGENT_NAME}-staging`);
  const shotsDir = path.join(EPISODE_DIR, "screenshots", "channels");
  ensureDir(shotsDir);

  const channelEntries = Object.entries(CHANNEL_URLS);
  await task.plan([
    "Open all 9 media channel tabs",
    "Verify login state (ask Human CEO if needed)",
    "Capture ready-to-publish staging screenshots",
  ]);

  await task.step("Open all 9 media channel tabs");
  const stagingReport = [];
  const initialPages = await task.pages();

  for (let i = 0; i < channelEntries.length; i++) {
    const [channelKey, url] = channelEntries[i];
    const page = i === 0 && initialPages[0] ? initialPages[0] : await task.newPage();
    await page.goto(url, { label: `Opening ${channelKey}` });
    await page.waitForLoadState();
    const currentUrl = await page.url();
    const title = await page.title();
    stagingReport.push({ channelKey, targetUrl: url, currentUrl, title, page });
  }

  await task.step("Verify login state (ask Human CEO if needed)");
  await task.askHuman(
    "ELDO has opened all 9 media channels (YouTube Studio, Blogger, Naver Blog, Tistory, Band, Facebook, Threads, Instagram, WhatsApp). Please verify you are signed in to each tab, then click Done so ELDO can capture staging screenshots."
  );

  await task.step("Capture ready-to-publish staging screenshots");
  for (const item of stagingReport) {
    const shotPath = path.join(shotsDir, `${item.channelKey}.png`);
    await item.page.screenshot({ path: shotPath });
    item.screenshot = shotPath;
    delete item.page;
  }

  const reportPath = path.join(EPISODE_DIR, "eldo_staging_report.json");
  fs.writeFileSync(reportPath, JSON.stringify({ spaceId: task.spaceId, stagingReport }, null, 2), "utf8");
  console.log(JSON.stringify({ status: "ok", mode: "stage_all", spaceId: task.spaceId, reportPath }, null, 2));

  await task.done();
}

if (SWARM_MODE === "stage_all") {
  await runStageAllChannels();
} else {
  await runResearchSpace();
}
