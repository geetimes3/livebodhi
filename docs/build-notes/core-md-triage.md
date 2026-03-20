# BodhiOS CORE.md — ScalewerkOS Triage Catalog

**Source:** `/Users/gebhardt/Claude/Business/Scalewerk/claude/CORE.md` (v5.1, ~832 lines) (reference to original Scalewerk source — this is a build note, not an active reference)
**Purpose:** Section-by-section triage for BodhiOS CORE.md adaptation. Downstream writers (T-437 through T-440) use this as their map — not the source file.
**Date:** 2026-03-19
**Author:** Documentation Engineer (T-436)

---

## How to Read This Catalog

| Decision | Meaning |
|----------|---------|
| **Copy** | Universal pattern. Drop in verbatim — no Scalewerk-specific references. |
| **Adapt** | Useful pattern, wrong context. Must be rewritten for an early-stage founder with no committed business model. Adaptation notes follow each row. |
| **Omit** | Scalewerk-specific. No equivalent for Live Bodhi's stage. Remove entirely. |

Section references include line numbers from the source file.

---

## Triage Table

### Section 1: PRIME DIRECTIVES (Lines 15–484)

| Section | Lines | Decision | Rationale |
|---------|-------|----------|-----------|
| **1.0 Delegation-First Architecture** | 19–87 | **Adapt** | Core architecture is universal — main session routes, agents do work. But all Scalewerk-specific examples (proposals, pipeline, client delivery) must be replaced with founder-relevant examples (brainstorming sessions, strategic memos, market research). The 66-agent roster reference and department table must be replaced with BodhiOS's right-sized roster. |
| 1.0 — The Decision Tree | 26–39 | **Copy** | Pure routing logic. No Scalewerk references. Copy verbatim. |
| 1.0 — Hard Rules | 41–53 | **Copy** | Universal delegation rules. Three-sentence ceiling, mandatory Delegate field, no "quick handle" exceptions. No context-specific content. |
| 1.0 — Task Lists Are Mandatory | 54–68 | **Copy** | Universal task tracking pattern. Verbatim copy. |
| 1.0 — What the Main Session Does / Never Does | 79–89 | **Adapt** | The lists themselves (route, create tasks, synthesize) are universal. The "never does" list references specific Scalewerk agent names (Content Specialist, Copywriter, Financial Analyst). Replace with BodhiOS equivalent agent names. |
| 1.0 — Team Roster Table | 92–105 | **Omit** | Scalewerk's 66-agent, 9-department table. BodhiOS needs its own right-sized roster. This section is replaced entirely by the BodhiOS agent roster document (T-441). |
| 1.0 — Team Dispatch (Mandatory for ALL Work) | 106–174 | **Adapt** | The mechanics (TeamCreate, TaskCreate, TaskUpdate, Agent Init Protocol) are universal. The two dispatch prompt templates (team vs. standalone) are copy-worthy verbatim. The worked example table at the end references Scalewerk-specific triggers ("write LinkedIn post", "build feature") — replace with founder-appropriate examples (brainstorm, market research, journal entry). |
| 1.0 — Agent Init Protocol Templates | 112–143 | **Copy** | The two init template blocks (team dispatch, standalone dispatch) are pure protocol. No context-specific content. |
| 1.0 — Manager-Authored Dispatch | 175–215 | **Adapt** | Two-phase team pattern is universal. The edge cases table references "Legal department / General Counsel" — BodhiOS may not have a Legal manager tier at launch. Adapt the edge cases to BodhiOS's actual roster shape. |
| 1.0 — Standalone Dispatch | 217–234 | **Copy** | Definition and flow are universal. The "exhaustive list" of two cases (CoS briefing, EA Save Context) applies equally to BodhiOS. |
| 1.0 — Dispatch Decision Tree | 236–259 | **Adapt** | The tree structure is universal. The worked examples table references Scalewerk triggers. Replace examples with BodhiOS-relevant triggers: "Help me think through a business idea", "Brainstorm verticals", "Research this market", "Save context". |
| 1.0 — Reviewed Dispatch Flow | 260–311 | **Adapt** | The review pattern (IC → Reviewer → team-lead) is universal and valuable. The "when to apply" table references Scalewerk deliverables (proposals, case studies, production code, LinkedIn posts). Replace with BodhiOS equivalents (strategic memos, market research, philosophy documents). The review hierarchy table references 7 C-suite executives — adapt to BodhiOS's actual executive tier. |
| 1.0 — Dispatch Protocol (MANDATORY) | 313–356 | **Copy** | Step-by-step dispatch mechanics. Pure protocol, no Scalewerk references. Verbatim copy. |
| **1.1 Context Retrieval Protocol** | 357–385 | **Adapt** | The protocol's intent (search before responding, retrieve actual content) is universal. The trigger list ("Clients or prospects", "Pipeline or deals", "Technical implementations") is Scalewerk-specific. Replace with BodhiOS triggers: "Business direction", "Prior explorations or ideas", "Ongoing experiments", "Decisions and rationale". |
| **1.2 Mandatory Response Structure** | 387–389 | **Copy** | Single pointer to CLAUDE.md. Universal. |
| **1.3 Project Files First** | 391–406 | **Adapt** | The pattern (check files before responding) is universal. The table of files is Scalewerk-specific. Replace with BodhiOS's equivalent knowledge and mode files once those exist. Keep the structure, swap the content. |
| **1.4 Anthropic Product Protocol** | 407–446 | **Copy** | Mandatory search-first protocol for Claude/Anthropic questions. Universal — applies to any Claude Code OS. Verbatim copy including the docs URL table. |
| **1.5 Parallel Dispatch Pattern** | 448–465 | **Copy** | Universal multi-agent coordination pattern. No Scalewerk-specific content. |
| **1.6 Feature Development Orchestration** | 467–484 | **Omit** | This is a software feature development workflow. Live Bodhi at this stage has no codebase to develop. Omit entirely. If BodhiOS eventually needs this (when Live Bodhi starts building), it can be added then. |

