# Identical Multi-Media Channel Execution Matrix

> **Rule:** Every single story (`EP-XXX`) MUST be packaged and staged across **all 9+ channels below** using the exact same verified facts, identical episode ID, and platform-native formatting.

| # | Channel | Owner Agent | Output File | Format & Length | Core Structure | ELDO Browser Target |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **YouTube (Long-Form)** | Agent 10 (`youtube-scriptwriter`) + Agent 11 + Agent 12 | `channels/youtube_long.md` | 8–15 min spoken script (~1,500–2,200 words) | 7-Act Narrative + Chapters + B-Roll cues + 3 Thumbnail concepts | `studio.youtube.com` |
| 2 | **YouTube Shorts** | Agent 10 (`youtube-scriptwriter`) | `channels/youtube_shorts.md` | 2–3 scripts × 45–60 sec (~130–160 words each) | 3-sec visual hook → 1 surprising stat → 3-agent diagram → CTA to full video | `studio.youtube.com` |
| 3 | **Google Blog (Blogger)** | Agent 13 (`longform-blogger`) | `channels/google_blog.md` | 1,200–1,800 words (EN, SEO-structured) | Executive Summary + Mermaid/Image Diagram + KPI Table + 3-Step Playbook + Sources | `blogger.com` |
| 4 | **Naver Blog** | Agent 13 (`longform-blogger`) + Agent 17 | `channels/naver_blog.md` | 1,500–2,200자 (KR, scannable blocks, mobile-first) | 공감 훅 → 핵심 요약 박스 → 에이전트 구조도 → 비포/애프터 표 → 내 사업 적용 3단계 → 해시태그 | `blog.naver.com` |
| 5 | **Tistory Blog** | Agent 13 (`longform-blogger`) + Agent 17 | `channels/tistory_blog.md` | 1,500–2,500자 (KR, tech/business depth, clean H2/H3) | 심층 케이스 분석 + 스택/비용 비교표 + 실전 프롬프트/워크플로우 + 참고 링크 | `tistory.com` |
| 6 | **Naver Band** | Agent 14 (`community-publisher`) | `channels/naver_band.md` | 250–400자 (KR, community discussion + poll) | 핵심 인사이트 3줄 + 유튜브/블로그 링크 + 멤버 질문("여러분 업종에서는 어디에 쓰고 싶으신가요?") | `band.us` |
| 7 | **Facebook** | Agent 14 (`community-publisher`) | `channels/facebook_post.md` | 180–300 words (EN/KR, story hook + link card) | Contrarian opening line → 3 bullet results → Blueprint link → Comment prompt | `facebook.com` |
| 8 | **Threads** | Agent 15 (`shortform-social`) | `channels/threads_post.md` | 4–6 connected posts (≤ 500 chars each) | Post 1: Bold hook → Post 2: The problem → Post 3: The Swarm → Post 4: Real numbers → Post 5: How to copy → Post 6: Link | `threads.net` |
| 9 | **Instagram** | Agent 15 (`shortform-social`) + Agent 11 | `channels/instagram_carousel.md` | 7–10 Carousel slides + Caption + Hashtags | Slide 1: Hook → Slides 2–3: Problem → Slides 4–6: Swarm Diagram → Slide 7–8: KPIs & How-To → Slide 9: CTA | `instagram.com` |
| 10 | **WhatsApp** | Agent 16 (`direct-messenger`) | `channels/whatsapp_broadcast.md` | ≤ 120 words (mobile-first executive brief) | Emoji header + 1-sentence story + 3 bullet takeaways + 1 direct YouTube/Blog link | `web.whatsapp.com` |

---

## Channel Synchronization Rules
1. **Single Source of Truth:** All 10 outputs are derived from `story.md` and `seo_metadata.json`. No agent may invent a stat that is not in `story.md`.
2. **Identical Episode Tagging:** Every post/video includes `[EP-XXX]` or `#AIAgentSuccessStories` so cross-channel attribution works cleanly.
3. **Human-in-the-Loop Publishing:** ELDO (`19-eldo-browser-ops`) creates **drafts** and takes screenshots for verification, then pauses with `task.askHuman()` before clicking final **Publish / Send** on any public channel.
