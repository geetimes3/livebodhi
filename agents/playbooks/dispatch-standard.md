# Dispatch Prompt Standard

Universal standard for dispatch prompts authored by senior agents (Chief of Staff, Strategy Consultant) for IC execution. BodhiOS uses a two-tier structure (no formal manager layer) — the Chief of Staff and senior strategy agents author IC dispatch prompts. The standard's required sections and quality criteria are identical to a three-tier system; only the routing changes.

Read this file when dispatched to author an IC dispatch prompt.

---

## 1. Purpose

Senior agents author IC dispatch prompts because they have domain expertise the main session lacks. A Chief of Staff knows what makes a good strategic task. A Strategy Consultant knows which files an IC needs to read. The main session knows which senior agent to route to — the senior agent knows how to brief the IC.

This standard ensures every dispatch prompt is exhaustive enough that a fresh IC instance can execute without asking questions, and consistent enough that the system scales across departments.

---

## 2. Required Sections

Every IC dispatch prompt MUST include these sections in this order. Omitting a section is a quality failure.

### 2.1 Init Block

The Agent Init Protocol — unchanged from current system. This is the identity-loading mechanism.

```
## Init
1. Read your agent definition (this is your identity and additional operating instructions): `agents/{agent-slug}.md`
2. Read shared context: `agents/CLAUDE.md`
3. [Additional context files — listed by the senior agent, specific to this task]
```

**Senior agent responsibility:** Populate item 3 with every file the IC needs. Not "relevant files" — the specific file paths. The senior agent reads these files before listing them and confirms they contain what the IC needs.

### 2.2 Context Block

Why this task exists. What goal it serves. Where it fits in the strategic hierarchy.

```
## Context

**Goal:** [G-{n} title, or "Not linked to a goal"]
**Directive:** [D-{n} title, or "Standalone task"]
**Task:** [T-{n} title, or ad-hoc description]
**Business reason:** [1-2 sentences — why this matters to the project]
**What this unblocks:** [What depends on this task completing]
```

**Senior agent responsibility:** Trace the task back to its directive and goal. If the task is ad-hoc (no strategic hierarchy link), state that explicitly. The IC needs to understand WHY it is doing the work to make good judgment calls during execution.

### 2.3 Task Specification

What the IC must produce. This is the contract between senior agent and IC.

```
## Task

[Imperative description of what to produce. Specific, ordered steps if the task has multiple parts.]

**Scope boundaries:**
- IN scope: [Explicit list of what the IC should do]
- OUT of scope: [Explicit list of what the IC should NOT do — files not to touch, features not to add, areas not to explore]
```

**Senior agent responsibility:** Write this so that two different ICs reading it would produce substantially the same output. If the spec is ambiguous enough that reasonable ICs could diverge, it is not ready to dispatch.

### 2.4 Reference Files

Every file the IC needs to read, with a note on what to find there.

```
## Reference Files

- `/absolute/path/to/file.md` — [What the IC will find here and why it matters for this task]
- `/absolute/path/to/another.md` — [What to look for]
```

**Senior agent responsibility:** Use absolute paths. Read the files yourself before listing them. If a file has moved or been deleted, catch it here — not when the IC fails. Include the IC's own agent definition as the first reference (already in the Init block, but reinforced here for files beyond the init set).

**Rules:**
- Point, don't paraphrase. The senior agent lists files and explains what the IC should extract — the senior agent does NOT copy-paste file contents into the prompt.
- Exception: If a file is very large (500+ lines) and only 10 lines are relevant, quote the relevant lines directly. Otherwise, point to the file and let the IC read it.
- PRDs, playbooks, and domain standards are referenced by path. Task specs and acceptance criteria are written inline (they are specific to this dispatch, not reusable documents).

### 2.5 Acceptance Criteria

How the senior agent will evaluate the output. These must be testable — a yes/no question the senior agent can answer by inspecting the deliverable.

```
## Acceptance Criteria

- [ ] [Testable condition 1 — specific enough that the IC can self-verify before submitting]
- [ ] [Testable condition 2]
- [ ] [Testable condition 3]
```

**Senior agent responsibility:** Write criteria that are falsifiable. "Code works" is not a criterion. "API endpoint returns 200 with body matching the schema at `src/types/upload.ts:15`" is a criterion. The IC will self-check against these before reporting completion.

**Minimum:** 3 acceptance criteria per task. If the task is complex enough to need more, add them. If you cannot write 3, the task may not be well-defined enough to dispatch.

### 2.6 Constraints

What the IC must NOT do. Guardrails that prevent scope creep, quality failures, or cross-domain violations.

```
## Constraints

- Do NOT modify files outside: [list of allowed files/directories]
- Do NOT add dependencies without flagging to senior agent
- [Domain-specific constraints — see Department Addenda below]
```

