/**
 * ELDO Single-Channel Draft Stager
 *
 * Opens a specific media channel in its own dedicated ELDO taskSpace
 * (so multiple agents can run in parallel and be viewed with `cab tile` or `cab wall`),
 * loads the prepared markdown file from the episode's `channels/` folder,
 * and pauses with `task.askHuman()` before any final public submission.
 *
 * Usage:
 *   CAB_AGENT=longform_blogger CHANNEL=naver_blog EPISODE_DIR="/abs/path/to/EP-001" \
 *     node /Users/henryoh/.connect-ai/connect-ai-browser/0.7.10/bin/cab.mjs nodejs -f \
 *     "/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/eldo_browser/channel_publishers.mjs"
 */

const { default: fs } = await import("node:fs");
const { default: path } = await import("node:path");

const CHANNEL = process.env.CHANNEL || "naver_blog";
const EPISODE_DIR =
  process.env.EPISODE_DIR ||
  "/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/episodes/EP-001_real-ai-swarm";

const CHANNEL_MAP = {
  youtube_long: {
    url: "https://studio.youtube.com",
    file: "channels/youtube_long.md",
    label: "YouTube Studio (Long-Form)",
  },
  youtube_shorts: {
    url: "https://studio.youtube.com",
    file: "channels/youtube_shorts.md",
    label: "YouTube Studio (Shorts)",
  },
  google_blog: {
    url: "https://www.blogger.com",
    file: "channels/google_blog.md",
    label: "Google Blogger",
  },
  naver_blog: {
    url: "https://blog.naver.com",
    file: "channels/naver_blog.md",
    label: "Naver Blog",
  },
  tistory_blog: {
    url: "https://www.tistory.com",
    file: "channels/tistory_blog.md",
    label: "Tistory Blog",
  },
  naver_band: {
    url: "https://band.us",
    file: "channels/naver_band.md",
    label: "Naver Band",
  },
  facebook_post: {
    url: "https://www.facebook.com",
    file: "channels/facebook_post.md",
    label: "Facebook",
  },
  threads_post: {
    url: "https://www.threads.net",
    file: "channels/threads_post.md",
    label: "Threads",
  },
  instagram_carousel: {
    url: "https://www.instagram.com",
    file: "channels/instagram_carousel.md",
    label: "Instagram",
  },
  whatsapp_broadcast: {
    url: "https://web.whatsapp.com",
    file: "channels/whatsapp_broadcast.md",
    label: "WhatsApp Web",
  },
};

const cfg = CHANNEL_MAP[CHANNEL];
if (!cfg) {
  throw new Error(`Unknown CHANNEL="${CHANNEL}". Valid options: ${Object.keys(CHANNEL_MAP).join(", ")}`);
}

const contentPath = path.join(EPISODE_DIR, cfg.file);
if (!fs.existsSync(contentPath)) {
  throw new Error(`Missing channel content file: ${contentPath}`);
}
const draftText = fs.readFileSync(contentPath, "utf8");

const task = await taskSpace(`publish-${CHANNEL}`);
const existingPages = await task.pages();
const page = existingPages[0] || (await task.newPage());

await task.plan([
  `Open ${cfg.label}`,
  "Confirm login & editor readiness",
  "Hand off to Human CEO for final review & publish",
]);

await task.step(`Open ${cfg.label}`);
await page.goto(cfg.url, { label: `Opening ${cfg.label}` });
await page.waitForLoadState();

await task.step("Confirm login & editor readiness");
console.log(
  JSON.stringify(
    {
      channel: CHANNEL,
      label: cfg.label,
      contentPath,
      previewChars: draftText.length,
      spaceId: task.spaceId,
    },
    null,
    2
  )
);

await task.step("Hand off to Human CEO for final review & publish");
await task.askHuman(
  `${cfg.label} is open. Draft content (${draftText.length} chars) is ready at ${contentPath}. Review/paste into the composer and click Done when finished.`
);

await task.done();
