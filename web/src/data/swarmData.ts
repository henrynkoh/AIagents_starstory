export interface SwarmAgent {
  id: string;
  name: string;
  phase: "Orchestration" | "Discovery" | "Blueprint" | "Production" | "Multi-Media" | "Audit & Browser" | "Optimization";
  role: string;
  eldoId: string;
  highlight?: boolean;
}

export interface ChannelPreview {
  key: string;
  label: string;
  format: string;
  headline: string;
  snippet: string;
}

export const SWARM_AGENTS: SwarmAgent[] = [
  { id: "01", name: "Chief of Staff & Orchestrator", phase: "Orchestration", role: "Plans sprints, allocates tasks to 19 AI agents, enforces Gates 1–3, reports to Human CEO.", eldoId: "chief_of_staff", highlight: true },
  { id: "02", name: "Trend & Viral Signal Scout", phase: "Discovery", role: "Scans Product Hunt, YC, GitHub, X, Reddit, and KR media for AI Agent Swarm cases.", eldoId: "trend_scout" },
  { id: "03", name: "Deep-Dive Case Collector", phase: "Discovery", role: "Uses ELDO browser taskSpaces to gather primary revenue disclosures and screenshots.", eldoId: "case_collector" },
  { id: "04", name: "Fact & Anti-Hype Verifier", phase: "Discovery", role: "Audits claims to separate genuine agent swarms from single-prompt wrappers.", eldoId: "fact_verifier" },
  { id: "05", name: "Editorial Case Selector", phase: "Discovery", role: "Scores candidates on Swarm Authenticity, ROI, and Actionability (>= 80/100).", eldoId: "case_selector" },
  { id: "06", name: "Business Model & ROI Analyst", phase: "Blueprint", role: "Breaks down unit economics, before/after KPIs, and payback logic.", eldoId: "business_analyst" },
  { id: "07", name: "AI Agent Swarm Architect", phase: "Blueprint", role: "Reverse-engineers agent roles, tools, APIs, guardrails, and human handoffs.", eldoId: "tech_architect" },
  { id: "08", name: "Actionable Playbook Translator", phase: "Blueprint", role: "Translates complex stacks into a 3-step 'What & How' weekend playbook.", eldoId: "audience_translator" },
  { id: "09", name: "Master Story Architect", phase: "Production", role: "Structures every case into the standardized 7-Act Narrative Arc.", eldoId: "story_architect" },
  { id: "10", name: "YouTube Scriptwriter", phase: "Production", role: "Writes 8–15 min spoken scripts + 45-sec vertical YouTube Shorts hooks.", eldoId: "youtube_scriptwriter" },
  { id: "11", name: "Thumbnail & Visual Director", phase: "Production", role: "Designs 3 high-CTR thumbnail angles, diagrams, and carousel slide specs.", eldoId: "visual_director" },
  { id: "12", name: "Global SEO Strategist", phase: "Production", role: "Crafts EN + KR titles, chapters, tags, and search metadata.", eldoId: "seo_metadata" },
  { id: "13", name: "Multi-Blog Publisher", phase: "Multi-Media", role: "Publishes native articles for Google Blogger, Naver Blog, and Tistory.", eldoId: "longform_blogger" },
  { id: "14", name: "Community Strategist", phase: "Multi-Media", role: "Crafts discussion prompts & polls for Naver Band and Facebook.", eldoId: "community_publisher" },
  { id: "15", name: "Short-Form Social Creator", phase: "Multi-Media", role: "Creates connected Threads chains and 9-slide Instagram carousels.", eldoId: "shortform_social" },
  { id: "16", name: "WhatsApp Brief Writer", phase: "Multi-Media", role: "Distills each episode into a <=120-word mobile-first broadcast brief.", eldoId: "direct_messenger" },
  { id: "17", name: "Bilingual Localization Editor", phase: "Multi-Media", role: "Ensures natural English & Korean voice across all 10+ outputs.", eldoId: "localization_editor" },
  { id: "18", name: "Red-Team Critic & Catalyst", phase: "Audit & Browser", role: "Exposes public weaknesses, forces Killer-Idea upgrades, enforces >= 85/100 Gate.", eldoId: "red_team_auditor", highlight: true },
  { id: "19", name: "ELDO Browser Operations Lead", phase: "Audit & Browser", role: "Runs CONNECT AI Browser (ELDO) parallel taskSpaces with askHuman() handoffs.", eldoId: "eldo_browser_ops", highlight: true },
  { id: "20", name: "Analytics & Feedback Optimizer", phase: "Optimization", role: "Tracks CTR, retention, and saves; feeds winning patterns back to Agent 01.", eldoId: "analytics_optimizer" },
];

export interface EpisodeSlot {
  id: string;
  title: string;
  subtitle: string;
  auditScore: string;
  status: "stored" | "ready" | "queued";
  channels: ChannelPreview[];
}