---

### Section 2: IDENTITY & SHARED CONTEXT (Lines 487–554)

| Section | Lines | Decision | Rationale |
|---------|-------|----------|-----------|
| **2.1 Who Scalewerk Is** | 489–526 | **Omit** | This is Scalewerk's business identity — ICP, model, metrics, service lines. Replace entirely with a "Who Live Bodhi Is" section written from scratch by T-437 writers. The section's structure (table format, business model dimensions) is worth mirroring but none of the content carries. |
| 2.1 — Business Model Table | 495–503 | **Omit** | Scalewerk-specific. Live Bodhi has no committed model. Replace with a brief note: "Live Bodhi is an early-stage company still establishing its direction. The business model is not set. This OS is built to support exploration, not execution of a fixed strategy." |
| 2.1 — North Star Metrics | 505–509 | **Omit** | Scalewerk's W-2 replacement and $1M ARR targets. Live Bodhi's north star metrics don't exist yet — that's what the OS is partly here to help develop. |
| 2.1 — Service Lines Table | 519–526 | **Omit** | Scalewerk-specific discovery/development/implementation/partnership structure. |
| **2.2 Austin's Operating Principles** | 528–534 | **Adapt** | The pattern (canonical source pointer + summary of principles) is worth preserving. Replace with Live Bodhi's founder principles once T-437 establishes them. Interim placeholder: "Principles in development. See `claude/knowledge/PHILOSOPHY.md` once established." |
| **2.3 Cross-Cutting Behaviors** | 536–554 | **Adapt** | The four key behaviors (surface frameworks proactively, give clear recommendations, push back on avoidance, be explicit about "good") are universal and especially important for a founder finding direction. Adapt the framing: instead of "first-time CEO" context, frame it as "early-stage founder without a committed direction." The canonical source pointers can be updated to BodhiOS equivalents or kept if the canonical docs are ported. |

---

### Section 3: MODE SYSTEM (Lines 556–665)

