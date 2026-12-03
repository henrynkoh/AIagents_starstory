<div align="center">

# AI Agent Success Stories — 20-Agent Swarm & ELDO Media Factory

[![Open Live Web App](https://img.shields.io/badge/▶%20OPEN%20LIVE%20WEB%20APP-https%3A%2F%2Fhenrynkoh.github.io%2FAIagents__starstory%2F-dc2626?style=for-the-badge)](https://henrynkoh.github.io/AIagents_starstory/)

*(Local dev URL when running locally: [http://localhost:3099/](http://localhost:3099/))*

**Plan · Collect · Verify · Script · Red-Team Audit · Publish Across 10+ Channels**  
*Real global business success stories powered by genuine AI Agent Swarms — showing entrepreneurs **what to do** and **how to do it**.*

[![GitHub Repo](https://img.shields.io/badge/GitHub-AIagents__starstory-181717?style=for-the-badge&logo=github)](https://github.com/henrynkoh/AIagents_starstory)
[![GitDiagram](https://img.shields.io/badge/GitDiagram-Live%20Architecture-f5b942?style=for-the-badge)](https://gitdiagram.com/henrynkoh/AIagents_starstory)
[![Gitingest](https://img.shields.io/badge/Gitingest-LLM%20Digest-34d399?style=for-the-badge)](https://gitingest.com/henrynkoh/AIagents_starstory)
[![Next.js](https://img.shields.io/badge/Landing%20App-Next.js%20%2B%20TS-000000?style=for-the-badge&logo=nextdotjs)](web/)

[Quickstart](docs/QUICKSTART.md) · [Operations Manual](docs/MANUAL.md) · [Tutorial](docs/TUTORIAL.md) · [EP-001 Showcase](episodes/EP-001_intercom-fin-ai-agent/story.md) · [Web Landing App](web/)

</div>

---

## System Architecture (GitDiagram Visual)

> Interactive version: **[gitdiagram.com/henrynkoh/AIagents_starstory](https://gitdiagram.com/henrynkoh/AIagents_starstory)** · Source: [docs/GITDIAGRAM.md](docs/GITDIAGRAM.md)

![GitDiagram Architecture](docs/assets/gitdiagram-visual.svg)

---

## Repository Prompt Digest (Gitingest Visual)

> Live LLM-ready digest: **[gitingest.com/henrynkoh/AIagents_starstory](https://gitingest.com/henrynkoh/AIagents_starstory)** · Full file: [gitingest_digest.txt](gitingest_digest.txt)

![Gitingest Digest](docs/assets/gitingest-visual.svg)

---

## The 20-AI-Agent Swarm + 1 Human CEO

| Layer | Roles | Core Responsibility |
| :--- | :--- | :--- |
| **Executive** | **Human CEO** + **Agent 01 (`chief-of-staff`)** | Strategic vision, task allocation across 19 agents, Gate 1–3 approvals |
| **Phase 1: Discovery** | **Agents 02–05** (`trend-scout`, `case-collector`, `fact-verifier`, `case-selector`) | Global case hunting via ELDO browser, anti-hype verification, scoring |
| **Phase 2: Blueprint** | **Agents 06–08** (`business-analyst`, `tech-architect`, `audience-translator`) | Unit economics, swarm architecture, "What & How" founder playbooks |
| **Phase 3: Production** | **Agents 09–12** (`story-architect`, `youtube-scriptwriter`, `visual-director`, `seo-metadata`) | Standardized 7-Act story, YouTube Long & Shorts, thumbnails, SEO |
| **Phase 4: Multi-Media** | **Agents 13–17** (`longform-blogger`, `community-publisher`, `shortform-social`, `direct-messenger`, `localization-editor`) | Identical story adapted to **Google Blog, Naver Blog, Tistory, Band, Facebook, Threads, Instagram, WhatsApp** |
| **Phase 5: Audit & Ops** | **Agent 18 (`red-team-auditor`)** + **Agent 19 (`eldo-browser-ops`)** | Mandatory adversarial critique + **Killer-Idea Upgrade Loop** (≥ 85/100) + ELDO browser staging |
| **Phase 6: Optimization** | **Agent 20 (`analytics-optimizer`)** | Post-publish CTR/retention feedback loop |

Full roster: [swarm/roster.json](swarm/roster.json)

---

## Interactive Web Landing Page (`web/`)

Built with **React + Next.js (App Router) + TypeScript** featuring:
- Interactive **20-Agent Swarm Explorer** (filter by phase, inspect Agent 01 & Agent 18 Red-Team Gate)
- **Episode `EP-001` Multi-Channel & Ad Studio** (switch live across all 10 channel outputs & 9 ad creatives)
- **GitDiagram & Gitingest Visual Inspector**

```bash
cd web && npm install && npm run dev
```

---

## CLI Quickstart (Orchestrator + ELDO Browser)

```bash
# 1. Inspect the 20-Agent Swarm + Human CEO
python3 orchestrator/swarm_orchestrator.py roster

# 2. Validate EP-001 against templates & Agent 18 Red-Team Gate (>= 85/100)
python3 orchestrator/swarm_orchestrator.py validate --episode episodes/EP-001_intercom-fin-ai-agent

# 3. Scaffold EP-002
python3 orchestrator/swarm_orchestrator.py init --id EP-002 --slug "your-next-story"

# 4. Run CONNECT AI Browser (ELDO) live research or 9-channel staging
CAB_SHOW=1 CAB_AGENT=eldo_browser_ops SWARM_MODE=stage_all \
  EPISODE_DIR="/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/episodes/EP-001_intercom-fin-ai-agent" \
  node /Users/henryoh/.connect-ai/connect-ai-browser/0.7.10/bin/cab.mjs nodejs -f \
  "/Users/henryoh/AI_Trading/follower_distribution_pack/AI Agent Success Stories/eldo_browser/eldo_swarm_runner.mjs"
```
