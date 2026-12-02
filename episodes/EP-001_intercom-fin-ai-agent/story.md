# EP-001: How Intercom's Multi-Agent "Fin" Scaled Near $100M ARR at $0.99 Per Resolved Problem

## 0. Episode Metadata Card
- **Episode ID:** `EP-001`
- **Title (EN):** How Intercom Built a $100M ARR AI Agent Business (And How You Can Copy the Model)
- **Title (KR):** 단돈 $0.99 성과 과금으로 연 매출 1억 달러에 육박한 AI 에이전트 비즈니스 모델 해부 (Intercom Fin 사례)
- **Company / Founder / Project:** Intercom (Fin AI Agent)
- **Country / Region:** Global (HQ: San Francisco / Dublin)
- **Industry / Sector:** B2B SaaS / Customer Operations & Support
- **Swarm Size & Stack:** Multi-step Agentic Workflow (Retrieval + Reasoning + Policy Check + Tool Execution + Human Escalation)
- **Selection Score (Agent 05):** `92 / 100`
- **Red-Team Audit Score (Agent 18):** `91 / 100` (Passed after Killer-Idea Upgrade Loop)
- **Primary Sources (Verified by Agent 04):**
  1. [Enterprise DNA — Intercom Fin Revenue & Resolution Analysis](https://www.enterprisedna.co/) — Fin scaled near $100M ARR, ~$0.99/resolved conversation outcome-based pricing, 65–70%+ resolution rates.
  2. [Stripe — AI Agent Monetization & Intercom Case](https://stripe.com/) — Multi-step workflows, automated troubleshooting, contextual resolution.
  3. [CreateWith — Intercom Internal Savings Disclosure](https://www.createwith.com/) — $7.5M–$9M annual internal support savings.

---

## Act 1: The Hook & The Impossible Problem (0:00 – 0:45)
- **The Hook:** Most AI startups charge $20/month for a wrapper and struggle to keep customers. Intercom flipped SaaS upside down: they launched **Fin**, an AI Agent that charges **$0.99 only when it actually solves a customer's problem**—and it scaled near **$100M in Annual Recurring Revenue (ARR)**, accounting for roughly half of Intercom's total revenue.
- **The Old Bottleneck:** Traditional SaaS support chatbots were rigid decision trees. Customers hated them, clicked "talk to human" immediately, and support teams drowned in repetitive tickets.

## Act 2: Why Normal Automation / Single-Prompt AI Failed (0:45 – 2:00)
- A single ChatGPT prompt plugged into a help center hallucinates refund policies, leaks wrong pricing, and cannot *execute* actions (checking order status, triggering a reset, or escalating edge cases).
- Real customer operations require **multi-step judgment**: reading messy user intent, retrieving verified policy docs, running backend API checks, verifying tone/policy compliance, and knowing when to hand off to a human.

## Act 3: Meet the AI Agent Swarm (2:00 – 4:30)
```mermaid
flowchart LR
    U["Customer Inquiry"] --> A1["1. Triage & Intent Agent"]
    A1 --> A2["2. Knowledge & Policy Retrieval Agent"]
    A2 --> A3["3. Action & API Tool Agent"]
    A3 --> A4["4. Guardrail & Verification Agent"]
    A4 -->|Resolved| R["Verified Answer ($0.99 Outcome)"]
    A4 -->|Low Confidence / Edge Case| H["Seamless Human Escalation"]
```

| Agent Role | Responsibility | Tools / Context | Handoff Trigger |
| :--- | :--- | :--- | :--- |
| **Triage & Intent Agent** | Classifies urgency, language, and account tier | Conversation history, CRM | Clear intent extracted |
| **Knowledge & Policy Agent** | Retrieves exact help-center & policy passages | Vector DB + live docs | Relevant citations found |
| **Action & Tool Agent** | Checks order/billing status or executes workflow | REST APIs / Webhooks | Action result returned |
| **Guardrail & Escalation Agent** | Checks hallucination & policy compliance | Confidence threshold | Pass -> Send; Fail -> Human |

## Act 4: Real Numbers & Business Impact (4:30 – 6:30)
| Metric | Before / Launch | After AI Agent Workflow | Source / Note |
| :--- | :--- | :--- | :--- |
| **Resolution Rate** | ~25% at initial launch | **65–70%+** (up to 80%+ in tuned setups) | Verified public disclosures |
| **Pricing Model** | Seat-based SaaS | **$0.99 per resolved conversation** | Outcome-aligned pricing |
| **ARR Scale** | New product line | **Near $100M ARR** (~50% of total revenue) | Enterprise DNA / Industry reports |
| **Internal Savings** | Manual support overhead | **$7.5M – $9M / year** | Intercom internal operations |

## Act 5: What to Do & How to Do It for YOUR Business (6:30 – 9:30)
1. **Step 1 — Price or Measure by Outcome, Not "AI Usage":** Whether you build for clients or run an internal team, measure *completed outcomes* (resolved tickets, qualified leads, invoices processed), not tokens generated.
2. **Step 2 — Split Into 3 Minimum Agents (Router + Worker + Auditor):** Never let one prompt both *answer* and *approve*. Always put a lightweight Guardrail/Auditor agent before the customer sees anything.
3. **Step 3 — Design the Human Escape Hatch First:** As Klarna and Intercom both proved, forcing 100% deflection destroys trust. Build a 1-click human escalation for the top 20–30% complex cases.

## Act 6: What Could Go Wrong? (The Honest Risks) (9:30 – 10:30)
1. **Token Cost Spikes:** Long multi-turn agent loops can eat into a $0.99 outcome margin if routing isn't optimized.
2. **Stale Knowledge Bases:** An AI agent is only as accurate as your internal docs—outdated SOPs cause instant wrong answers.
3. **Over-Deflection Backlash:** Blocking users from reaching humans hurts retention on high-value accounts.

## Act 7: Call to Action & Multi-Channel Bridge (10:30 – 11:00)
- Download the full 3-Agent Starter Checklist on our **Google / Naver / Tistory Blog**.
- Join the discussion on **Naver Band & Facebook**, grab the carousel on **Instagram & Threads**, or subscribe to **WhatsApp** for weekly 1-minute AI Agent business briefs.