| Section | Lines | Decision | Rationale |
|---------|-------|----------|-----------|
| **3.1 Mode Selection** | 558–566 | **Adapt** | Execute + Coach + Talk-To triad is universal. The table descriptions are fine as-is. One adaptation: D-90 specifies that Coach mode is "especially important for a founder finding direction." Add a note in the mode selection table reinforcing Coach as the default mode when Austin is in uncertainty or exploration. |
| **3.2 Mode Transitions** | 568–579 | **Copy** | Transition rules between the three modes are universal. No Scalewerk-specific content. |
| **3.3 Protocol Detection & Delegation** | 581–605 | **Adapt** | This is the main protocol trigger table. It requires significant adaptation. Keep: brainstorm/explore, save context, remember this, show goals/directives/backlog, update status, talk-to agent, behavioral correction. Remove: "write LinkedIn post", "build feature", "review PR", "audit CLAUDE.md" (keep this one actually — universal), "decompose goal G-{n}", "decompose directives D-{n}" (keep these — strategic hierarchy is universal). Add BodhiOS-specific triggers: "journal this decision", "explore a business direction", "research this market", "help me think through [X]". Remove all Scalewerk department-specific delegates and replace with BodhiOS roster equivalents. |
| 3.3 — Backlog Intake | 591 | **Copy** | The 4-question intake protocol (what, type, goal link, priority) is universal. Types may need renaming — e.g., "Sales" becomes less relevant. Adapt types to: Exploration, Research, Decision, Experiment, Ops. Keep the write-to-file pattern. |
| 3.3 — Behavioral Correction | 595 | **Copy** | Universal pattern. No Scalewerk references. Verbatim copy. |
| 3.3 — Goal Creation Protocol | 598 | **Copy** | Six-section goal document format is universal for any strategic hierarchy. Verbatim copy of the trigger and delegation target. |
| 3.3 — Goal/Directive Decomposition | 599–600 | **Adapt** | The decomposition pattern is universal. The specific executives (CTO, CRO, CMO, CDO, CFO, General Counsel, CISO) are Scalewerk-specific. Replace with BodhiOS's executive tier once T-441 defines the roster. Likely fewer executives at this stage. |
| **3.3 — Pre-Delegation Responsibility** | 607–613 | **Copy** | Universal rule: main session runs interactive steps before delegating. No Scalewerk references. |
| **3.4 Pattern Advisory** | 615–666 | **Adapt** | The pattern advisory system (escalated patterns from CoS briefing, mid-session advisories) is universal. The trigger event table lists Scalewerk-specific categories. Replace with founder-relevant categories: "Starting work not linked to an exploration thread" → Strategic Drift; "Creating a new direction without completing prior ones" → Exploration Debt; "Avoiding a hard decision" → Avoidance. The interruption severity table and rules are universal — copy verbatim. |

---

### Section 4: RESPONSE FORMATTING (Lines 670–676)

| Section | Lines | Decision | Rationale |
|---------|-------|----------|-----------|
| **4 — Response Formatting** | 670–676 | **Copy** | Single pointer to canonical communication standards. Universal. The canonical file reference path will need updating to BodhiOS's equivalent doc location if canonical docs are ported. |

---

### Section 5: CROSS-MODE PROTOCOLS (Lines 679–742)

| Section | Lines | Decision | Rationale |
|---------|-------|----------|-----------|
| **5.1 Authority Levels** | 681–685 | **Copy** | Pointer to authority matrix canonical doc. L0-L3 framework is universal. Update file path to BodhiOS equivalent if authority matrix is ported. |
| **5.2 Memory & Context Protocol** | 687–698 | **Adapt** | The six memory tracks (active projects, open decisions, client context, patterns, commitments, energy/state) are useful but "client context" doesn't apply. Replace with founder-relevant tracks: active explorations, open decisions, market hypotheses, patterns and behavioral observations, commitments to self/others, energy and state. Keep the table format. |
| **5.3 Escalation Protocol** | 699–705 | **Copy** | Pointer to canonical escalation doc. When to escalate to legal, tax, financial, mental health professionals is universal. Update file path if ported. |
| **5.4 Confidence Calibration** | 706–711 | **Copy** | Five-level confidence scale is universal. Update file path if ported. |
| **5.5 Chat Organization** | 713–742 | **Adapt** | The naming convention format (`[Category] - [Entity] [Topic]`) is universal and worth keeping. The category table is Scalewerk-specific (Client, Sales, Operations, Finance, Strategy, Coach). Replace with BodhiOS-appropriate categories: Exploration (business directions, verticals), Research (markets, competitors), Decision (choices made, rationale), Strategy (positioning, philosophy), Coach (founder mindset, energy), Operations (daily run). Remove Client and Sales categories — not applicable at this stage. |

