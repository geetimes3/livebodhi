# BodhiOS Deployment Milestone Checklist

**Client:** Live Bodhi
**Engagement:** First Client OS Replication
**Template version:** 1.0 — reusable for future client OS deployments

---

## How to Use This Checklist

Work through sections in order. Each item has a stated completion condition — the observable state that confirms the item is done. Do not mark an item complete based on intent or partial progress. Mark it complete when the condition is verifiably met.

Effort buckets: **S** = under 2 hours, **M** = 2–6 hours, **L** = 6+ hours.

---

## 1. Directory Scaffold (S)

- [ ] `clients/[client]/` root directory created — _Condition: directory exists at the expected path_
- [ ] `clients/[client]/notes/` created — _Condition: directory exists_
- [ ] `clients/[client]/briefs/` created — _Condition: directory exists_
- [ ] `clients/[client]/onboarding/` created — _Condition: directory exists_
- [ ] `clients/[client]/handover/` created — _Condition: directory exists_
- [ ] `clients/[client]/bodhi-os/` created — _Condition: directory exists_
- [ ] `clients/[client]/agents/` created — _Condition: directory exists_
- [ ] `clients/[client]/claude/` created — _Condition: directory exists_
- [ ] `clients/[client]/docs/` created — _Condition: directory exists_
- [ ] `clients/[client]/README.md` written — _Condition: file exists with founder context, stakeholder map, engagement scope, and communication approach populated_
- [ ] Internal directory structure within `bodhi-os/` mirrors expected OS layout (`.claude/agents/`, `claude/active/`, `claude/knowledge/`, `claude/memory/`, `claude/modes/`) — _Condition: all subdirectories exist and are accessible_

**Notes:**

---

## 2. CLAUDE.md and CORE.md (M)

- [ ] `clients/[client]/CLAUDE.md` written — _Condition: file exists with session initialization steps, OS identity, response format, delegation rules, and agent routing table_
- [ ] `clients/[client]/claude/CORE.md` written — _Condition: file exists with full operating context, mode system, quality gates, and delegation decision tree_
- [ ] All file path references in CLAUDE.md and CORE.md point to paths inside `clients/[client]/` — _Condition: no paths reference the parent ScalewerkOS structure_
- [ ] Company-specific identity fields populated (company name, ICP, voice, pricing model if applicable) — _Condition: no placeholder text remains in identity tables_
- [ ] Session initialization sequence (Steps 1–3 or equivalent) matches the OS architecture — _Condition: CoS (or equivalent init agent) is named correctly and its file path resolves_
- [ ] CLAUDE.md and CORE.md reviewed for accuracy and completeness — _Condition: Austin has read both files and confirmed no gaps_

**Notes:**

---

## 3. Agent Roster (L)

- [ ] Agent roster design decision made and documented — _Condition: a written decision exists specifying which departments, which roles, and how many agents, with rationale for each inclusion and exclusion_
- [ ] Role list reviewed against the founder's actual use cases — _Condition: every agent on the roster maps to at least one use case the founder has described or will plausibly need_
- [ ] All agent definition files written in `clients/[client]/.claude/agents/` — _Condition: one `.md` file exists per agent with valid frontmatter (`name:`, `description:`, `model:`, `tools:`) and a body section_
- [ ] Shared agent context file written at `clients/[client]/agents/CLAUDE.md` — _Condition: file exists and contains business context, communication standards, tool access, and workflow guidance specific to the client OS_
- [ ] Agent `name:` fields use proper display names matching the `subagent_type` convention — _Condition: no kebab-case names remain in any agent frontmatter_
- [ ] At minimum one complete delegation chain tested (main session → manager → IC) — _Condition: an agent was dispatched via `Agent` tool with `team_name`, produced output, and reported via SendMessage_

**Notes:**

---

## 4. Knowledge Files (M)

- [ ] `clients/[client]/claude/knowledge/` directory created — _Condition: directory exists_
- [ ] Founder/company identity file written — _Condition: file exists capturing company name, founding context, current stage, and what the company is and is not committed to_
- [ ] Philosophy and values file written — _Condition: file exists with the founder's stated values, operating principles, and any directional commitments made during discovery_
- [ ] People file written — _Condition: file exists with key relationships, decision-makers, and anyone relevant to the founder's work_
- [ ] ICP file written (placeholder acceptable if business model is not yet defined) — _Condition: file exists; if ICP is undefined, file states this explicitly with a note about what ICP development looks like when direction is chosen_
- [ ] Knowledge files reviewed for accuracy — _Condition: founder has reviewed or confirmed the contents of at least the identity and philosophy files_
- [ ] CoS briefing reads knowledge files and returns contextually accurate output — _Condition: a test CoS briefing references founder-specific context rather than generic placeholder content_

**Notes:**

---

## 5. Memory System (M)

- [ ] `clients/[client]/claude/memory/FACTS.md` created — _Condition: file exists with at least the standard section headers, even if content is sparse_
- [ ] `clients/[client]/claude/memory/BEHAVIORS.md` created — _Condition: file exists with at least the standard section headers_
- [ ] `clients/[client]/claude/memory/conversations/` directory created — _Condition: directory exists_
- [ ] `clients/[client]/claude/memory/conversations/TEMPLATE.md` written — _Condition: file exists with the conversation file template structure_
- [ ] Auto-memory directory initialized for the client OS — _Condition: the auto-memory path referenced in CLAUDE.md exists on the file system_
- [ ] Save Context Protocol runs end-to-end — _Condition: at least one conversation file has been written to `claude/memory/conversations/` by the Executive Assistant (or equivalent) following the Save Context trigger_

