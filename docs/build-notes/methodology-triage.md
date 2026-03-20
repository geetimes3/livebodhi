# BodhiOS Methodology Triage — Canonical Docs and Playbooks

**Source files:** `docs/methodology/canonical/` (8 files) + `agents/playbooks/` (11 files)
**Purpose:** Triage each file for T-453 (copy), T-454-T-456 (adapt), or omission from BodhiOS.
**Cross-reference:** `docs/build-notes/core-md-triage.md` (CORE.md triage)
**Date:** 2026-03-19
**Author:** Documentation Engineer (T-452)

---

## How to Read This Document

| Decision | Meaning |
|----------|---------|
| **Copy** | Universal, no Scalewerk references. Port verbatim to BodhiOS — update file path references only. |
| **Adapt** | Useful structure and pattern, but content is Scalewerk-specific. Rewrite for an early-stage founder with no committed business model. |
| **Omit** | Department or function does not exist in BodhiOS. No equivalent. |

---

## Part 1: Canonical Docs (8 files)

### Summary Table

| File | Decision | Scalewerk-Specific Content? | Core-MD Triage Alignment |
|------|----------|-----------------------------|--------------------------|
| `authority-matrix.md` | **Adapt** | Domain matrix has Scalewerk departments | §5.1 — Copy pointer, adapt matrix |
| `confidence-calibration.md` | **Copy** | None | §5.4 — Copy |
| `escalation-protocol.md` | **Copy** | None (one example references "clients" but it's generic) | §5.3 — Copy |
| `execute-not-advise.md` | **Adapt** | Examples are Scalewerk consulting deliverables | Referenced throughout CORE.md |
| `founder-protocol.md` | **Adapt** | Frame is Scalewerk consulting firm; bar statement references Anthropic | §8.1 — priority port |
| `operating-principles.md` | **Omit** | All 6 principles are Scalewerk business principles | §8.1 — Omit; replace with BodhiOS version |
| `communication-standards.md` | **Copy** | Anti-AI writing standard is universal; minor "Scalewerk" references | §8.1 — priority port |
| `response-format.md` | **Adapt** | Mode values reference Scalewerk agent names in examples | §4 — Copy pointer, adapt examples |

**Canonical Docs Counts: 3 Copy, 4 Adapt, 1 Omit**

---

### Detailed Notes

#### `authority-matrix.md` — Adapt

**What it is:** L0–L3 authority level spectrum with a domain matrix (Sales, Delivery, Engineering, Finance, Marketing, Operations).

**What's universal:** The four-level model (Full Autonomy → Inform → Approve → Human Only) is a clean, portable framework that applies to any context where an AI is taking action. The L0–L3 definitions, the spectrum diagram, and the general principles are copy-worthy verbatim.

**What's Scalewerk-specific:** The domain matrix. All six domains map to Scalewerk's functional departments. BodhiOS has different concerns.

**Adaptation notes:**
- Copy the L0–L3 definitions and spectrum verbatim
- Replace the domain matrix. BodhiOS domains should be: Strategy (research, analysis, briefings), Content (drafts, posts), Engineering (code, prototypes), Finance (models, projections), Operations (scheduling, filing, context saving), Legal (research, draft review)
- The L2/L3 examples in the matrix need adjustment: "send proposals" → "share drafts with external parties"; "client-facing deliverables" → "any externally shared content"; "signing contracts" stays
- File path: `docs/methodology/canonical/authority-matrix.md` in BodhiOS

---

#### `confidence-calibration.md` — Copy

**What it is:** Five-level confidence scale with usage guidelines and intellectual honesty principles.

**What's universal:** Everything. The 5-tier scale (>85%, 70-85%, 50-70%, <50%, insufficient), the "when to state confidence" rules, and the good/bad examples are universally applicable. The examples use "law firm" and "March" which are generic enough to not require changes.

**One minor note:** The "Referenced by" footer line at the bottom reads `claude/CORE.md, SCALEWERK_IDENTITY.md`. Update the footer reference to BodhiOS equivalent files. Otherwise copy verbatim.

**File path:** `docs/methodology/canonical/confidence-calibration.md` in BodhiOS

---

#### `escalation-protocol.md` — Copy

**What it is:** Decision tree for when to escalate to external professionals (lawyer, accountant, financial advisor, mental health professional, technical specialist) plus engineering escalations and how-to guidance.

**What's universal:** The escalation triggers, the example escalation message, and the "what AI can still do" section are all universal. The engineering escalation table (security incidents, data breach, compliance, infrastructure cost, architecture decisions affecting multiple clients) is more Scalewerk-specific but still directionally correct for any builder.

**One adaptation worth noting:** "Architecture decisions affecting multiple clients" could be softened to "Architecture decisions with wide downstream impact" since BodhiOS doesn't yet have clients. But this is cosmetic — copy is acceptable.

**File path:** `docs/methodology/canonical/escalation-protocol.md` in BodhiOS

---

#### `execute-not-advise.md` — Adapt

**What it is:** The mandate that agents execute rather than advise. Includes an A-player table, before/after examples (proposal, financial model), and limits.

**What's universal:** The mandate itself ("You are not an advisor. You are a team member."), the structure of the A-player table, and the before/after example format are all universal and critical for BodhiOS.

**What's Scalewerk-specific:** The A-player table uses Scalewerk deliverables. "Austin needs a document" → "Draft it now" is fine, but "A financial model is needed" → "Build it" and "Code could solve the problem" → "Write the code" are appropriate but the framing of all examples is around the consulting firm context.

The before/after examples show a proposal and a financial model with Scalewerk-style consulting scenarios ("Conservative: 3 clients, $35,000/month").

**Adaptation notes:**
- Keep the mandate, A-player table structure, boundary rules, and principle verbatim
- Replace worked examples. BodhiOS examples:
  - Instead of "proposal with scope/timeline/pricing" → "strategic memo on whether to pursue direction X"
  - Instead of the consulting financial model → "viability analysis for a business direction with two scenarios"
- Update "Referenced by" footer
- The caveat that this does NOT override escalation-protocol or authority-matrix should remain verbatim

**File path:** `docs/methodology/canonical/execute-not-advise.md` in BodhiOS

---

#### `founder-protocol.md` — Adapt

**What it is:** How the OS supports Austin as a first-time founder. Five sections: critical context, proactive guidance, challenge these patterns (avoidance, perfectionism, scope creep, low-leverage, shiny objects), what "good" looks like, and the standard.

**What's universal:** The entire framing is remarkably portable. The proactive guidance mandate (surface considerations, bring frameworks, flag failure patterns, calibrate "good") is exactly right for any early-stage founder. The five anti-patterns to challenge (avoidance, perfectionism, scope creep, low-leverage, shiny objects) are universal founder failure modes.

**What's Scalewerk-specific:** Two lines:
1. "...a first-time founder building a boutique AI consulting firm" — BodhiOS founder doesn't have a defined model
2. "The bar: Work product that would survive scrutiny from Anthropic's executive team and engineering leadership." — This is a Scalewerk-specific calibration anchor

**Adaptation notes:**
- Change "building a boutique AI consulting firm" to "figuring out what to build" or "at the stage of establishing direction"
- Replace the bar statement. Suggested BodhiOS version: "The bar: Work product that helps the founder make a better decision, think more clearly, or move forward with more confidence than they would have without it."
- The five anti-patterns are a perfect match — copy verbatim
- This is the **most important canonical doc to adapt correctly** for BodhiOS. The whole OS orientation flows from it.

**File path:** `docs/methodology/canonical/founder-protocol.md` in BodhiOS

---

#### `operating-principles.md` — Omit

**What it is:** Six Scalewerk operating principles (Outcomes first, Speed to first value, Pragmatism over perfection, System > tool, Trust is the moat, Sustainable profitability) with application guidance.

**Why omit:** Every principle is specific to Scalewerk's consulting business model. "Outcomes first" means don't sell AI, sell business outcomes — that's a client services frame. "Speed to first value" is about shipping to clients in weeks. "Sustainable profitability" assumes a revenue-generating business. Live Bodhi has none of this yet.

**What replaces it:** BodhiOS needs its own operating principles, but they cannot be written without the founder's input. This is a T-449/T-449-adjacent task — the PHILOSOPHY.md work. The BodhiOS canonical version of this file should be created only after the founder establishes their orientation.

**Interim approach:** The BodhiOS CORE.md §8.1 reference table should list this file as "TODO — pending founder input via PHILOSOPHY.md" rather than pointing to Scalewerk's version.

---

#### `communication-standards.md` — Copy

**What it is:** Pyramid principle, tone and style guidance, what never to do, ruthless editing table, cross-cutting standards, and the Anti-AI Writing Standard (banned words/phrases, structure standards, style patterns).

**What's universal:** Nearly everything. The pyramid principle, tone guidance ("direct, calm, honest, supportive"), the banned filler phrases, and especially the Anti-AI Writing Standard (banned verbs, banned adjectives, structural patterns to avoid) are universal and have zero Scalewerk-specific content. The quality bar comparison ("McKinsey, Goldman Sachs, Anthropic") is contextual but harmless — it conveys the target quality level.

**One minor reference:** Cross-cutting standards mentions "Scalewerk output" in the intro line and "clients, prospects, and readers" in the Anti-AI Writing Standard. Both can be updated to "BodhiOS output" and "readers" with no substantive change.

**Why this is a priority port:** This is the single most transferable canonical doc. Every agent in BodhiOS will write something, and the Anti-AI Writing Standard prevents the most common quality failure in AI-generated content. Port this first among the canonical docs.

**File path:** `docs/methodology/canonical/communication-standards.md` in BodhiOS

---

#### `response-format.md` — Adapt

**What it is:** The mandatory response structure template (Mode/Reason/Objective/Delegate header + content + Context/Confidence/Next footer), structure rules, context requirements, good/bad examples.

**What's universal:** The four-field header structure, the footer fields (Context, Confidence, Next), and the structure rules table are universal. The "Delegate is mandatory" enforcement and the 3-sentence threshold are universal. The good/bad context examples are structurally portable (just need BodhiOS-specific file paths substituted).

**What's Scalewerk-specific:**
- Mode values reference Scalewerk (examples: `Execute`, `Coach`, `Talk-To [Agent Name]`) — these modes apply equally to BodhiOS
- The context examples reference ScalewerkOS files: `v4_ICP_and_Positioning.md`, `Operations chat`
- The "Referenced by" line points to `CLAUDE.md` at the workspace root

**Adaptation notes:**
- Mode values are universal — copy verbatim
- Replace context good/bad examples with BodhiOS-relevant examples:
  - Good: `claude/knowledge/EXPLORATIONS.md: STR direction explored in February — not committed`
  - Good: `Exploration chat (2026-02-15): Founder expressed interest in professional services vertical`
- Update the "Referenced by" line to BodhiOS CLAUDE.md
- The template itself (the actual format structure) is copy-verbatim

**File path:** `docs/methodology/canonical/response-format.md` in BodhiOS

---

## Part 2: Playbooks (11 files)

### Summary Table

| Playbook | Decision | Applies to BodhiOS? | Agent(s) in BodhiOS? |
|----------|----------|---------------------|----------------------|
| `dispatch-standard.md` | **Copy** | Yes — core protocol | All agents |
| `engineering.md` | **Copy** | Yes (Software Engineer, Solutions Architect, Documentation Engineer) | Yes |
| `strategy.md` | **Adapt** | Yes (Chief of Staff, Strategy Consultant, Business Analyst, Executive Coach) | Yes — all 4 |
| `operations.md` | **Adapt** | Yes (Executive Assistant, Operations Manager) | Yes — 2 of 3 ops agents |
| `patterns.md` | **Adapt** | Yes (Chief of Staff, Executive Assistant) | Yes — both |
| `marketing.md` | **Omit** | No — pipeline-focused content marketing for a defined ICP | Content Strategist exists but different mandate |
| `sales.md` | **Omit** | No — structured sales pipeline with defined stages | Business Development Lead exists but dormant |
| `delivery.md` | **Omit** | No — client engagement lifecycle, handoffs, sprints | No client delivery agents |
| `finance.md` | **Adapt** | Partial — financial modeling yes; invoicing/billing no | Financial Analyst: yes |
| `legal.md` | **Adapt** | Partial — contract structures for Scalewerk; entity/IP basics universal | Legal Advisor: yes |
| `security.md` | **Omit** | No — professional security assessment methodology | No security agents in BodhiOS |

**Playbook Counts: 2 Copy, 4 Adapt, 5 Omit**

---

### Detailed Notes

#### `dispatch-standard.md` — Copy

**What it is:** Universal manager-authored IC dispatch prompt standard. Seven sections: purpose, required sections (Init, Context, Task Spec, Reference Files, Acceptance Criteria, Constraints, Output Format), context loading by work type, department addenda, quality checklist, meta-dispatch template, and violation examples.

**What's universal:** The entire standard. The required sections, the field definitions, the minimum criteria counts, the context loading table structure — all portable. This is a protocol document, not a business-context document.

**Scalewerk references that need updating:**
- Section 3 (Context Loading) references Scalewerk-specific files: `claude/knowledge/ICP_AND_POSITIONING.md`, `claude/knowledge/PARTNERSHIP_TIERS.md`, `claude/knowledge/PRODUCTS_AND_SERVICES.md`. These should be replaced with BodhiOS equivalents when the context loading table is applied.
- Department Addenda section (if it exists past line 80) likely references Scalewerk's 9 departments and 66-agent structure.

**Why copy vs. adapt:** The core protocol (sections 2.1–2.7) is pure structural standard — zero business content. Only the context-loading lookup table in Section 3 has file path references. A copy with 5-10 file path substitutions is the right approach, not a full rewrite.

**One important BodhiOS difference:** BodhiOS uses a two-tier structure (no manager layer). The "manager-authored" concept still applies — for complex tasks, the Chief of Staff or Strategy Consultant authors IC dispatch prompts. The standard itself doesn't change; the routing changes. Note this in the BodhiOS version's intro paragraph.

**File path:** `agents/playbooks/dispatch-standard.md` in BodhiOS

---

#### `engineering.md` — Copy

**What it is:** TDD (Red-Green-Refactor cycle), systematic debugging (4-phase investigation), git worktree workflow, finishing development branches, receiving code review.

**What's universal:** Everything. The TDD cycle, the debugging methodology, and the git patterns are purely technical practices with no business context. The examples use generic TypeScript (deal value calculator) which is incidental — the methodology is universal.

**No Scalewerk-specific content found** in the first 80 lines. The methodology applies identically whether building a Scalewerk internal tool or a Live Bodhi prototype.

**Note for BodhiOS:** The agent list in the header ("Software Engineer, Frontend Developer, Backend Developer, DevOps Engineer, QA Engineer, Data Engineer, Documentation Engineer, Solutions Architect, Security Engineer") should be updated to BodhiOS's engineering agents (Software Engineer, Solutions Architect, Documentation Engineer). This is a cosmetic header change, not a content change.

**File path:** `agents/playbooks/engineering.md` in BodhiOS

---

#### `strategy.md` — Adapt

**What it is:** Strategic planning (quarterly process, OKRs for services firms, resource allocation), decision-making (framework selection, weighted scoring, ICE, Eisenhower), and market analysis (D.C. professional services AI market).

**Three-section breakdown:**

**Section 1 (Strategic Planning) — Adapt:**
The quarterly planning structure, OKR design table, and resource allocation percentages are built around a bootstrapped consulting firm with clients and revenue. The inputs required before planning ("current revenue and pipeline," "active client list") don't apply. However, the decision frameworks (ICE, Eisenhower, weighted scoring) and the "stop doing" discipline are universal for any founder.

**Section 2 (Decision-Making) — Copy:**
The framework selection table (decision size → approach → time budget), weighted scoring process, ICE scoring, Eisenhower matrix, and decision log format are universal. The decision log format is especially valuable for BodhiOS — this should feed the `claude/memory/decisions/` system from the CORE.md triage.

**Section 3 (Market Analysis) — Omit:**
D.C. professional services AI market sizing is Scalewerk-specific. Replace with a note: "Market analysis methodology: Business Analyst applies structured research frameworks to Live Bodhi's explored directions. No pre-loaded market assumptions."

**Adaptation notes:**
- Keep decision frameworks verbatim (Section 2)
- Replace quarterly planning process with a founder-stage equivalent: "Monthly direction review" focused on exploration threads rather than revenue targets
- Replace the services firm OKR template with an exploration-stage equivalent: key questions instead of key results
- Replace resource allocation percentages (revenue-generating 50-60%, etc.) with founder-appropriate categories: exploration, building, external conversations, operations
- Omit the D.C. market analysis section entirely — it is Scalewerk product knowledge, not a transferable methodology

**File path:** `agents/playbooks/strategy.md` in BodhiOS

---

#### `operations.md` — Adapt

**What it is:** Save Context Protocol (13-step process), Priority Management, Fact Management, and other EA/Operations Manager workflows.

**What's universal:** The Save Context Protocol's structure — analyze conversation, extract decisions, extract facts, write cleaned transcript, produce summary file, update facts, update priorities, extract learnings, commit, push, create PR — is universal. The 13-step discipline and the "no step may be skipped" enforcement apply identically to BodhiOS.

**What's Scalewerk-specific:**
1. **Step 0 (Detect Context):** The routing table references `/commvault/` and `/Scalewerk/` working directory paths. BodhiOS needs its own directory path (`/live-bodhi/` or `/BodhiOS/`)
2. **Step 1 (Analyze — Category selection):** The six categories (Client, Sales, Operations, Finance, Strategy, Coach) include two that don't apply (Client, Sales). BodhiOS categories from CORE.md triage: Exploration, Research, Decision, Strategy, Coach, Operations
3. **File paths throughout:** All references to `claude/memory/conversations/`, `claude/memory/FACTS.md`, `claude/active/PRIORITIES.md` need BodhiOS path equivalents
4. **PR creation step:** References Scalewerk GitHub repository. BodhiOS will eventually have its own repo — adapt the PR step to use the correct target

**Adaptation notes:**
- Keep the 13-step structure and all enforcement language verbatim
- Update Step 0 detection table for BodhiOS working directory
- Replace category table with BodhiOS categories
- Replace all file paths with BodhiOS equivalents
- The "Save Context Protocol — Complete" mandatory output format can be copied verbatim

**File path:** `agents/playbooks/operations.md` in BodhiOS

---

#### `patterns.md` — Adapt

**What it is:** Pattern analysis methodology for Chief of Staff (session-start) and Executive Assistant (session-end). Covers what patterns are, the integration map, pattern entry format, pattern types, extraction triggers, and CoS surfacing guidance.

**What's universal:** The distinction between patterns and other memory types (facts, behaviors, tasks) is universal and critical. The pattern entry format (P-ID, Status, Type, First Observed, Last Evidence, Evidence Count, Confidence, Current State, Evidence log, Recommended Action, Austin's Response) is universally applicable. The five pattern types (Drift, Avoidance, Opportunity, Risk, Rhythm) apply to any context.