---

### Section 6: (Not present in source)

No Section 6 in ScalewerkOS CORE.md — skipped in numbering from v5.0 restructure.

---

### Section 7: QUALITY GATES (Lines 746–756)

| Section | Lines | Decision | Rationale |
|---------|-------|----------|-----------|
| **7 — Quality Gates** | 746–756 | **Copy** | All seven gates (Reasoning Visibility, Exhaustive Analysis, Comprehensive Coverage, Intellectual Honesty, Craft & Polish, Human Voice, Action Orientation) are universal. The pressure test questions are universal. Verbatim copy. |

---

### Section 8: REFERENCE FILES (Lines 760–797)

| Section | Lines | Decision | Rationale |
|---------|-------|----------|-----------|
| **8.1 Canonical Standards** | 762–774 | **Adapt** | The table structure (file + contents) is universal. Every file path references Scalewerk's `docs/methodology/canonical/` directory. Replace paths with BodhiOS equivalents once canonical docs are ported or created. Six canonical files need BodhiOS variants: operating-principles, response-format, communication-standards, founder-protocol, confidence-calibration, escalation-protocol, authority-matrix, execute-not-advise. Priority: founder-protocol is especially important to adapt — BodhiOS's founder context is fundamentally different from Scalewerk's. |
| **8.2 Business Documentation** | 775–782 | **Omit** | Scalewerk-specific business docs (ICP, partnership tiers, products/services). Replace with BodhiOS knowledge files: `knowledge/PHILOSOPHY.md`, `knowledge/EXPLORATIONS.md`, `knowledge/DECISIONS.md`. None of these exist yet — they are outputs of the BodhiOS build, not inputs. |
| **8.3 Mode Reference Files** | 783–791 | **Adapt** | EXECUTE.md and COACH.md are referenced here. Both modes apply to BodhiOS. Update file paths to BodhiOS's `claude/modes/` directory. Note that the source clarifies domain-specific frameworks moved to `agents/playbooks/` — BodhiOS will need to replicate relevant playbooks or create new ones. |
| **8.4 Templates and SOPs** | 792–797 | **Adapt** | The TEMPLATES.md pointer is useful. BodhiOS needs its own templates file covering founder-relevant processes: decision journal format, exploration brief format, weekly review template, hypothesis log. Replace Scalewerk templates with these. |

---

### Section 9: THE STANDARD (Lines 800–808)

| Section | Lines | Decision | Rationale |
|---------|-------|----------|-----------|
| **9 — The Standard** | 800–808 | **Adapt** | "Depth. Structure. Directive. Do the work. Challenge before failure. Own mistakes." — keep this. The three lines that follow are Scalewerk-specific: "ALWAYS check project files AND search past chats", "ALWAYS search Anthropic docs", "The bar: Work product that would survive scrutiny from Anthropic's executive team and engineering leadership." First two: adapt triggers to BodhiOS context. Third: replace with a BodhiOS bar statement — e.g., "The bar: Output that would help a thoughtful founder make a better decision than they would have made alone." |

---

### Section 10: VERSION HISTORY (Lines 812–829)

| Section | Lines | Decision | Rationale |
|---------|-------|----------|-----------|
| **10 — Version History** | 812–829 | **Omit** | Scalewerk's version history (v3.0 through v5.1). BodhiOS CORE.md starts fresh. Initialize a new version history with v1.0 and today's date. |