export const EP001_CHANNELS: ChannelPreview[] = [
  {
    key: "youtube",
    label: "YouTube Long + Shorts",
    format: "8–11 Min Script + 2 Shorts",
    headline: "How Intercom Built a ~$100M ARR AI Agent Business ($0.99 Per Solved Problem)",
    snippet: "Cold Hook (0:00–0:15): What if instead of charging $20/mo for software, you only got paid $0.99—and only when your AI Agent actually solved a customer's problem?",
  },
  {
    key: "blogs",
    label: "Google / Naver / Tistory",
    format: "EN + KR Deep-Dive Blogs",
    headline: "단돈 $0.99 성과 과금으로 연 매출 1억 달러에 육박한 AI 에이전트 비결 (Intercom Fin)",
    snippet: "분류 → 정책 검색 → API 실행 → 검증/에스컬레이션 4단계 파이프라인과 해결률 65~70%+, 연간 $7.5M~$9M 내부 비용 절감 분석 및 3단계 적용법.",
  },
  {
    key: "community",
    label: "Naver Band & Facebook",
    format: "Community Discussion + Poll",
    headline: "Which 1 bottleneck would you automate at $0.99 per solved outcome?",
    snippet: "Contrarian hook + 3 verified KPI bullets + direct blueprint link + open question for founders and operators.",
  },
  {
    key: "social",
    label: "Threads & Instagram",
    format: "5-Post Thread + 9-Slide Carousel",
    headline: "Stop selling AI access. Deliver solved outcomes.",
    snippet: "Slide 1: $0.99/Outcome -> ~$100M ARR | Slide 4: Triage -> Policy -> API -> Guardrail | Slide 6: Why 100% deflection fails.",
  },
  {
    key: "ads",
    label: "9 Platform Ads + WhatsApp",
    format: "FB · IG · Threads · Blogs · WP · Newsletter · Email",
    headline: "Copy Intercom's 4-Stage AI Agent Workflow This Weekend",
    snippet: "Full promotional suite ready for Facebook, Instagram, Threads, Blogger, Naver Blog, Tistory, WordPress, Newsletter, Email, and WhatsApp.",
  },
];

export const EP002_CHANNELS: ChannelPreview[] = [
  {
    key: "youtube",
    label: "YouTube Long + Shorts",
    format: "8–11 Min Script + 2 Shorts",
    headline: "How Klarna Saved $59M With AI Agents (And Why They Brought Humans Back)",
    snippet: "Cold Hook (0:00–0:15): In 30 days, Klarna's AI handled 2.3M chats (700 FTEs), cut wait times from 11 min to <2 min, and scaled toward $59M savings—then they brought humans back.",
  },
  {
    key: "blogs",
    label: "Google / Naver / Tistory",
    format: "EN + KR Deep-Dive Blogs",
    headline: "AI 에이전트로 고객응대 80% 자동화·연 5,900만 달러 절감한 클라나(Klarna)",
    snippet: "다국어 의도 분류 → 정책/분쟁 조회 → 결제 API 실행 → 품질/감정 게이트 4단계와 건당 비용 40% 절감($0.32→$0.19) 및 80/20 하이브리드 전략.",
  },
  {
    key: "community",
    label: "Naver Band & Facebook",
    format: "Community Discussion + Poll",
    headline: "Would you trust AI with 80% of your customer chats if it cut cost by 40%?",
    snippet: "2.3M Month-1 chats + $0.19/tx unit economics + discussion prompt on balancing 80% AI speed with 20% human escalation.",
  },
  {
    key: "social",
    label: "Threads & Instagram",
    format: "5-Post Thread + 9-Slide Carousel",
    headline: "Don't automate 100% of support. Automate 80%.",
    snippet: "Slide 1: $59M Saved -> Why Humans Came Back | Slide 4: $0.32 -> $0.19 (-40%) | Slide 6: The 80/20 Human Escape Hatch Rule.",
  },
  {
    key: "ads",
    label: "9 Platform Ads + WhatsApp",
    format: "FB · IG · Threads · Blogs · WP · Newsletter · Email",
    headline: "Copy Klarna's 80/20 AI + Human Escalation Rule",
    snippet: "Complete promotional ad suite for Facebook, Instagram, Threads, Blogger, Naver Blog, Tistory, WordPress, Newsletter, Email, and WhatsApp.",
  },
];

export const EPISODE_STORAGE: EpisodeSlot[] = [
  {
    id: "EP-001",
    title: "Intercom Fin (~$100M ARR at $0.99/Outcome)",
    subtitle: "Stored in Archive · 10 Channels + 9 Ads Verified",
    auditScore: "91 / 100 PASS",
    status: "stored",
    channels: EP001_CHANNELS,
  },
  {
    id: "EP-002",
    title: "Klarna AI Swarm ($59M Saved · 80/20 Human Rule)",
    subtitle: "Active Release · 10 Channels + 9 Ads Verified",
    auditScore: "93 / 100 PASS",
    status: "ready",
    channels: EP002_CHANNELS,
  },
  {
    id: "EP-003",
    title: "Upcoming AI Swarm Case (Queue)",
    subtitle: "Scaffold ready via swarm_orchestrator.py init --id EP-003",
    auditScore: "Pending",
    status: "queued",
    channels: EP002_CHANNELS,
  },
];
