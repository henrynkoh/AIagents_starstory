"use client";

import React, { useState } from "react";
import { EP001_CHANNELS, EPISODE_STORAGE, SWARM_AGENTS, SwarmAgent } from "@/data/swarmData";

const PHASES: Array<SwarmAgent["phase"] | "All"> = [
  "All",
  "Orchestration",
  "Discovery",
  "Blueprint",
  "Production",
  "Multi-Media",
  "Audit & Browser",
  "Optimization",
];

export default function SwarmLanding() {
  const [selectedPhase, setSelectedPhase] = useState<SwarmAgent["phase"] | "All">("All");
  const [selectedEpisode, setSelectedEpisode] = useState<string>("EP-002");
  const [selectedChannel, setSelectedChannel] = useState<string>(EP001_CHANNELS[0].key);
  const [copiedDigest, setCopiedDigest] = useState(false);

  const filteredAgents =
    selectedPhase === "All"
      ? SWARM_AGENTS
      : SWARM_AGENTS.filter((agent) => agent.phase === selectedPhase);

  const activeEpisode =
    EPISODE_STORAGE.find((ep) => ep.id === selectedEpisode) ?? EPISODE_STORAGE[0];
  const activeChannel =
    activeEpisode.channels.find((c) => c.key === selectedChannel) ?? activeEpisode.channels[0];

  const handleCopyDigestCmd = () => {
    navigator.clipboard?.writeText("https://gitingest.com/henrynkoh/AIagents_starstory");
    setCopiedDigest(true);
    setTimeout(() => setCopiedDigest(false), 2000);
  };

  return (
    <main style={{ paddingBottom: "84px" }}>
      {/* Hero Section */}
      <section className="container" style={{ paddingTop: "64px", paddingBottom: "48px" }}>
        <div
          className="pill"
          style={{
            background: "rgba(245, 185, 66, 0.12)",
            border: "1px solid rgba(245, 185, 66, 0.35)",
            color: "var(--gold-soft)",
            marginBottom: "20px",
          }}
        >
          20 AI Agents + 1 Human CEO · Powered by ELDO Browser
        </div>

        <h1
          style={{
            fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)",
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            maxWidth: "880px",
            marginBottom: "18px",
          }}
        >
          AI Agent Success Stories{" "}
          <span style={{ color: "var(--gold)" }}>Global Media Swarm</span>
        </h1>

        <p
          style={{
            fontSize: "1.125rem",
            color: "var(--muted)",
            maxWidth: "740px",
            marginBottom: "28px",
          }}
        >
          An autonomous 20-agent production pipeline that discovers, fact-checks, blueprints,
          red-team audits, and stages real-world AI Agent business success stories across{" "}
          <strong style={{ color: "var(--text)" }}>YouTube + 9 identical media channels</strong>{" "}
          using <strong style={{ color: "var(--gold-soft)" }}>CONNECT AI Browser (ELDO)</strong>.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "12px",
            marginBottom: "40px",
          }}
        >
          <a
            href="https://github.com/henrynkoh/AIagents_starstory"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            View GitHub Repository
          </a>
          <a
            href="https://gitdiagram.com/henrynkoh/AIagents_starstory"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            Open Live GitDiagram
          </a>
          <a
            href="https://gitingest.com/henrynkoh/AIagents_starstory"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            Open Live Gitingest
          </a>

          {/* Episode Storage Box in a row next to Open Live Gitingest */}
          <div
            className="glass-card"
            aria-label="Episode Storage Box"
            style={{
              display: "inline-flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "8px",
              padding: "6px 12px",
              borderRadius: "12px",
              borderColor: "rgba(245, 185, 66, 0.45)",
              background: "rgba(23, 28, 43, 0.9)",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginRight: "2px",
              }}
            >
              Episodes:
            </span>
            {EPISODE_STORAGE.map((ep) => {
              const isSelected = selectedEpisode === ep.id;
              return (
                <button
                  key={ep.id}
                  type="button"
                  title={`${ep.id}: ${ep.title} (${ep.status})`}
                  onClick={() => {
                    setSelectedEpisode(ep.id);
                    document.getElementById("episode-studio")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    padding: "5px 10px",
                    borderRadius: "8px",
                    fontSize: "12px",
                    fontWeight: 700,
                    cursor: "pointer",
                    border: isSelected
                      ? "1px solid var(--gold)"
                      : "1px solid var(--border)",
                    background: isSelected
                      ? "rgba(245, 185, 66, 0.18)"
                      : "rgba(17, 21, 32, 0.9)",
                    color:
                      ep.status === "stored"
                        ? "var(--emerald)"
                        : ep.status === "ready"
                        ? "var(--gold-soft)"
                        : "var(--muted)",
                  }}
                >
                  {ep.id} {ep.status === "stored" ? "✓" : ep.status === "ready" ? "●" : ""}
                </button>
              );
            })}
          </div>
        </div>

        {/* KPI Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "16px",
          }}
        >
          {[
            { label: "Swarm Size", value: "20 AI + 1 CEO", sub: "Chief of Staff + 19 Specialists" },
            { label: "Red-Team Gate", value: "91 / 100 PASS", sub: "Agent 18 Killer-Idea Loop" },
            { label: "Identical Channels", value: "10 Formats", sub: "YT · Blogs · Band · Social · WA" },
            { label: "Ad Creatives", value: "9 Platforms", sub: "FB · IG · Threads · WP · Email" },
          ].map((stat) => (
            <div key={stat.label} className="glass-card" style={{ padding: "20px" }}>
              <div style={{ fontSize: "12px", color: "var(--muted)", textTransform: "uppercase" }}>
                {stat.label}
              </div>
              <div style={{ fontSize: "24px", fontWeight: 800, color: "var(--gold-soft)", margin: "4px 0" }}>
                {stat.value}
              </div>
              <div style={{ fontSize: "13px", color: "var(--muted)" }}>{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* GitDiagram & Gitingest Visual Showcase */}
      <section className="container" style={{ marginBottom: "56px" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "8px" }}>
          GitDiagram &amp; Gitingest Visual Blueprint
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
          Live architectural topology and single-paste LLM prompt digest for{" "}
          <code>henrynkoh/AIagents_starstory</code>.
        </p>

        <div style={{ display: "grid", gap: "24px" }}>
          <div className="glass-card" style={{ padding: "20px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "14px",
              }}
            >
              <strong style={{ color: "var(--gold-soft)" }}>
                1. GitDiagram — 20-Agent Swarm &amp; ELDO Architecture
              </strong>
              <a
                href="https://gitdiagram.com/henrynkoh/AIagents_starstory"
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: "13px", color: "var(--blue)" }}
              >
                gitdiagram.com/henrynkoh/AIagents_starstory →
              </a>
            </div>
            <img
              src="./assets/gitdiagram-visual.svg"
              alt="GitDiagram Architecture Visual"
              style={{ width: "100%", height: "auto", borderRadius: "10px", display: "block" }}
            />
          </div>

          <div className="glass-card" style={{ padding: "20px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "14px",
              }}
            >
              <strong style={{ color: "var(--emerald)" }}>
                2. Gitingest — 35-File LLM Prompt Digest (90.6 KB)
              </strong>
              <button type="button" onClick={handleCopyDigestCmd} className="tab-btn active">
                {copiedDigest ? "Copied Gitingest URL!" : "Copy Gitingest URL"}
              </button>
            </div>
            <img
              src="./assets/gitingest-visual.svg"
              alt="Gitingest Prompt Digest Visual"
              style={{ width: "100%", height: "auto", borderRadius: "10px", display: "block" }}
            />
          </div>
        </div>
      </section>

      {/* Interactive 20-Agent Swarm Explorer */}
      <section className="container" style={{ marginBottom: "56px" }}>
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "8px" }}>
          Interactive 20-Agent Swarm Roster
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: "18px" }}>
          Filter by execution phase. Highlighted cards mark the Chief of Staff, Red-Team Auditor,
          and ELDO Browser Lead.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}>
          {PHASES.map((phase) => (
            <button
              key={phase}
              type="button"
              onClick={() => setSelectedPhase(phase)}
              className={`tab-btn ${selectedPhase === phase ? "active" : ""}`}
            >
              {phase}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "14px",
          }}
        >
          {filteredAgents.map((agent) => (
            <div
              key={agent.id}
              className="glass-card"
              style={{
                padding: "18px",
                borderColor: agent.highlight ? "rgba(245, 185, 66, 0.55)" : "var(--border)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "8px",
                }}
              >
                <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--gold)" }}>
                  AGENT {agent.id}
                </span>
                <span style={{ fontSize: "11px", color: "var(--muted)" }}>{agent.phase}</span>
              </div>
              <div style={{ fontSize: "15px", fontWeight: 700, marginBottom: "6px" }}>
                {agent.name}
              </div>
              <p style={{ fontSize: "13px", color: "var(--muted)", marginBottom: "10px" }}>
                {agent.role}
              </p>
              <code style={{ fontSize: "11px", color: "var(--emerald)" }}>
                CAB_AGENT={agent.eldoId}
              </code>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Multi-Channel Studio (Stored EP-001 & New EP-002) */}
      <section id="episode-studio" className="container">
        <h2 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "8px" }}>
          {activeEpisode.id} Studio: {activeEpisode.title}
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: "18px" }}>
          {activeEpisode.subtitle} · Red-Team Gate: <strong style={{ color: "var(--emerald)" }}>{activeEpisode.auditScore}</strong>
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
          {activeEpisode.channels.map((ch) => (
            <button
              key={ch.key}
              type="button"
              onClick={() => setSelectedChannel(ch.key)}
              className={`tab-btn ${selectedChannel === ch.key ? "active" : ""}`}
            >
              {ch.label}
            </button>
          ))}
        </div>

        <div className="glass-card" style={{ padding: "24px" }}>
          <div style={{ fontSize: "12px", color: "var(--gold)", fontWeight: 700, marginBottom: "6px" }}>
            {activeChannel.format}
          </div>
          <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "10px" }}>
            {activeChannel.headline}
          </h3>
          <p style={{ color: "var(--muted)", fontSize: "15px" }}>{activeChannel.snippet}</p>
        </div>
      </section>
    </main>
  );
}