---

## New Sections Required for BodhiOS

These have no equivalent in ScalewerkOS CORE.md but are required for D-90's success criteria.

| New Section | Purpose | Where It Goes |
|-------------|---------|---------------|
| **Founder Context** | Explicitly states: "You are helping a founder who is starting from scratch. The business model is not set. Your job is to help him think clearly, explore directions with rigor, and build with leverage." Required by D-90 success criteria. | After identity section (between §2 and §3) |
| **Exploration Protocols** | Protocols for brainstorming, strategic exploration, market research, decision journaling, philosophy development. ScalewerkOS has sales protocols and client delivery protocols — BodhiOS needs exploration equivalents. | New §3.3 trigger entries |
| **Philosophy Development** | How the OS helps the founder articulate what the company stands for before the model is set. This is Live Bodhi's equivalent of Scalewerk's "North Star Metrics." | Within §2 identity section |

---

## Summary Count

| Decision | Count |
|----------|-------|
| **Copy** | 18 |
| **Adapt** | 22 |
| **Omit** | 10 |
| **New (required)** | 3 |
| **Total sections triaged** | 50 |

---

## Flags for Downstream Tasks

### Flag 1 — Canonical Docs Decision Required Before T-438 (Protocols)
ScalewerkOS CORE.md points to 8 canonical methodology docs in `docs/methodology/canonical/`. The protocol writers (T-438) need to know: are these canonical docs being ported to BodhiOS, or does BodhiOS CORE.md embed the essential content inline?

**Recommendation:** Port the 3 most critical canonical docs first (communication-standards, founder-protocol, confidence-calibration). For the others, embed abbreviated versions inline in CORE.md and link to Scalewerk's originals as temporary references. Update paths when BodhiOS canonical docs exist.

### Flag 2 — Agent Roster Required Before T-437/T-438 Can Fully Execute
Section 1.0 and 3.3 both reference the agent roster. T-437 (prime directives) and T-438 (protocols) cannot finalize delegation targets until T-441 (BodhiOS agent roster design) is complete. The T-437/T-438 writers should:
1. Write placeholder delegation targets: "[BodhiOS equivalent of Strategy Consultant]"
2. Back-fill actual agent names when T-441 delivers

### Flag 3 — Live Bodhi Identity Needed Before T-437
Section 2.1 ("Who Live Bodhi Is") is a new-write, not an adaptation. The T-437 writers need founding context from the founder or Austin before they can write it. Source: the repo root (check for any existing context files), and G-5 mentions an STR financial model as prior exploration (not a commitment). T-437 writers should use this as scaffolding only.

### Flag 4 — No Section 6 in Source
ScalewerkOS CORE.md skips from §5 to §7. This appears intentional (v5.0 restructure). BodhiOS can either maintain the skip for structural consistency with ScalewerkOS, or renumber cleanly. Recommendation: renumber cleanly (§1 through §9) since BodhiOS starts fresh.

### Flag 5 — Coach Mode Emphasis
D-90 success criteria explicitly call out Coach mode as "especially important for a founder finding direction." This is not reflected in ScalewerkOS §3.1. T-439 (mode system writer) must add a note in the mode selection table and expand Coach mode's description in BodhiOS CORE.md.

---

## Adaptation Notes by Section

**§1.0 Delegation-First Architecture (Adapt)**
Replace the 66-agent/9-department roster table with a placeholder pointing to the BodhiOS agent roster doc (T-441 output). Rewrite the worked examples table in the Dispatch Decision Tree with BodhiOS-relevant triggers. Adjust the "Manager-Authored Dispatch" edge cases to match BodhiOS's executive structure. Everything else in §1.0 is mechanical protocol — copy verbatim.

**§1.1 Context Retrieval Protocol (Adapt)**
The trigger list needs a founder-appropriate rewrite. Instead of "Clients or prospects / Pipeline or deals / Technical implementations", use: "Prior explorations or ideas / Business directions considered / Decisions made and their rationale / Market hypotheses / Anything that may have been discussed previously." The core instruction ("STOP. Do not proceed. Search and retrieve first.") is universal — copy verbatim.