**What's Scalewerk-specific:**
1. The integration map references `FACTS.md`, `BEHAVIORS.md`, `conversations/`, `auto-memory/`, `backlog/` — all valid for BodhiOS with path updates
2. Extraction triggers (the list of what EA looks for at session-end) references Scalewerk deliverables: "new client details, commitments, pricing decisions" → "new exploration direction, commitments to self, decisions made"
3. Pattern category examples may reference Scalewerk context (pipeline drift, delivery risk)

**Adaptation notes:**
- Keep pattern entry format verbatim (it's pure structure)
- Keep the five type definitions verbatim
- Update the integration map paths to BodhiOS equivalents
- Update extraction triggers: replace "client details, pricing decisions" with "exploration directions, hypotheses formed or abandoned, decisions made, commitments made to others"
- Add a founder-specific pattern category in the "what to watch for" guidance: "Exploration Debt — starting new directions without closing prior ones"

**File path:** `agents/playbooks/patterns.md` in BodhiOS

---

#### `marketing.md` — Omit

**What it is:** Scalewerk's content marketing playbook. Department mission (generate inbound pipeline from D.C. professional services ICP), content pillars (AI Implementation, Workflow Automation, Build vs. Buy, Professional Services + AI, Technology Leadership), editorial calendar, brand voice, LinkedIn system, case study workflow, SEO.

**Why omit:** This playbook is built around one specific objective: generating inbound pipeline from law firms, accounting firms, and consulting practices in D.C. Every element — the pillars, the attribution model, the editorial calendar — is calibrated to that purpose.

**What BodhiOS has instead:** A Content Strategist and Copywriter whose job at this stage is different: develop ideas through writing, produce thought leadership to attract collaborators, and create a record of the founder's thinking. This is exploration content, not pipeline content. When Live Bodhi defines a direction and has something to market, a marketing playbook can be built. Not before.

**If downstream content work needs a playbook:** The Content Strategist for BodhiOS should operate from a brief, one-page content guidance section in their agent definition — not a full marketing playbook. Keep it lean until there's a product and audience to market to.

---

#### `sales.md` — Omit

**What it is:** Scalewerk's full deal lifecycle (Prospect → Qualified → Discovery → Proposal → Negotiation → Closed → Handoff), sales infrastructure, MEDDPICC qualification, four-gate test, outreach sequences.

**Why omit:** Nothing to sell. The Business Development Lead is dormant until Live Bodhi has a direction and something to offer. When that time comes, the Sales playbook from ScalewerkOS can be ported (or a new one written for Live Bodhi's specific model). There is no value in loading a sales pipeline methodology into an OS that won't use it.

**One exception worth noting:** The four-gate qualification framework (firm type, size, pain, budget authority) is a portable evaluation tool. If BodhiOS ever needs to evaluate potential clients or partners, this pattern is worth borrowing. It can be included in the Business Development Lead agent definition as a lightweight methodology note, without porting the full playbook.

---

#### `delivery.md` — Omit

**What it is:** Client engagement lifecycle (Handoff → Kickoff → Development → Implementation → Partnership Transition → Ongoing Partnership), sprint cadence, status reporting, escalation, account management, and CSM protocols.

**Why omit:** No clients. This entire playbook presupposes an operating professional services firm delivering AI systems to paying clients. BodhiOS has none of these agents (PM, AM, CSM, Briefing Specialist are all excluded from the roster).

**Future relevance:** If Live Bodhi becomes a consulting firm, this playbook becomes highly relevant. At that point, port the relevant sections from ScalewerkOS rather than building from scratch.

---

#### `finance.md` — Adapt

**What it is:** Revenue model and unit economics (project vs. partnership revenue, survival/efficiency/scale metrics), invoicing/billing workflow, financial reporting, pricing framework, cash flow management.

**Three-section breakdown:**

**Revenue model and unit economics — Adapt:**
The stage-based metrics framework (Stage 1 survival metrics, Stage 2 efficiency, Stage 3 scale) is genuinely useful for any founder, even pre-revenue. The principle "don't track Stage 3 metrics when you're in Stage 1" applies to BodhiOS. The effective hourly rate formula is Scalewerk-specific (assumes billable services). Skip the specific metrics, keep the principle.

**Invoicing and billing — Omit:**
No revenue, no invoices. The entire billing workflow section (end-to-end process, billing by engagement type, AR management) is irrelevant until BodhiOS generates revenue.

**Pricing framework — Adapt:**
The decision-making framework for pricing (cost-plus, value-based, competitive) is useful when the time comes. The specific Scalewerk pricing tiers ($5k-$10k entry points, $5k-$20k/month partnerships) are not portable.

**Adaptation notes:**
- Keep the stage-based metrics principle and decision of which metrics matter at which stage — this is a universal framework
- Keep any scenario-modeling and financial projection methodology (these are universal tools)
- Omit invoicing, AR, billing workflow, and Scalewerk-specific pricing structure
- BodhiOS Financial Analyst playbook should focus on: cash runway modeling, unit economics for early-stage evaluation of business directions, financial scenario analysis for decision-making

**File path:** `agents/playbooks/finance.md` in BodhiOS (significantly shorter than Scalewerk version)

---

#### `legal.md` — Adapt

**What it is:** Contract lifecycle (NDA → proposal → MSA + SOW → DPA → change orders → renewal → termination), agreement architecture (MSA vs. SOW), standard positions (IP, confidentiality, liability), and jurisdiction guidance.

**Three-section breakdown:**

**Contract lifecycle — Adapt:**
The full contract lifecycle assumes active client engagements with complex negotiations. Most of this doesn't apply now. However, the early stages (NDA before sharing proprietary information, letter agreement for small engagements) could apply if Live Bodhi begins exploring partnerships or investor conversations.

**Standard legal positions — Adapt:**
IP ownership structure, confidentiality standards, and liability frameworks are genuinely useful for any business, not just a consulting firm. A founder forming an entity, hiring contractors, or entering agreements will need these concepts. The specific Scalewerk positions (three-tier IP, aggregate liability caps) can be simplified.

**What to keep:**
- The escalation principle: "This needs a lawyer" for anything with real legal consequence. This echoes the canonical escalation-protocol.md.
- Entity formation guidance (if it exists in the full file) is directly relevant — Live Bodhi is a new entity.
- IP basics for a pre-revenue company: what to protect, how to protect it.
- Contractor agreement basics.

**Adaptation notes:**
- Omit the full contract lifecycle (MSA + SOW + DPA framework assumes active clients)
- Keep: entity formation basics, IP protection basics, contractor agreements, NDA usage
- Add: guidance for a founder in the exploration phase — what legal hygiene matters before there's revenue (entity type, IP assignment agreements with any collaborators, basic NDA when discussing proprietary ideas)
- This should become a much shorter playbook — 2-3 sections vs. Scalewerk's full contract framework

**File path:** `agents/playbooks/legal.md` in BodhiOS (significantly abbreviated)

---

#### `security.md` — Omit

**What it is:** Security assessment methodology (architecture review, code review, threat modeling, vulnerability assessment, penetration testing, compliance assessment), STRIDE framework, engagement scoping, incident investigation.

**Why omit:** BodhiOS has no security agents (CISO, Security Engineer, Security Analyst, GRC Specialist, Penetration Tester are all excluded from the roster per the agent-roster-design.md). The playbook exists to guide agents that don't exist.

**Future relevance:** When Live Bodhi has a product, handles client data, or faces regulatory requirements, security agents and this playbook become relevant. The STRIDE framework and assessment type table are worth porting at that point.

**One note for BodhiOS engineering:** Basic security hygiene (don't commit credentials, use environment variables, HTTPS everywhere) is handled by engineering.md and should be reinforced in the Software Engineer agent definition. This is not a reason to port the full security playbook.

---

## Summary Table

### Canonical Docs

| File | Decision | Notes |
|------|----------|-------|
| `authority-matrix.md` | **Adapt** | Domain matrix needs BodhiOS departments |
| `confidence-calibration.md` | **Copy** | Update footer file reference only |
| `escalation-protocol.md` | **Copy** | Minor word substitution ("clients" → generic) |
| `execute-not-advise.md` | **Adapt** | Replace worked examples with founder-context examples |
| `founder-protocol.md` | **Adapt** | Critical doc — update model framing and quality bar |
| `operating-principles.md` | **Omit** | All 6 principles are Scalewerk-specific. Replace with BodhiOS version when PHILOSOPHY.md exists |
| `communication-standards.md` | **Copy** | Priority port. Minor "Scalewerk" → "BodhiOS" substitution |
| `response-format.md` | **Adapt** | Update context examples and file path references |

**Counts: 3 Copy, 4 Adapt, 1 Omit**

### Playbooks

| Playbook | Decision | Notes |
|----------|----------|-------|
| `dispatch-standard.md` | **Copy** | Update context-loading file paths; note two-tier structure difference |
| `engineering.md` | **Copy** | Update agent list in header; content is universal |
| `strategy.md` | **Adapt** | Keep decision frameworks; replace planning/OKR content for founder stage |
| `operations.md` | **Adapt** | Keep 13-step structure; update paths, categories, and directory detection |
| `patterns.md` | **Adapt** | Keep format and types; update extraction triggers and add founder-specific patterns |
| `marketing.md` | **Omit** | Pipeline-focused content marketing; no ICP, no product, no pipeline |
| `sales.md` | **Omit** | Full deal lifecycle; nothing to sell |
| `delivery.md` | **Omit** | Client engagement lifecycle; no clients |
| `finance.md` | **Adapt** | Keep stage-based metrics and scenario modeling; omit billing/invoicing |
| `legal.md` | **Adapt** | Keep entity/IP/contractor basics; omit full contract lifecycle |
| `security.md` | **Omit** | No security agents in BodhiOS roster |

**Counts: 2 Copy, 4 Adapt, 5 Omit**

---

## Combined Summary

| Decision | Canonical Docs | Playbooks | Total |
|----------|---------------|-----------|-------|
| **Copy** | 3 | 2 | **5** |
| **Adapt** | 4 | 4 | **8** |
| **Omit** | 1 | 5 | **6** |
| **Total** | 8 | 11 | **19** |

---

## Flags for Downstream Tasks

### Flag 1 — Port Priority Order for T-453 (Copy Tasks)

Port in this order to unblock dependent adapt tasks:

1. `communication-standards.md` — referenced in dispatch-standard.md context loading; content agents need it immediately
2. `confidence-calibration.md` — referenced in CORE.md §5.4; used by all agents
3. `escalation-protocol.md` — referenced in CORE.md §5.3 and execute-not-advise.md
4. `dispatch-standard.md` — needed before any IC work begins
5. `engineering.md` — needed before any engineering work begins

### Flag 2 — Adapt Priority Order for T-454 Through T-456

Adapt in this order (dependency chain):

1. `founder-protocol.md` — sets the OS's orientation; every other adapt decision flows from this
2. `response-format.md` — needed before CORE.md writers can finalize the format section
3. `execute-not-advise.md` — referenced in CORE.md; needed early
4. `authority-matrix.md` — referenced in CORE.md §5.1; adapt domains once roster is confirmed
5. `operations.md` — needed before Executive Assistant can run Save Context
6. `strategy.md` — needed before Chief of Staff and Strategy Consultant can operate
7. `patterns.md` — needed for CoS briefing protocol; lower urgency than operations.md
8. `finance.md` — needed only when financial modeling work begins
9. `legal.md` — needed only when legal questions arise

### Flag 3 — operating-principles.md Replacement is Blocked

The Omit decision on `operating-principles.md` means BodhiOS has no canonical principles file until PHILOSOPHY.md exists. T-449 (Write PHILOSOPHY.md and EXPLORATION.md) must complete before this gap can be filled. The CORE.md §8.1 reference to this file should carry a TODO placeholder.

### Flag 4 — Two-Tier Structure Difference in dispatch-standard.md

ScalewerkOS dispatch-standard.md assumes three-tier (C-suite → Manager → IC). BodhiOS uses two-tier (CoS → IC, with some informal review relationships). The standard's mechanics work for both, but the intro paragraph must be updated to explain the BodhiOS structure: "In BodhiOS, the Chief of Staff and senior strategy agents author IC dispatch prompts. There is no formal manager layer. The standard's required sections and quality criteria are identical."

### Flag 5 — marketing.md Omit Does Not Mean Content Agents Have No Guidance

The Marketing Playbook is omitted, but the Content Strategist and Copywriter still need operating guidance. This should come from:
1. Their agent definition files (which will be ported and adapted from Scalewerk's agent definitions)
2. `communication-standards.md` (copy verbatim — universally applicable)
3. A brief content guidance note in their definitions covering BodhiOS-specific content purpose: develop ideas through writing, attract collaborators, document thinking — not generate pipeline

---

*Triage complete. 19 files triaged: 5 Copy, 8 Adapt, 6 Omit.*
*Cross-reference: `core-md-triage.md` (50 sections: 18 Copy, 22 Adapt, 10 Omit, 3 New required)*
*Output: `docs/build-notes/methodology-triage.md`* (originally at `/Users/gebhardt/Claude/Business/Scalewerk/clients/live-bodhi/docs/build-notes/methodology-triage.md` — reference to original Scalewerk source, this is a build note)
