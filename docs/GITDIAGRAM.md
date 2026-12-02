# GitDiagram — `henrynkoh/AIagents_starstory`

- **Live GitDiagram:** https://gitdiagram.com/henrynkoh/AIagents_starstory
- **Live Gitingest:** https://gitingest.com/henrynkoh/AIagents_starstory

```mermaid
flowchart TD
    CEO["Human CEO (human-ceo)"]
    COS["Agent 01: Chief of Staff (orchestrator/swarm_orchestrator.py)"]
    ROSTER["Swarm Roster (swarm/roster.json - 20 AI Agents + 1 CEO)"]

    subgraph TEMPLATES["Standardization Layer (templates/)"]
        T1["MASTER_STORY_TEMPLATE.md (7-Act Arc)"]
        T2["MEDIA_CHANNEL_MATRIX.md (10 Formats / 9 Platforms)"]
        T3["RED_TEAM_AUDIT_PROTOCOL.md (Gate >= 85/100)"]
    end

    subgraph ELDO["CONNECT AI Browser Layer (eldo_browser/)"]
        E1["eldo_swarm_runner.mjs (Research & Stage All)"]
        E2["channel_publishers.mjs (Per-Channel Stager)"]
        CAB["ELDO Daemon (cab.mjs / taskSpace / askHuman)"]
    end

    subgraph EP1["Episode Bundle (episodes/EP-001_intercom-fin-ai-agent/)"]
        S1["story.md + seo_metadata.json"]
        R1["research_eldo_bundle.json + screenshots/"]
        A18["Agent 18: red_team_audit.md (91/100 PASS)"]
        CH["channels/ (10 Platform Outputs)"]
        ADS["ads/ (9 Platform Ad Creatives)"]
    end

    subgraph DOCS["Documentation (docs/ & README.md)"]
        D1["README.md"]
        D2["QUICKSTART.md / MANUAL.md / TUTORIAL.md"]
    end

    CEO -->|Vision & Gate Approvals| COS
    ROSTER --> COS
    COS -->|Enforces| TEMPLATES
    COS -->|Scaffolds & Validates| EP1

    E1 --> CAB
    E2 --> CAB
    CAB -->|Research Evidence| R1
    R1 --> S1
    S1 --> CH
    S1 --> ADS

    CH -->|Audited by Agent 18| A18
    ADS -->|Audited by Agent 18| A18
    A18 -->|PASS >= 85| E1
    E1 -->|task.askHuman| CEO
    DOCS -.->|Guides| CEO
```