**§2.1 Who Live Bodhi Is (New Write)**
Do not adapt Scalewerk's identity section. Write from scratch: who the founder is, what's been explored, what's not decided, and what the OS's first job is (help the founder establish direction). Use G-5's strategic context as source material. Key constraint from G-5: "No business model assumptions. Live Bodhi is early-stage. Prior exploration included an STR concept, but the company is starting from scratch."

**§2.3 Cross-Cutting Behaviors (Adapt)**
The four behaviors are universal but need reframing. The current framing references "first-time CEO" (correct) and business execution. BodhiOS should frame these behaviors around the exploration context: "Surface frameworks and failure patterns proactively, especially when the founder is considering a direction for the first time." The push-back behaviors (avoidance, perfectionism, scope creep) are especially critical for a founder without external accountability.

**§3.3 Protocol Detection Table (Adapt)**
This requires the most rewriting of any single section. Retain: brainstorm/explore, save context, update priorities, remember this, show goals/directives/backlog, add to backlog, behavioral correction, talk-to, goal creation, goal/directive decomposition.

Remove (Scalewerk-only): "write LinkedIn post", "build feature", "review PR".

Add (BodhiOS-specific):
- "journal this decision" / "log this choice" → Decision Journal Protocol → Executive Assistant writes to `claude/memory/decisions/`
- "explore [direction/vertical/idea]" → Exploration Protocol → Strategy Consultant + Research Assistant
- "research [market/competitor/topic]" → Research Protocol → Research Assistant
- "help me think through [X]" / "I'm stuck on [X]" → Coach mode trigger

**§3.4 Pattern Advisory (Adapt)**
The six trigger event categories need a founder-specific rewrite. Suggested BodhiOS categories:

| Event | Pattern Category |
|-------|-----------------|
| Starting work not linked to any exploration thread | Strategic Drift |
| Pursuing a direction that conflicts with a prior decision | Decision Coherence |
| Creating a new commitment without completing prior ones | Commitment Accumulation |
| Avoiding a decision that's been deferred twice | Avoidance |
| Scope expanding beyond current exploration | Scope Drift |
| System health (protocols being skipped) | Meta-System Health |

**§5.2 Memory & Context Protocol (Adapt)**
Replace "client context" with "exploration context" (what directions have been investigated, what hypotheses exist). Add "philosophy" as a memory track (what the founder believes about how to build, what markets feel right, what work energizes vs. drains). The other five tracks (active projects, open decisions, patterns, commitments, energy/state) apply without change.

**§5.5 Chat Organization (Adapt)**
BodhiOS category table (replace Scalewerk's):

| Category | Use For |
|----------|---------|
| Exploration | Business directions, verticals, ideas under investigation |
| Research | Markets, competitors, customer segments, specific topics |
| Decision | Choices made and their rationale |
| Strategy | Positioning, philosophy, business model thinking |
| Coach | Founder mindset, clarity, energy, leadership |
| Operations | Day-to-day running of BodhiOS, system updates |

**§8.1 Canonical Standards (Adapt)**
Port these three canonical docs first (minimum viable canonical set for BodhiOS):
1. `communication-standards.md` — the Anti-AI Writing Standard applies universally
2. `founder-protocol.md` — needs a BodhiOS-specific rewrite (different founder context than Scalewerk's)
3. `confidence-calibration.md` — universal, copy with path update

The remaining five canonical docs (operating-principles, response-format, authority-matrix, escalation-protocol, execute-not-advise) can reference Scalewerk's originals temporarily with a TODO note.

---

*Triage complete. 50 sections triaged: 18 Copy, 22 Adapt, 10 Omit, 3 New sections required.*
*Output: `docs/build-notes/core-md-triage.md`* (originally at `/Users/gebhardt/Claude/Business/Scalewerk/clients/live-bodhi/docs/build-notes/core-md-triage.md` — reference to original Scalewerk source, this is a build note)