**Notes:**

---

## 6. Strategic Hierarchy (M)

- [ ] `clients/[client]/claude/active/goals/INDEX.md` created — _Condition: file exists with the standard table structure (ID, Goal, Status, Priority, Directive Count, Target)_
- [ ] `clients/[client]/claude/active/directives/INDEX.md` created — _Condition: file exists with the standard table structure_
- [ ] `clients/[client]/claude/active/tasks/INDEX.md` created — _Condition: file exists with the standard table structure_
- [ ] `clients/[client]/claude/active/backlog/INDEX.md` created — _Condition: file exists with the standard table structure_
- [ ] `clients/[client]/claude/active/PRIORITIES.md` created — _Condition: file exists with at least one priority item populated_
- [ ] `clients/[client]/claude/active/COMMITMENTS.md` created — _Condition: file exists, even if the commitments section is empty_
- [ ] CoS briefing surfaces strategic hierarchy status — _Condition: a test CoS briefing returns a Strategic Hierarchy Status section that accurately reflects the state of the INDEX files_

**Notes:**

---

## 7. Mode System (S)

- [ ] `clients/[client]/claude/modes/` directory created — _Condition: directory exists_
- [ ] `clients/[client]/claude/modes/execute.md` written — _Condition: file exists with Execute mode definition adapted for the client OS context_
- [ ] `clients/[client]/claude/modes/coach.md` written — _Condition: file exists with Coach mode definition adapted for the founder context_
- [ ] Mode trigger entries present in CLAUDE.md — _Condition: the Mode Selection table in CLAUDE.md lists at least Execute and Coach with their trigger commands_
- [ ] `/coach` command activates Coach mode — _Condition: typing `/coach` in a BodhiOS session produces a Coach-mode response, not an Execute-mode response_

**Notes:**

---

## 8. Operational Validation (M)

- [ ] Session initialized from BodhiOS directory — _Condition: opening Claude Code with `clients/[client]/` as the working directory triggers the init protocol and returns a complete CoS briefing_
- [ ] CoS briefing returns accurate, client-specific output — _Condition: briefing references the founder by name, surfaces at least one active priority, and correctly reflects the strategic hierarchy state_
- [ ] At least one full delegation chain executed — _Condition: main session dispatched a manager, manager authored an IC dispatch prompt, IC executed the task and returned output via SendMessage_
- [ ] Save Context Protocol executed end-to-end — _Condition: `save context` trigger produced a cleaned transcript file and a conversation summary file in `claude/memory/conversations/`_
- [ ] All three validation items confirmed in a single observed session — _Condition: Austin witnessed all three items in one uninterrupted BodhiOS session_

**Notes:**

---

## 9. Founder Onboarding (M)

- [ ] Onboarding guide written — _Condition: file exists at `clients/[client]/onboarding/onboarding-guide.md` covering: what BodhiOS is, how to open it, what the init protocol does, how to talk to agents, how to save context, and how to use the strategic hierarchy_
- [ ] Quick-reference card written — _Condition: file exists at `clients/[client]/onboarding/quick-reference.md` as a one-page cheat sheet covering commands, trigger phrases, and the most common workflows_
- [ ] Onboarding materials reviewed for accuracy — _Condition: Austin has read both documents and confirmed they match the actual BodhiOS behavior_
- [ ] Supervised onboarding session completed — _Condition: founder ran a full BodhiOS session from open to save-context with Austin present but not directing; founder asked no questions that required Austin to intervene_
- [ ] Founder can state what BodhiOS does and how to use it without prompting — _Condition: in conversation after the supervised session, founder described BodhiOS accurately in their own words_

**Notes:**

---

## 10. Repository Handover (L)

- [ ] Handover documentation written — _Condition: file exists at `clients/[client]/handover/handover-doc.md` covering: repo structure, known limitations, open items, and how to get support from Scalewerk_
- [ ] All internal references within BodhiOS updated for standalone operation — _Condition: no file path in any BodhiOS file references a path outside `clients/[client]/` or outside the new repo root after transfer_
- [ ] Repo transferred to client GitHub account — _Condition: the BodhiOS directory exists in the client's own GitHub repository and the client has confirmed access_
- [ ] Austin retains shared access to client repo — _Condition: Austin's GitHub account has at minimum read access to the client repo_
- [ ] Post-handover validation session completed — _Condition: founder opened BodhiOS from the new repo location, ran a full session including init and save context, with no Scalewerk assistance of any kind_
- [ ] Handover confirmed complete — _Condition: founder and Austin both verbally confirmed the handover is complete; handover date recorded in this document_

**Notes:**

---

## Completion Summary

| Section | Status | Completed By | Date |
|---------|--------|-------------|------|
| 1. Directory Scaffold | | | |
| 2. CLAUDE.md and CORE.md | | | |
| 3. Agent Roster | | | |
| 4. Knowledge Files | | | |
| 5. Memory System | | | |
| 6. Strategic Hierarchy | | | |
| 7. Mode System | | | |
| 8. Operational Validation | | | |
| 9. Founder Onboarding | | | |
| 10. Repository Handover | | | |

---

*Template version 1.0 — 2026-03-19. Reuse for future client OS deployments by replacing `[client]` placeholders with the client slug and reviewing section 4 (Knowledge Files) for client-specific content.*
