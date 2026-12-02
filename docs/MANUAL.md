# Operations Manual — 20-Agent Swarm & ELDO Media Factory

## 1. Governance Model (1 Human CEO + 20 AI Agents)
The system separates **creative production**, **adversarial auditing**, and **browser execution**:

1. **Human CEO (`human-ceo`):**
   - Sets strategic focus (industries, regions, monetization goals).
   - Approves story selection at **Gate 1**.
   - Handles all sensitive logins, 2FA, and final public publish clicks via ELDO's `task.askHuman()`.
2. **Agent 01 (`01-chief-of-staff`):**
   - Decomposes every episode into 6 phases, assigns tasks to Agents 02–20, and blocks progression if any gate fails.
3. **Agent 18 (`18-red-team-auditor`):**
   - Mandatory adversarial critic ([templates/RED_TEAM_AUDIT_PROTOCOL.md](file:///Users/henryoh/AI_Trading/follower_distribution_pack/AI%20Agent%20Success%20Stories/templates/RED_TEAM_AUDIT_PROTOCOL.md)).
   - Scores every episode out of 100 across 5 dimensions (Evidence, Actionability, Hook, Cohesion, Public Risk).
   - Must issue **Killer-Idea Challenges** and document `[ADOPTED]` upgrades before returning `Status: PASS` (≥ 85/100).
4. **Agent 19 (`19-eldo-browser-ops`):**
   - Runs CONNECT AI Browser (ELDO) scripts in isolated `taskSpace`s so logged-in sessions are shared while AI tabs remain in a gold-framed workspace.

---

## 2. Standard Episode Lifecycle (6 Phases)

| Phase | Agents | Gate | Required Artifacts |
| :--- | :--- | :--- | :--- |
| **Phase 1: Discovery & Intelligence** | 02, 03, 04, 05 | Gate 1 (Truth & Value ≥ 85) | `research_eldo_bundle.json`, `screenshots/research/*` |
| **Phase 2: Analysis & Blueprinting** | 06, 07, 08 | Gate 1 | ROI table, Swarm Mermaid diagram, 3-Step Playbook |
| **Phase 3: Storytelling & Core** | 09, 10, 11, 12 | Gate 2 (Story & Hook ≥ 85) | `story.md`, `seo_metadata.json`, `channels/youtube_*.md` |
| **Phase 4: Multi-Media Adaptation** | 13, 14, 15, 16, 17 | Gate 3 (Public & Channel ≥ 85) | All 10 `channels/*.md` + 9 `ads/*.md` |
| **Phase 5: Audit & ELDO Staging** | 18, 19 | Human CEO Greenlight | `red_team_audit.md`, `eldo_staging_report.json` |
| **Phase 6: Optimization** | 20 | Continuous | Post-publish analytics feedback to Agent 01 & 02 |

---

## 3. ELDO Browser Safety & Operations
- **Never** close browser tabs automatically; scripts end with `await task.done()`.
- **Never** let AI type passwords, 2FA codes, or payment info—always pause with `await task.askHuman(reason)`.
- Use `cab wall` to monitor 2–20+ parallel AI browser spaces simultaneously, or `cab tile` to arrange windows.
- Use `CAB_SHOW=1` for human-watchable pacing, or `CAB_SHOW=0` for fast execution.
