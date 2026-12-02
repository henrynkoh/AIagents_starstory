# Step-by-Step Tutorial: Producing Your Next Episode (`EP-002`)

This tutorial walks you through creating, red-team auditing, and staging a complete multi-channel episode from scratch.

---

## Step 1: Scaffold the Episode Workspace
Run Agent 01's initializer:
```bash
python3 orchestrator/swarm_orchestrator.py init --id EP-002 --slug "klarna-ai-swarm"
```
This creates `episodes/EP-002_klarna-ai-swarm/` with:
- `story.md` (7-Act Master Template)
- `red_team_audit.md` (Agent 18 Gate)
- `seo_metadata.json`
- `channels/` (all 10 standardized channel drafts)
- `screenshots/research/` and `screenshots/channels/`

---

## Step 2: Collect Verified Web Evidence with ELDO (Agent 03)
Point `eldo_swarm_runner.mjs` at a primary source URL (or use default global directories):
```bash
CAB_SHOW=1 CAB_AGENT=case_collector SWARM_MODE=research \
  TARGET_URL="https://www.klarna.com/international/press/" \
  EPISODE_DIR="/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/episodes/EP-002_klarna-ai-swarm" \
  node /Users/henryoh/.connect-ai/connect-ai-browser/0.7.10/bin/cab.mjs nodejs -f \
  "/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/eldo_browser/eldo_swarm_runner.mjs"
```
This saves live screenshots and extracted text into `research_eldo_bundle.json`.

---

## Step 3: Populate `story.md`, `channels/`, and `ads/`
1. Fill out `story.md` following [templates/MASTER_STORY_TEMPLATE.md](file:///Users/henryoh/AI_Trading/follower_distribution_pack/AI%20Agent%20Success%20Stories/templates/MASTER_STORY_TEMPLATE.md).
2. Adapt `story.md` into all 10 `channels/*.md` files using [templates/MEDIA_CHANNEL_MATRIX.md](file:///Users/henryoh/AI_Trading/follower_distribution_pack/AI%20Agent%20Success%20Stories/templates/MEDIA_CHANNEL_MATRIX.md).
3. Create promotional creatives in `ads/` for Facebook, Instagram, Threads, Blogger, Naver Blog, Tistory, WordPress, Newsletter, and Email.

---

## Step 4: Run Agent 18's Red-Team Audit & Validation Gate
Have Agent 18 attack your draft in `red_team_audit.md`, issue Killer-Idea challenges, adopt at least 2 upgrades, and score ≥ 85/100 (`Status: PASS`). Then run:
```bash
python3 orchestrator/swarm_orchestrator.py validate --episode episodes/EP-002_klarna-ai-swarm
```

---

## Step 5: Stage in ELDO & Publish as Human CEO
Stage a single channel (e.g., `naver_blog`) or all 9 channels at once:
```bash
CAB_SHOW=1 CAB_AGENT=longform_blogger CHANNEL=naver_blog \
  EPISODE_DIR="/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/episodes/EP-002_klarna-ai-swarm" \
  node /Users/henryoh/.connect-ai/connect-ai-browser/0.7.10/bin/cab.mjs nodejs -f \
  "/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/eldo_browser/channel_publishers.mjs"
```
Review the draft in ELDO, click **Publish**, and click **Done** on the gold banner.
