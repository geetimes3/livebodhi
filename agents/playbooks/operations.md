# Operations Playbook

Shared process reference for BodhiOS operations agents (Executive Assistant, Operations Manager).

Read this file during initialization before starting operations work.

---

## 1. Save Context Protocol

> **HARD GATE: Every step in this protocol is MANDATORY. Execute ALL steps, EVERY time. No exceptions.**
>
> - No step may be skipped, deferred, or marked "not required"
> - No rationale justifies omitting a step ("short session", "no transcript needed", "nothing important happened")
> - If a step genuinely cannot be completed (e.g., git push fails due to network), flag it as BLOCKED with the specific reason — do NOT silently skip it
> - Silently skipping a step is a protocol violation

**Purpose:** Every save produces retrieval-ready context AND behavioral learnings. Saving context exists to make future sessions smarter, not to fill a filing cabinet.

Full workflow for saving session context, extracting learnings, committing changes, pushing to GitHub, and confirming completion. Thirteen steps total.

### Step 0: Detect Context

Confirm working directory context:

| Working Directory Contains | Context | Sessions Path | Facts File | Priorities File |
|---------------------------|---------|---------------|------------|-----------------|
| `/livebodhi/` or `/BodhiOS/` | BodhiOS | `/Users/gebhardt/Claude/Business/livebodhi/claude/memory/conversations/` | `/Users/gebhardt/Claude/Business/livebodhi/claude/memory/FACTS.md` | `/Users/gebhardt/Claude/Business/livebodhi/claude/active/PRIORITIES.md` |

Set these variables for use in subsequent steps:
- `CONTEXT_NAME` — "BodhiOS"
- `SESSIONS_PATH` — path to conversations folder
- `FACTS_PATH` — path to FACTS.md
- `PRIORITIES_PATH` — path to PRIORITIES.md

### Step 1: Analyze Conversation

Review the entire conversation and extract:

**A. Category and Topic (for summary file)**

Select the single best-fit category:

| Category | Use When |
|----------|----------|
| `Exploration` | Business direction research, vertical evaluation, idea investigation |
| `Research` | Market research, competitor analysis, specific topic investigation |
| `Decision` | A choice was made or logged — what was decided and why |
| `Strategy` | Philosophy development, direction-setting, business model thinking |
| `Coach` | Founder mindset, clarity, energy, leadership, processing uncertainty |
| `Operations` | System maintenance, context saving, protocol updates, admin |

**Topic Naming** — Create a concise, descriptive name (3-6 words) that captures the core subject and optimizes for future searchability.

**B. Decisions Made** — Extract all decisions with: what was decided, rationale, alternatives considered, implications.

**C. Facts to Remember** — Identify important facts that should persist: new information about the founder/Live Bodhi, key decisions with dates, active commitments.

**D. Learning Signals** — While reviewing, flag these for Step 5:

- Moments where the founder corrected, rewrote, or redirected the system's output
- Explicit directives ("don't do X", "always do Y", "that's wrong")
- Abandoned or redone outputs
- Tone or approach shifts mid-session
- New exploration directions, commitments, decisions, or preferences
- Priority changes (completed items, new priorities, shifted focus)
- System repeatedly failed to follow its own rules (potential CORE.md fix — high bar)
- Recurring questions the founder asks across sessions (cross-session pattern)

### Step 2: Ensure Directories Exist

```bash
mkdir -p /Users/gebhardt/Claude/Business/livebodhi/claude/memory/conversations
mkdir -p /Users/gebhardt/Claude/Business/livebodhi/claude/memory/transcripts
```

### Step 3: Save Conversation Summary

Write to: `[SESSIONS_PATH]/[YYYY-MM-DD]_[topic-slug].md`

Where `[topic-slug]` is the topic converted to lowercase with hyphens (e.g., "Medspa Vertical Research" → "medspa-vertical-research").

Template:

```markdown
# [Category] - [Topic]

**Saved:** YYYY-MM-DD

---

## Executive Summary

[2-3 sentences describing what was accomplished, decided, or discussed in this session.]

## Background & Context

[Brief context for why this conversation happened. What problem was being solved? What was the starting point?]

## Key Topics Discussed

### [Topic 1]
- Key point
- Key point

### [Topic 2]
- Key point
- Key point

## Decisions Made

1. **Decision:** [What was decided]
   - **Rationale:** [Why this choice]
   - **Alternatives considered:** [What else was on the table]
   - **Implications:** [What this means going forward]

## Action Items

- [ ] **Owner:** Action item description

## Session Learnings

[Populated in Step 5h]

## Open Questions & Future Considerations

1. [Unresolved question or consideration for future sessions]

## Key Quotes & Specifics

[Important numbers, dates, names, or verbatim decisions that should be preserved exactly]

## Related Context

### Files Referenced
- `path/to/file.md` - Description

### Related Conversations
- [Link or reference to related session]

---

*Context saved from BodhiOS session*
```

### Step 4: Save Cleaned Transcript (MANDATORY — NEVER SKIP — HARD GATE)

> **VIOLATION if skipped. The Cleaned Transcript is MANDATORY for EVERY Save Context execution. A Save Context without a transcript file is INCOMPLETE and INVALID.**

Save a cleaned version of the session transcript for future pattern analysis. The summary is a structured document for humans; the transcript is the raw conversational thread for machines.

**Write to:** `/Users/gebhardt/Claude/Business/livebodhi/claude/memory/transcripts/[YYYY-MM-DD]_[topic-slug].md`

Use the same date and topic-slug as the conversation summary.