**Senior agent responsibility:** Think about what could go wrong. What has gone wrong with similar tasks before? Check the IC's Learned Behaviors section for past corrections — add constraints that prevent repeats.

### 2.7 Output Format

What the deliverable looks like. Where it goes. How the IC reports completion.

```
## Output

**Deliverable:** [What the IC produces — code files, a document, a report, etc.]
**Location:** [File paths for created/modified files]
**Reporting:** Send your complete deliverable to [Reviewer name or team-lead] via SendMessage. Include: what was done, files modified, and any deviations from the spec with rationale.
```

**Senior agent responsibility:** Be explicit about SendMessage routing. If the task is in a reviewed team, the IC sends to the Reviewer. If unreviewed, the IC sends to team-lead. Never leave the IC guessing who receives the output.

---

## 3. Context Loading Requirements by Work Type

Different work types need different context. Senior agents use this table to determine which files to include in the Init and Reference Files sections.

### 3.1 Code Tasks (Engineering)

| Always Include | When Applicable |
|---------------|-----------------|
| `agents/{ic-slug}.md` | PRD if the task is part of a product build |
| `agents/CLAUDE.md` | `agents/playbooks/engineering.md` for TDD, debugging, git patterns |
| Relevant source files (with line numbers if targeting specific code) | `package.json` or equivalent for dependency context |
| Test files for the module being changed | Database schema file if touching data layer |
| Task spec file (`claude/active/tasks/T-{n}.md`) if it exists | Related API contracts or type definitions |

### 3.2 Content Tasks

| Always Include | When Applicable |
|---------------|-----------------|
| `agents/{ic-slug}.md` | Exemplar content (past posts/articles the founder approved) |
| `agents/CLAUDE.md` | Audience and positioning context if it exists |
| `docs/methodology/canonical/communication-standards.md` (anti-AI standard) | Research files for the topic |

### 3.3 Strategy and Research Tasks

| Always Include | When Applicable |
|---------------|-----------------|
| `agents/{ic-slug}.md` | Decision the research informs (stated explicitly) |
| `agents/CLAUDE.md` | Evaluation criteria and output format |
| Starting-point references or known constraints | Prior exploration notes |

### 3.4 Financial Tasks

| Always Include | When Applicable |
|---------------|-----------------|
| `agents/{ic-slug}.md` | Engagement/contract files for financial modeling |
| `agents/CLAUDE.md` | Prior period financials for comparison |
| Financial data sources | Budget files for variance analysis |

### 3.5 Legal Tasks

| Always Include | When Applicable |
|---------------|-----------------|
| `agents/{ic-slug}.md` | Contract drafts or terms under review |
| `agents/CLAUDE.md` | Regulatory references relevant to the task |

### 3.6 Operations/Administrative Tasks

| Always Include | When Applicable |
|---------------|-----------------|
| `agents/{ic-slug}.md` | Relevant protocol definitions (Save Context, etc.) |
| `agents/CLAUDE.md` | Template files for standardized outputs |
| Process documentation for the cadence being executed | Prior period outputs for consistency |

---

## 4. Quality Checklist (Senior Agent Self-Verification)

Before returning the dispatch prompt to the main session, the senior agent verifies every item. A prompt that fails any item is not ready to dispatch.

- [ ] **Init Protocol complete** — agent definition path, `agents/CLAUDE.md`, and all task-specific files listed
- [ ] **Context traces to strategic hierarchy** — goal, directive, and task IDs included (or explicitly marked as ad-hoc)
- [ ] **Task spec is unambiguous** — two ICs reading it would produce substantially the same output
- [ ] **Scope boundaries explicit** — IN scope and OUT of scope both stated
- [ ] **Reference files use absolute paths** — and the senior agent has verified each file exists and contains what the IC needs
- [ ] **Acceptance criteria are testable** — each is a yes/no question answerable by inspecting the deliverable
- [ ] **Minimum 3 acceptance criteria**
- [ ] **Constraints address known failure modes** — checked IC's Learned Behaviors for past corrections
- [ ] **Output routing specified** — IC knows who receives the deliverable (Reviewer or team-lead) and via what mechanism (SendMessage)
- [ ] **Anti-AI standard referenced** — for any task producing written content (not just marketing — includes proposals, documentation, communications)
- [ ] **SendMessage instruction explicit** — "Your SendMessage to [recipient] must include the COMPLETE OUTPUT TEXT — not a description of what you produced"
- [ ] **No paraphrased context** — files are pointed to, not summarized into the prompt (exception: small relevant excerpts from large files)

---

## 5. Anti-Patterns (What Makes a Bad Dispatch Prompt)

### 5.1 The Vague Handwave

**Bad:**
```
## Task
Write a LinkedIn post about AI for law firms.
```

