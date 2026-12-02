# Quickstart Guide — AI Agent Success Stories Swarm

Get from zero to a validated episode and live ELDO browser staging in **under 5 minutes**.

---

## Prerequisites
- **Python 3.10+** (`python3 --version`)
- **Node.js 20+** (`node --version`)
- **CONNECT AI Browser (ELDO)** installed (`cab status` should report `running`)

---

## Step 1: Inspect the 20-Agent Swarm + Human CEO Roster
```bash
python3 orchestrator/swarm_orchestrator.py roster
```

## Step 2: Validate the Included Episode (`EP-001`)
```bash
python3 orchestrator/swarm_orchestrator.py validate --episode episodes/EP-001_intercom-fin-ai-agent
```
You should see `VALIDATION PASSED for EP-001_intercom-fin-ai-agent!`.

## Step 3: Run ELDO Browser Research Live
```bash
CAB_SHOW=1 CAB_AGENT=case_collector SWARM_MODE=research \
  EPISODE_DIR="/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/episodes/EP-001_intercom-fin-ai-agent" \
  node /Users/henryoh/.connect-ai/connect-ai-browser/0.7.10/bin/cab.mjs nodejs -f \
  "/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/eldo_browser/eldo_swarm_runner.mjs"
```

## Step 4: Scaffold Episode 002 (`EP-002`)
```bash
python3 orchestrator/swarm_orchestrator.py init --id EP-002 --slug "your-next-ai-swarm-story"
```

## Step 5: Stage All 9 Media Channels in ELDO
```bash
CAB_SHOW=1 CAB_AGENT=eldo_browser_ops SWARM_MODE=stage_all \
  EPISODE_DIR="/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/episodes/EP-001_intercom-fin-ai-agent" \
  node /Users/henryoh/.connect-ai/connect-ai-browser/0.7.10/bin/cab.mjs nodejs -f \
  "/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/eldo_browser/eldo_swarm_runner.mjs"
```
Verify your logins in the open ELDO tabs and click **Done** on the gold banner.