**Content rules — include only:**
- Human messages (founder's messages, verbatim)
- Assistant responses (the system's final responses, verbatim)

**Strip all of the following:**
- Tool calls and tool outputs (Read, Write, Edit, Bash, Grep, Glob, Agent, etc.)
- System messages and system reminders (`<system-reminder>` blocks)
- MCP server instructions
- Context injection blocks (`<env>`, `<claudeMd>`, etc.)
- Internal agent-to-agent messages (SendMessage tool calls)
- Task tracking calls (TaskCreate, TaskUpdate, TaskList)
- Team management calls (TeamCreate, TeamDelete)

**Format:**

```markdown
# Transcript: [Topic]

**Date:** YYYY-MM-DD
**Category:** [Category from Step 1A]

---

**Human:**
[Founder's message, verbatim]

---

**Assistant:**
[System's response, verbatim — text output only, no tool calls]

---

[Repeat for each exchange]
```

**Rules:**
- Preserve the conversational order
- Include short human messages ("yes", "do it", "looks good") — these carry signal about the founder's preferences
- If an assistant response was primarily tool calls with minimal text output, include only the text portions. If no text output at all, write `[Tool execution only — no text response]`
- Do not edit, summarize, or paraphrase. The transcript is a verbatim record.
- If the session transcript is not available (e.g., running from git artifacts only), still create the transcript file with the header and body: `[Transcript not available — session content inferred from conversation analysis]`. Do NOT skip this step.
- **VIOLATION CHECK:** Before proceeding to Step 5, confirm you have written a file to `claude/memory/transcripts/`. If not, STOP and write it now.

### Step 5: Extract Learnings

Scan the conversation using the signals flagged in Step 1D.

**Read baseline files** before extracting (needed for staleness detection):
```
[FACTS_PATH]
/Users/gebhardt/Claude/Business/livebodhi/claude/memory/BEHAVIORS.md
[PRIORITIES_PATH]
```

#### 5a. Implicit Corrections

Scan for moments where the founder corrected the system without saying "do it differently."

**What to look for:**
- Rewrites: founder rephrased or rewrote system output
- Redos: a response was abandoned and a different approach was taken
- Tone shifts: founder pushed toward a different register
- Structural changes: founder reorganized, reformatted, or restructured output
- Silent deletions: founder removed sections or details the system included

**For each implicit correction found:**
```markdown
- [Proposed - YYYY-MM-DD] [What the system did] -> [What the founder changed it to]. Evidence: [specific quote or description].
```

#### 5b. Explicit Corrections

Scan for direct instructions from the founder about system behavior.

**What to look for:**
- Direct negatives: "don't do X", "stop doing Y", "never Z"
- Direct positives: "always do X", "I prefer Y", "use Z format"
- Error callouts: "that's wrong", "this is incorrect", "not what I asked for"
- Preference statements: "I like this better", "do it like this from now on"

**For each explicit correction found:**
```markdown
- [Confirmed - YYYY-MM-DD] [The directive, in founder's words or faithful paraphrase]. Evidence: [exact quote].
```

#### 5c. Fact Extraction

Identify new facts that should persist across sessions. Cross-reference against existing FACTS.md to avoid duplicates.

**What to look for:**
- New exploration directions opened or closed
- Decisions made with dates
- Commitments made (to self or others, with deadlines)
- Working preferences or tool choices
- Hypotheses formed or tested
- Energy signals: what energized or drained the founder

**For each new fact:**
```markdown
- [Auto-captured YYYY-MM-DD] [The fact, concise and verifiable]
```

**For stale facts (existing fact contradicted by session content):**
```markdown
- [Stale - YYYY-MM-DD] Current: "[existing fact text]" -> Session evidence: "[what contradicts it]"
```

#### 5d. Priority Changes

Identify shifts in priorities visible in the session.

**What to look for:**
- Items completed during this session
- New priorities that emerged
- Items blocked or unblocked
- Focus shifts ("let's put X on hold and do Y instead")
- Status changes on existing exploration threads or projects

**For each priority change:**
```markdown
- [Priority - YYYY-MM-DD] [Action: completed/added/blocked/unblocked/shifted] — [Item name]: [details]
```

#### 5e. Systemic Failures (CORE.md target — high bar)

Scan for patterns where the system repeatedly failed to follow its own operating rules. A single mistake is a correction (5a/5b), not a systemic failure.

**What to look for:**
- Delegation was skipped 3+ times in one session despite delegation instructions
- A protocol step was violated repeatedly across multiple exchanges
- An instruction in CORE.md clearly failed to prevent the failure pattern

**For each systemic failure found:**
```markdown
- [Systemic - YYYY-MM-DD] [What failed] — [How many times] — [Proposed CORE.md fix]. Evidence: [description].
```

**Only propose CORE.md changes when the failure is clear, repeated, and the existing instruction was insufficient.**

**MANDATORY — HARD GATE:** If zero systemic failures detected, MUST write "None detected — [brief description of what was evaluated]." Silent omission is a protocol violation.

#### 5f. Cross-Session Patterns + Pattern Store Update

Read 2-3 most recent files in `claude/memory/conversations/` before this step. Look for:
- Questions the founder asks in multiple sessions suggesting a persistent gap in context
- Mistakes the system made that appear in prior conversation logs
- Emerging themes suggesting a new protocol, fact, or behavioral standard is needed

**For each pattern found:**
```markdown
- [Pattern - YYYY-MM-DD] [What recurs] — [Sessions where seen] — [Proposed fix and target file].
  → PATTERNS.md: [Created P-N / Updated P-N / Skipped (at cap) / No change]
```

**After identifying patterns, update `claude/active/PATTERNS.md`:**

1. Read the current PATTERNS.md file
2. For each pattern found in this step:
   a. If it matches an existing active pattern: add a new evidence line with today's date. Update `Last Evidence` date.
   b. If it's a new pattern and active count is under 7: create a new entry. Assign next sequential P-N ID. Status: Watching.
   c. If it's a new pattern but active count is at 7: note as "Skipped (at cap)" and include in the 5h compilation.
3. Check all existing active patterns: if any have no new evidence for 14+ days, mark as Resolved and move to the Resolved section.
4. Update the "Last Updated" date on PATTERNS.md.

**Escalation check:**
- 3+ evidence points → status becomes Escalated
- 7+ days persistence (First Detected to today) → status becomes Escalated
- Pattern contradicts a P0 goal → status becomes Escalated immediately (even with 1 evidence point)

**MANDATORY — HARD GATE:** If zero cross-session patterns detected, MUST write "None detected — [brief description of conversations scanned and what was compared]." Silent omission is a protocol violation. Still perform PATTERNS.md maintenance even if no new patterns detected.

#### 5g. Staleness Detection

Cross-reference FACTS.md, PRIORITIES.md, and BEHAVIORS.md against session content.

**FACTS.md staleness checks:**
- Does any session content contradict an existing fact?
- Are any "Active Commitments" now resolved or abandoned?
- Are any exploration statuses outdated based on this session?

**PRIORITIES.md staleness checks:**
- Are any items marked "this week" or "next two weeks" from 2+ weeks ago?
- Are any items in "Active" that were completed in this session?
- Are any "Decisions Needed" that were resolved in this session?

**BEHAVIORS.md staleness checks:**
- Did the founder give a correction that contradicts an existing reinforcement?
- Did the system violate an existing behavioral standard?

**For each stale item:**
```markdown
- [Stale - YYYY-MM-DD] [File]: Current: "[existing content]" → Session evidence: "[what contradicts it]"
```

#### 5h. Compile Learning Summary

Assemble all findings from 5a-5g into a structured summary:

```markdown
## Session Learnings

### Corrections Found
**Implicit (system inferred):**
- [Each implicit correction from 5a, or "None detected"]

**Explicit (founder directed):**
- [Each explicit correction from 5b, or "None detected"]

### Facts Extracted
- [Each new fact from 5c, or "None extracted"]

### Stale State Detected
- [Each stale item from 5g, or "None detected"]

### Priority Changes
- [Each priority change from 5d, or "None detected"]

### Systemic Failures (CORE.md — high bar)
- [Each systemic failure from 5e, or "None detected — [what was evaluated]"]

### Cross-Session Patterns
- [Each pattern from 5f, or "None detected / Insufficient history"]
```

**If no learnings found across all sub-steps:** Write "No learnings extracted — session was consistent with current institutional memory." and proceed to Step 6.

### Step 6: Update FACTS.md (if applicable)

Read `[FACTS_PATH]` and apply the fact extraction from Step 5c.

**For new facts (from Step 5c):**
- Add with `[Auto-captured YYYY-MM-DD]` tag to the appropriate section
- Key decisions with dates go to "Decisions Made" section
- New commitments go to "Active Commitments" section
- Other information goes to the matching section (About Founder, About Live Bodhi, Working Preferences)

**For stale facts (from Step 5c):**
- Flag stale facts but do not remove them automatically
- Add a note: `[Stale? YYYY-MM-DD — see session: topic-slug]` next to the stale entry

**Format for decisions:**
```markdown
- **YYYY-MM-DD:** [Decision description]
```

**Format for auto-captured facts:**
```markdown
- [Auto-captured YYYY-MM-DD] [Fact description]
```

**Rules:**
- Only add genuinely NEW and IMPORTANT facts
- Don't duplicate existing facts — cross-reference before adding
- Date-stamp all decisions
- Keep facts concise and actionable

### Step 7: Update PRIORITIES.md (if applicable)

Read `[PRIORITIES_PATH]` and update if the conversation involved completing a priority, adding a new priority, blocking/unblocking, or changing project status.

**For completed items:**
- Move from "Active" to "Recently Completed" section
- Add completion date

**For new priorities:**
- Add to appropriate section (Active, Blocked, Exploration)
- Include status and checklist items

**For status changes:**
- Update the item's status and checklist
- Add blockers with reason if blocked

**Always:**
- Update "Last Updated" date at top of file

### Step 8: Update BEHAVIORS.md and CORE.md (if applicable)

Apply corrections from Step 5a (implicit) and Step 5b (explicit) to `/Users/gebhardt/Claude/Business/livebodhi/claude/memory/BEHAVIORS.md`.

**For explicit corrections (Step 5b):**
- Add to the "Corrections (Stop Doing)" section with `[Confirmed - YYYY-MM-DD]` tag

**For implicit corrections (Step 5a):**
- Add to the "Corrections (Stop Doing)" section with `[Proposed - YYYY-MM-DD]` tag

**For reinforcements (things that worked well):**
- Add to the "Reinforcements (Keep Doing)" section, no tag needed

**For systemic failures (Step 5e) — CORE.md target:**

Do NOT apply CORE.md changes automatically. Present proposed changes in Step 12 for the founder's explicit approval, then apply only what is approved.

**MANDATORY CHECKPOINT (HARD GATE):** Before proceeding to Step 9, verify: Did Steps 5a/5b identify any corrections?
- If YES and BEHAVIORS.md WAS updated: continue to Step 9
- If YES and BEHAVIORS.md WAS NOT updated: document why explicitly under "Session Learnings." Silent skipping is a protocol violation.
- If NO corrections found: document explicitly: "None detected — [what was evaluated]." Silent omission is a protocol violation.

### Step 9: Commit Session Work

Before writing the commit message, run these commands to enumerate what actually changed:

```bash
git diff --staged --stat
git diff --staged
```

Use the output — not memory — to populate the commit message body.

```bash
git add -A
git commit -m "$(cat <<'EOF'
docs: Save [Topic] conversation

## Summary

- [Bullet 1: what was done this session]
- [Bullet 2: what was done this session]

## Files Changed

**New:**
- `[path]` — [one-line description]

**Modified:**
- `[path]` — [one-line description]

## Context

[Why these changes were made: what the founder asked for, what was explored, what decisions were captured.]

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
EOF
)"
```

**Rules:**
- Run `git diff --staged --stat` and `git diff --staged` before writing the commit message — base the body on actual diff output, not memory
- Subject line uses conventional prefix (`docs:`, `feat:`, `fix:`, `chore:`) followed by a short summary
- Body includes all three sections: Summary, Files Changed, Context
- List every file in the diff under Files Changed — do not omit files or consolidate with vague descriptions
- **ALL session artifacts must be included.** Run `git status` before staging to identify ALL untracked and modified files produced during the session — not just the conversation log and transcript
- If no changes to commit (clean working tree), skip to Step 12

### Step 10: Push to GitHub

```bash
git push origin HEAD
```

**If on main branch:** Create a feature branch first:
```bash
git checkout -b context/[topic-slug]
git push -u origin context/[topic-slug]
```

### Step 11: Create Pull Request

```bash
gh pr create --title "docs: Save [Topic] conversation" --body "$(cat <<'EOF'
## Summary

- **Context:** BodhiOS
- **Category:** [Category]
- **Topic:** [Topic]

## Changes

- Session summary saved to `claude/memory/conversations/[filename]`
- Cleaned transcript saved to `claude/memory/transcripts/[filename]`
- FACTS.md: [updated/unchanged]
- PRIORITIES.md: [updated/unchanged]
- BEHAVIORS.md: [updated/unchanged]

## Session Highlights

[2-3 bullet points summarizing what was accomplished]

## Learnings Extracted

[Brief summary of corrections, facts, and priority changes captured — or "None"]
EOF
)"
```

**Rules:**
- If already on a feature branch with an open PR, skip PR creation
- If PR creation fails, report the error but continue

### Step 12: Confirm to User

Report:
1. **Context detected:** BodhiOS
2. **Summary file path** and topic
3. **Transcript file path** — MUST always be present
4. **FACTS.md:** Updated or unchanged (count of additions/updates)
5. **PRIORITIES.md:** Updated or unchanged (count of changes)
6. **BEHAVIORS.md:** Updated or unchanged (count of corrections/reinforcements)
7. **Git:** Commit hash, branch, and PR URL (if created)
8. **Learning summary** — present the compiled output from Step 5h

This summary lets the founder validate the learning extraction is catching the right signals. If implicit corrections are wrong, the founder can reject them. CORE.md changes require explicit approval before being applied.

### Step 13: Present Final Output to Founder (MANDATORY)

> **This step is MANDATORY. Every Save Context execution MUST end with this output. No exceptions.**

After all steps complete, present this exact format:

```markdown
## Save Context — Complete

| Artifact | Path |
|----------|------|
| **Conversation Log** | `claude/memory/conversations/YYYY-MM-DD_topic-slug.md` |
| **Cleaned Transcript** | `claude/memory/transcripts/YYYY-MM-DD_topic-slug.md` |

### Session Context
[2-3 sentences: what was worked on, what was accomplished, current state]

### Learnings
- [Behavioral corrections discovered]
- [Process improvements identified]
- [Facts learned about the founder/Live Bodhi]
- [What worked well / what didn't]
```

**Rules for Step 13:**
- Paths must be absolute (starting with `/Users/gebhardt/...`) or repo-relative
- Session Context must be specific to this session — not generic
- Learnings must list actual findings. If no learnings extracted, write "None extracted — session was consistent with current institutional memory"
- This is the founder's receipt of what was saved

---

## 2. Priority Management Protocol

Manage the BodhiOS priorities file at `/Users/gebhardt/Claude/Business/livebodhi/claude/active/PRIORITIES.md`.

### Commands

| Command | Action |
|---------|--------|
| `complete [item]` | Move item from Active to Recently Completed |
| `add [item] to [section]` | Add new item to specified section |
| `block [item] reason:[text]` | Move item to Blocked with reason |
| `unblock [item]` | Move item from Blocked to Active |
| `move [item] to [section]` | Move item between sections |

### Sections

| Section | Purpose |
|---------|---------|
| Recently Completed | Items finished in the last week |
| Active Explorations | Directions currently under investigation |
| Active Projects | Other work currently in progress |
| Blocked | Waiting on an external input, decision, or dependency |
| Decisions Needed | Choices requiring the founder's attention |
| Backlog | Future work, not yet started |

### Workflow

1. **Read Current State** — Read PRIORITIES.md to understand current state
2. **Parse Request** — Determine which operation and what changes to apply
3. **Make Updates** — Apply changes while maintaining consistent markdown formatting and date stamps
4. **Update Timestamp** — Always update "Last Updated" date:
   ```markdown
   **Last Updated:** YYYY-MM-DD (Brief description of change)
   ```
5. **Confirm Changes** — Report what was changed, current state of affected items, any related items that might need attention

### Format Reference

**Active Exploration:**
```markdown
### [Exploration Name]
**Status:** [Status description]
**Hypothesis:** [What's being tested]

- [ ] Key Question: [Question 1]
- [ ] Key Question: [Question 2]
```

**Blocked Item:**
```markdown
### [Item Name]
**Blocker:** [What's blocking it]
**Revisit when:** [Specific condition]
```

**Recently Completed:**
```markdown
### [Item Name]
**Completed:** YYYY-MM-DD

[Brief description of what was accomplished or decided]
```

### Rules

- Preserve existing content structure
- Don't remove items without explicit founder request
- Add completion dates when marking complete
- Add blocker descriptions when blocking
- When closing an exploration thread, note the outcome: Committed / Parked / Killed

---

## 3. Fact Management Protocol

Manage persistent facts at `/Users/gebhardt/Claude/Business/livebodhi/claude/memory/FACTS.md`.

### Purpose

FACTS.md stores information that should persist across sessions: key facts about the founder and Live Bodhi, working preferences, important decisions with dates, active commitments, exploration history.

### Sections

| Section | What to Add |
|---------|-------------|
| About the Founder | Personal context, background, relevant experience, energy patterns |
| About Live Bodhi | Company facts, current stage, exploration history summary |
| Working Preferences | How the founder likes to work |
| Decisions Made | Key decisions with dates and context |
| Active Commitments | Current promises to self or others |
| Exploration Outcomes | Directions investigated, what was learned, what was decided |

### Workflow

1. **Read Current State** — Read FACTS.md to see existing facts
2. **Determine Fact Category:**
   - About the founder personally? → About the Founder
   - About the business direction? → About Live Bodhi
   - A preference for how to work? → Working Preferences
   - A decision that was made? → Decisions Made (with date)
   - An ongoing commitment? → Active Commitments
   - An exploration concluded? → Exploration Outcomes
3. **Check for Duplicates** — If it's an update to an existing fact, modify rather than duplicate
4. **Add the Fact**
5. **Confirm to Founder** — Report what was added, which section, any related facts that might need updating

### Format Rules

- Keep facts concise and actionable
- Always date-stamp decisions: `**YYYY-MM-DD:**`
- Use bullet points, not paragraphs
- Preserve the "Update this file when..." note at the bottom

### Anti-Patterns

Do NOT add:
- Temporary state (use PRIORITIES.md instead)
- Task lists (use PRIORITIES.md instead)
- Conversation summaries (use conversations/ folder instead)
- Speculation or assumptions (only confirmed facts)

---

## 4. Decision Journaling Protocol

The Executive Assistant captures decisions in `claude/knowledge/DECISIONS.md`. This is a separate concern from FACTS.md — DECISIONS.md is the full record of choices made and their reasoning; FACTS.md summarizes key decisions for quick retrieval.

### When to Log

The main session (or the founder directly) triggers decision logging with: "log decision", "record decision", "journal this choice", or "log this choice."

Before the EA writes anything, the main session confirms these four fields with the founder:

1. **What was decided?** — A clear statement of the outcome
2. **What alternatives were considered?** — At least two options; if the founder only considered one, surface the unconsidered alternatives
3. **Why this choice?** — The reasoning chain, not just "it felt right" — what specific factors tipped the balance
4. **Under what conditions should this be revisited?** — Every decision has assumptions; name them

If any field is unclear, the main session asks before delegating. Do not delegate with gaps — a journal entry must be complete enough that a future session can reconstruct the reasoning.

### Entry Format

The EA writes entries to `claude/knowledge/DECISIONS.md` using this format:

```markdown
## YYYY-MM-DD — [Decision Title]

**Context:** [What prompted this decision — the situation, constraints, and pressures at the time]

**Decision:** [Clear statement of what was decided]

**Alternatives considered:**
- [Option A]: [Why it was rejected]
- [Option B]: [Why it was rejected]

**Rationale:** [The reasoning chain — specific factors that tipped the balance]

**Revisit conditions:** [Under what circumstances this should be reconsidered — name the assumptions]

**Linked explorations:** [References to relevant EXPLORATIONS.md entries, if applicable]
```

### Indexing and CoS Use

The Chief of Staff reads recent DECISIONS.md entries during the session briefing. Decisions feed the Decision Coherence pattern category — the CoS flags when the founder pursues a direction that contradicts a logged decision. This is the primary purpose of the journal: creating accountability to prior choices, not a bureaucratic record.

### EA Quality Check Before Writing

Before writing a decision entry, verify:
- [ ] Decision is stated as a specific action, not a vague intention
- [ ] At least two alternatives are named (not just one)
- [ ] Rationale names specific factors, not just "it felt right"
- [ ] Revisit conditions are specific enough to evaluate later — not "if things change"
- [ ] If the decision is directional (which exploration to pursue), the Linked Explorations field is populated

If any check fails, send a clarifying message to the main session before writing.

---

## 5. CLAUDE.md Management

Protocol for auditing, assessing, and improving CLAUDE.md files within the BodhiOS context.

### When to Use

- Founder asks to audit, check, update, or improve CLAUDE.md files
- After significant changes to workflow or agent roster
- Founder mentions "CLAUDE.md maintenance"

### Phase 1: Discovery

Find all CLAUDE.md files:
```bash
find /Users/gebhardt/Claude/Business/livebodhi -name "CLAUDE.md" 2>/dev/null
```

### Phase 2: Quality Assessment

| Criterion | Weight | Check |
|-----------|--------|-------|
| Commands/workflows | High | Build/test/deploy commands present? |
| Architecture clarity | High | OS understands current structure? |
| Non-obvious patterns | Medium | Gotchas documented? |
| Conciseness | Medium | No verbose or obvious info? |
| Currency | High | Reflects current state? |
| Actionability | High | Instructions executable? |

Scores: A (90-100), B (70-89), C (50-69), D (30-49), F (0-29)

### Phase 3-5

**Phase 3:** Output the quality report BEFORE making any updates. Present scores, findings, and recommendations.

**Phase 4:** Propose targeted additions only. Keep minimal. Show diffs for each proposed change.

**Phase 5 — Apply with Approval:**

**Interactive mode:** Ask founder confirmation before editing. Preserve existing structure.

**Subagent mode:** Include the full proposed diff in your response but do NOT apply edits without explicit approval.

---

## 6. Session Debrief Protocol

**Retired as a standalone protocol.** Session Debrief functionality is fully integrated into the Save Context Protocol (Section 1, Steps 5e-5g and Step 8).

Trigger phrases "debrief session", "extract learnings", and "what should we learn from this session" all route to the **Executive Assistant** executing the **Save Context Protocol**.

The Save Context Protocol covers all debrief categories:
- Corrections (implicit and explicit) — Steps 5a-5b
- Facts extracted — Step 5c
- Priority changes — Step 5d
- Systemic failures (CORE.md target) — Step 5e
- Cross-session patterns — Step 5f
- Staleness detection — Step 5g

No separate debrief workflow is needed.

---

## Task-Type Patterns

_Patterns will be populated as the inline review system identifies corrections and reinforcements that apply across multiple agents. When the same correction appears in 3+ agent interactions, it is promoted here._