**Why it fails:** No angle, no target audience, no length, no voice reference, no exemplar. The IC will produce generic content that fails anti-AI review.

**Good (senior-agent-authored):**
```
## Task
Write a LinkedIn post. Angle: "The real reason law firm AI pilots fail — it's not the technology." POV: Most pilots fail because they automate the wrong workflow (the visible one, not the painful one). 150-200 words. Open with a hook. End with a genuine question. Voice: texting a friend who is a managing partner.
```

### 5.2 The Context-Free Launch

**Bad:**
```
## Init
1. Read agents/software-engineer.md
2. Read agents/CLAUDE.md

## Task
Build the document upload endpoint.
```

**Why it fails:** No API shape, no storage location, no validation rules, no test requirements, no schema reference. The IC must guess at every design decision.

### 5.3 The Kitchen Sink

**Bad:**
```
## Reference Files
- Read all files in src/
- Check the PRD
- Look at the database
```

**Why it fails:** "All files in src/" is not a reference — it is an invitation to burn context window. "Check the PRD" doesn't name a file path. "Look at the database" doesn't say which schema or table.

### 5.4 The Untestable Criterion

**Bad:**
```
## Acceptance Criteria
- [ ] Code works
- [ ] Tests pass
- [ ] Looks good
```

**Why it fails:** "Code works" is not testable without knowing what "works" means. "Looks good" is subjective. Compare to: "API returns 200 with body matching `UploadResponse` schema at `src/types/upload.ts:15`."

### 5.5 The Missing Routing

**Bad:**
```
## Output
Return your results when done.
```

**Why it fails:** Return to whom? Via what mechanism? The IC finishes work and its output disappears into the void because it didn't use SendMessage. This has been a recurring failure mode.

---

## 6. Department-Specific Addenda

Each department has additional requirements beyond the universal standard. Senior agents include these department-specific items in addition to (not instead of) the universal sections.

### 6.1 Engineering

**Additional Init files:**
- `agents/playbooks/engineering.md` — for TDD, debugging, git, code review standards

**Additional Constraints (always include for code tasks):**
- "Follow TDD: write the failing test BEFORE the implementation code"
- "Do NOT modify files outside: [explicit list]"
- "Cap at 5 file changes per task — if more are needed, flag for task splitting"

**Additional Acceptance Criteria patterns:**
- Tests pass (specify: unit, integration, or both)
- No TypeScript errors (`npx tsc --noEmit` passes)
- Linter passes (if configured)

### 6.2 Content

**Additional Init files:**
- `docs/methodology/canonical/communication-standards.md` — MANDATORY for all content tasks

**Additional Constraints:**
- "Zero banned words from communication-standards.md"
- "No triple-adjective lists, no symmetrical bullets, no 3-point-everything"

**Additional Acceptance Criteria patterns:**
- Passes anti-AI checklist (zero banned words, varied structure)
- Voice matches the founder's tone (direct, conversational, specific)
- Includes real numbers, named workflows, or specific examples

### 6.3 Strategy and Research

**Additional Constraints:**
- "Scores and evaluations must cite sources — no unsourced claims"

### 6.4 Financial

**Additional Constraints:**
- "All amounts must reconcile to source documents"
- "Never use floating point for money"

**Additional Acceptance Criteria patterns:**
- Reconciliation balances (zero unexplained differences)
- Financial data ties to source

### 6.5 Legal

**Additional Constraints:**
- "Do not provide legal advice — flag legal conclusions for review"
- "Reference specific statutes, regulations, or case law — no general statements"

---

## 7. Meta-Dispatch Template

This is the template the main session uses to dispatch TO senior agents for prompt authoring.

```
## Init
1. Read your agent definition (this is your identity and additional operating instructions): `agents/{senior-agent-slug}.md`
2. Read shared context: `agents/CLAUDE.md`
3. Read the dispatch prompt standard: `agents/playbooks/dispatch-standard.md`
4. Read the task specification: `claude/active/tasks/[path-to-task-file]`
5. Read the parent directive: `claude/active/directives/[path-to-directive-file]`
6. [Additional context files relevant to this specific task]

## Task

Author a dispatch prompt for [IC role] to execute task T-{n}: "[task title]".

Follow the Universal Dispatch Prompt Standard in `agents/playbooks/dispatch-standard.md`. Your prompt must pass all items on the Quality Checklist (Section 4 of the standard).

Read the relevant source files, playbooks, and IC agent definition before writing the prompt. The prompt must reflect current codebase/domain state — not assumptions.

## Output

Send the COMPLETE dispatch prompt text to team-lead via SendMessage. The prompt will be passed verbatim to the IC — it must be self-contained and ready to execute.

Do NOT send a summary of what the prompt contains. Send the actual prompt text.
```
