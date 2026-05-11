# Live Bodhi — Client Engagement File

**Status:** Discovery / Development
**Created:** 2026-03-19
**Engagement Type:** BodhiOS Deployment (First Client OS Replication)

---

## Founder Context

Live Bodhi is an early-stage company. There is no locked-in business model. The founder is philosophy-first — he has a clear orientation and values, but the specific direction the company takes is still being identified.

A short-term rental financial model exists at `finance/models/live-bodhi-str-financial-model.md`. That document represents one direction that was explored, not a commitment. Do not frame this engagement around STR or any other specific vertical.

BodhiOS's first job is to help the founder establish the company's operating philosophy and surface directions worth pursuing — not to execute against a predetermined strategy.

---

## Stakeholder Map

| Name | Role | Contact |
|------|------|---------|
| Live Bodhi Founder | Primary operator of BodhiOS — the person this system is built for. Runs BodhiOS day-to-day once deployed. | TBD |
| Austin Gebhardt | Builder and Scalewerk principal. Designing and building BodhiOS. Point of contact for scope, decisions, and engagement questions. | austin@scalewerk.io |

Two stakeholders. No intermediary. The founder is working directly with Austin.

---

## Engagement Scope

Deploy a fully functional BodhiOS inside `bodhi-os/` that the founder can operate independently after handover.

**Seven components in scope:**

1. Agent roster — right-sized for a solo founder, not 1:1 with ScalewerkOS
2. CLAUDE.md — session initialization and operating instructions
3. CORE.md — full operating context and mode system
4. Strategic hierarchy — goals, directives, and tasks structure
5. Knowledge files — founder context, company philosophy, key relationships
6. Memory system — persistent facts and session history
7. Mode system — operating modes adapted for a founder context

**Explicitly out of scope:**

- Werkforce 2.0 product features — this deployment uses existing ScalewerkOS infrastructure only, not the Werkforce platform
- Any vertical-specific tooling or automation tied to a business model that hasn't been chosen

---

## Communication Approach

This is a collaborative build. The founder is watching the work happen in real time, sitting next to Austin as the system gets built. Communication is direct and informal — this is Austin's own network, not a formal client engagement with a procurement process.

Updates happen in-session as components are completed. There is no formal status reporting cadence at this stage. If something changes or a decision is needed, it gets surfaced in the room.

The quality bar is identical to a paying client engagement. Informal communication style does not mean relaxed standards.

---

## Engagement Phase

**Current phase:** Discovery / Development

The BodhiOS system does not yet exist. Discovery and Development are running concurrently — the structure is being established while requirements are clarified through the build process.

**Phase transitions:**

| Phase | Entry Condition | Exit Condition |
|-------|----------------|----------------|
| Discovery / Development | Directory structure created, build underway | All seven BodhiOS components built and functional |
| Implementation | BodhiOS complete | Founder operating the system independently, no hand-holding required |
| Partnership | Stable independent operation | Potential repo handover to founder's own repository; scope of ongoing Scalewerk involvement decided |

---

## Key Constraints

**No timeline pressure.** There is no deadline. Build it right.

**No business model assumptions.** Every BodhiOS component should work regardless of what direction the company takes. Do not bake in vertical-specific logic.

**Right-size the agent roster.** A solo founder does not need 66 agents. Design for what he will actually use.

**Quality bar identical to a paying engagement.** The founder watching the build in real time is not a reason to cut corners — it's a reason to do cleaner work than usual.

---

## Directory Structure

```
livebodhi/
├── README.md              — this file
├── notes/                 — call notes and session summaries
├── briefs/                — engagement brief, kickoff materials
├── onboarding/            — founder onboarding guide, quick-reference card
├── handover/              — repo transfer checklist and handover document
├── bodhi-os/              — BodhiOS build artifacts (populated by CTO directives)
├── agents/                — BodhiOS agent definitions
├── claude/                — BodhiOS operating context (hierarchy, memory, knowledge, modes)
├── docs/                  — BodhiOS methodology documentation
└── site/                  — livebodhi.com Astro static site
```

## livebodhi.com (site/)

The public-facing Live Bodhi website lives in `site/`. It is an Astro static site
deployable to Cloudflare Pages.

**Local development:**

```bash
cd site
npm install
npm run dev          # http://localhost:4321
```

**Other scripts:**

| Command | Purpose |
|---------|---------|
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Static build into `site/dist/` |
| `npm run preview` | Serve the built output locally |

**Cloudflare Pages settings:**

- Root directory: `site`
- Build command: `npm run build`
- Build output: `dist`

Content lives in `site/src/content/posts/` as Markdown. Add a new file with the
frontmatter shown in the existing posts to publish a new Wisdom Restated essay.

The `agents/`, `claude/`, and `docs/` directories are owned by the Platform & Infra build track (T-412 and downstream CTO tasks). The `notes/`, `briefs/`, `onboarding/`, and `handover/` directories are owned by the engagement management track.

---

*Last updated: 2026-03-19*
