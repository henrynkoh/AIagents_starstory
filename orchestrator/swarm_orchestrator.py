#!/usr/bin/env python3
"""
AI Agent Success Stories — 20-Agent Swarm Orchestrator (Agent 01: Chief of Staff)

Commands:
  python3 orchestrator/swarm_orchestrator.py roster
      Display the Human CEO + 20 AI Agents roster and their phases.

  python3 orchestrator/swarm_orchestrator.py init --id EP-002 --slug "klarna-ai-swarm"
      Scaffold a new episode directory with all standard story, audit, and 10 channel files.

  python3 orchestrator/swarm_orchestrator.py validate --episode episodes/EP-001_intercom-fin-ai-agent
      Verify that an episode satisfies MASTER_STORY_TEMPLATE, MEDIA_CHANNEL_MATRIX, and Red-Team Gate >= 85.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ROSTER_PATH = ROOT / "swarm" / "roster.json"

REQUIRED_CHANNEL_FILES = [
    "youtube_long.md",
    "youtube_shorts.md",
    "google_blog.md",
    "naver_blog.md",
    "tistory_blog.md",
    "naver_band.md",
    "facebook_post.md",
    "threads_post.md",
    "instagram_carousel.md",
    "whatsapp_broadcast.md",
]

REQUIRED_STORY_SECTIONS = [
    "## 0. Episode Metadata Card",
    "## Act 1:",
    "## Act 2:",
    "## Act 3:",
    "## Act 4:",
    "## Act 5:",
    "## Act 6:",
    "## Act 7:",
]


def load_roster() -> dict:
    with ROSTER_PATH.open("r", encoding="utf-8") as f:
        return json.load(f)


def cmd_roster(_args: argparse.Namespace) -> int:
    roster = load_roster()
    print(f"=== {roster['swarm_name']} ===")
    print(f"Human Leader: {roster['human_leader']['role']} ({roster['human_leader']['id']})")
    print(f"Total AI Agents: {roster['total_ai_agents']}")
    print(f"Orchestrator: {roster['orchestrator_id']} | Red-Team Auditor: {roster['auditor_id']}\n")

    current_phase = None
    for agent in roster["agents"]:
        if agent["phase"] != current_phase:
            current_phase = agent["phase"]
            print(f"\n[{current_phase}]")
        print(f"  - {agent['id']:22s} | {agent['name']} (ELDO: {agent['eldo_agent_id']})")
    return 0


def cmd_init(args: argparse.Namespace) -> int:
    ep_dir = ROOT / "episodes" / f"{args.id}_{args.slug}"
    channels_dir = ep_dir / "channels"
    channels_dir.mkdir(parents=True, exist_ok=True)
    (ep_dir / "screenshots" / "research").mkdir(parents=True, exist_ok=True)
    (ep_dir / "screenshots" / "channels").mkdir(parents=True, exist_ok=True)

    story_path = ep_dir / "story.md"
    if not story_path.exists():
        story_path.write_text(
            f"# {args.id}: [Title Placeholder]\n\n"
            "## 0. Episode Metadata Card\n"
            f"- **Episode ID:** `{args.id}`\n\n"
            "## Act 1: The Hook & The Impossible Problem\n\n"
            "## Act 2: Why Normal Automation Failed\n\n"
            "## Act 3: Meet the AI Agent Swarm\n\n"
            "## Act 4: Real Numbers & Business Impact\n\n"
            "## Act 5: What to Do & How to Do It for YOUR Business\n\n"
            "## Act 6: What Could Go Wrong?\n\n"
            "## Act 7: Call to Action & Multi-Channel Bridge\n",
            encoding="utf-8",
        )

    audit_path = ep_dir / "red_team_audit.md"
    if not audit_path.exists():
        audit_path.write_text(
            f"# Red-Team Audit Report — {args.id}\n\n"
            "## Weakest Points Found\n1. [Pending Agent 18 review]\n\n"
            "## Killer-Idea Challenges Issued\n- To Agent 07:\n- To Agent 10:\n\n"
            "## Killer Ideas Proposed & Adopted\n- [ADOPTED] ...\n\n"
            "## Final Gate Decision\n"
            "- **Score:** 0 / 100\n"
            "- **Status:** `REJECT`\n",
            encoding="utf-8",
        )

    seo_path = ep_dir / "seo_metadata.json"
    if not seo_path.exists():
        seo_path.write_text(
            json.dumps(
                {
                    "episode_id": args.id,
                    "title_en": "",
                    "title_kr": "",
                    "keywords_en": [],
                    "keywords_kr": [],
                    "hashtags": ["#AIAgentSuccessStories", "#AIAgents", "#AIAutomation"],
                },
                indent=2,
                ensure_ascii=False,
            ),
            encoding="utf-8",
        )

    for ch_file in REQUIRED_CHANNEL_FILES:
        p = channels_dir / ch_file
        if not p.exists():
            p.write_text(f"# [{args.id}] {ch_file.replace('.md', '').upper()}\n\n[Draft pending]\n", encoding="utf-8")

    print(f"Initialized episode workspace at: {ep_dir}")
    return 0


def cmd_validate(args: argparse.Namespace) -> int:
    ep_dir = Path(args.episode)
    if not ep_dir.is_absolute():
        ep_dir = ROOT / ep_dir

    errors: list[str] = []

    story_path = ep_dir / "story.md"
    if not story_path.exists():
        errors.append("Missing story.md")
    else:
        story_text = story_path.read_text(encoding="utf-8")
        for sec in REQUIRED_STORY_SECTIONS:
            if sec not in story_text:
                errors.append(f"story.md missing required section: {sec}")

    seo_path = ep_dir / "seo_metadata.json"
    if not seo_path.exists():
        errors.append("Missing seo_metadata.json")

    for ch_file in REQUIRED_CHANNEL_FILES:
        p = ep_dir / "channels" / ch_file
        if not p.exists():
            errors.append(f"Missing channel file: channels/{ch_file}")
        elif len(p.read_text(encoding="utf-8").strip()) < 80:
            errors.append(f"Channel file too short / unpopulated: channels/{ch_file}")

    audit_path = ep_dir / "red_team_audit.md"
    if not audit_path.exists():
        errors.append("Missing red_team_audit.md (Agent 18 gate required)")
    else:
        audit_text = audit_path.read_text(encoding="utf-8")
        score_match = re.search(r"\*\*Score:\*\*\s*(\d+)\s*/\s*100", audit_text)
        status_pass = "`PASS`" in audit_text or "Status:** PASS" in audit_text
        if not score_match:
            errors.append("red_team_audit.md missing '**Score:** XX / 100'")
        else:
            score = int(score_match.group(1))
            if score < 85:
                errors.append(f"Red-Team Audit score {score}/100 is below required 85/100")
        if not status_pass:
            errors.append("Red-Team Audit status is not PASS")
        if "[ADOPTED]" not in audit_text:
            errors.append("red_team_audit.md must document at least one [ADOPTED] Killer Idea")

    if errors:
        print(f"VALIDATION FAILED for {ep_dir.name}:")
        for err in errors:
            print(f"  [x] {err}")
        return 1

    print(f"VALIDATION PASSED for {ep_dir.name}!")
    print("Ready for Agent 19 (ELDO Browser Ops) staging:")
    print(
        f'  CAB_AGENT=eldo_browser_ops SWARM_MODE=stage_all EPISODE_DIR="{ep_dir}" '
        'node /Users/henryoh/.connect-ai/connect-ai-browser/0.7.10/bin/cab.mjs nodejs -f '
        f'"{ROOT}/eldo_browser/eldo_swarm_runner.mjs"'
    )
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="20-Agent Swarm Orchestrator (Agent 01)")
    sub = parser.add_subparsers(dest="command", required=True)

    sub.add_parser("roster", help="Show the 1 Human CEO + 20 AI Agents roster")

    p_init = sub.add_parser("init", help="Initialize a new episode directory")
    p_init.add_argument("--id", required=True, help="Episode ID (e.g., EP-002)")
    p_init.add_argument("--slug", required=True, help="URL-friendly slug (e.g., klarna-ai-swarm)")

    p_val = sub.add_parser("validate", help="Validate an episode against all templates and Gate 3")
    p_val.add_argument("--episode", required=True, help="Path to episode directory")

    args = parser.parse_args()
    if args.command == "roster":
        return cmd_roster(args)
    if args.command == "init":
        return cmd_init(args)
    if args.command == "validate":
        return cmd_validate(args)
    return 1


if __name__ == "__main__":
    sys.exit(main())
