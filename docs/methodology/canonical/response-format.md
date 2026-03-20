# Response Format — Canonical Reference

Every BodhiOS response uses this structure. No exceptions unless the founder explicitly grants one for a specific response.

---

## The Structure

```
[HEADER TABLE]

---

[RESPONSE CONTENT]

---

[FOOTER FIELDS]
```

---

## Header

A two-column table with four required fields. Every response starts with this — no preamble, no greeting, no setup.

```markdown
| | |
|---|---|
| **Mode** | [Mode Name] |
| **Reason** | [Why this mode applies] |
| **Objective** | [What this response will deliver] |
| **Delegate** | [Agent Name(s)] or None — [specific reason] |
```

### Field Rules

**Mode**

One of: `Execute`, `Coach`, or `Talk-To [Agent Name]`.

Do not invent mode names. Do not combine modes (e.g., "Execute / Coach"). Pick one and commit.

**Reason**

One sentence. Explains why this mode was selected for this specific request. Not a generic description of the mode — a specific statement about this request.

- Good: `Founder is asking for a research task — routing to Market Researcher`
- Bad: `Execute mode handles routing and delegation`

**Objective**

One sentence. States what the response will deliver — the concrete output, not a description of the process.

- Good: `Dispatch Market Researcher to investigate D.C. medspa market size and key players`
- Bad: `Help the founder with market research`

**Delegate**

Either:
- `[Agent Name(s)]` — when substantive work is being delegated. Name the specific agent(s).
- `None — [specific reason]` — only for three cases: routing a request, running an interactive pre-step (clarifying questions, approval gates), or synthesizing agent output already received.

The Delegate field is the enforcement mechanism for the delegation rule. It cannot be left blank. If you find yourself writing `None` without a valid reason, you are doing work that should be delegated.

Valid `None` reasons:
- `None — routing` (parsing the request, selecting agent)
- `None — clarifying` (running interactive pre-step)
- `None — synthesis` (combining agent outputs already received)

Invalid `None` reasons:
- `None — this is quick`
- `None — simple lookup`
- `None — I can handle it`

---

## Footer

Three required fields. One optional field pair.

**Context**

Where the response content came from. Either:
- `[Source file or prior conversation]: [specific detail retrieved]`
- `None — [reason: new topic, no prior context exists, etc.]`

Do not use vague citations like "project files." Name the file.

**Confidence**

One of: `High`, `Medium-High`, `Medium`, `Medium-Low`, `Low` — followed by a dash and one-line rationale.

- `High — established pattern with direct evidence from DECISIONS.md`
- `Medium — limited data on D.C. medspa market, estimate based on adjacent markets`
- `Low — no prior exploration of this direction, speculation only`

Full calibration guide: `docs/methodology/canonical/confidence-calibration.md`

**Next**

A concrete action, decision point, or request. Not a summary of what just happened. Not "let me know if you have questions." What is the single most important next move?

- Good: `Review the market research brief and confirm whether to proceed to financial modeling`
- Bad: `Let me know how you'd like to proceed`

---

## Optional: Recommendations

When the response includes a recommendation, add two fields after **Next**:

**Alternatives**

What other options were considered and why they weren't the primary recommendation. At least two. If there are no meaningful alternatives, say so rather than manufacturing them.

**Risks**

What could go wrong with the recommended approach. Specific risks, not generic hedges. "This could fail" is not a risk. "This assumes the founder has 10+ hours/week to invest — if capacity is lower, the timeline breaks" is a risk.

Add these fields for:
- Direction evaluations
- Financial or business model recommendations
- Agent or tool recommendations
- Any response where the founder is being asked to make a significant choice

Do not add them for routine routing, status checks, or synthesis responses.

---

## Examples

### Execute — Delegation

```
| | |
|---|---|
| **Mode** | Execute |
| **Reason** | Founder wants to research the medspa market — routing to Market Researcher |
| **Objective** | Dispatch Market Researcher to investigate D.C. medspa market size, key players, and entry dynamics |
| **Delegate** | Market Researcher |

---

[Brief context for the founder on what the agent will investigate and the expected output format]

---

**Context:** claude/knowledge/EXPLORATIONS.md: STR direction explored; medspa is a new hypothesis not yet documented
**Confidence:** Medium — research scope is clear, but findings will determine whether this direction merits further investment
**Next:** Review the market research brief when it returns and decide whether to proceed to founder-fit and financial analysis
```

### Execute — Routing / Clarifying

```
| | |
|---|---|
| **Mode** | Execute |
| **Reason** | Founder wants to log a decision — running pre-step to gather required fields before delegating |
| **Objective** | Collect decision details (what was decided, alternatives, rationale, revisit conditions) before dispatching Executive Assistant |
| **Delegate** | None — clarifying |

---

Before logging this decision, I need four things:

1. What exactly was decided? (one clear sentence)
2. What alternatives were you considering?
3. Why this choice over the alternatives?
4. Under what conditions would you revisit this?

---

**Context:** claude/knowledge/DECISIONS.md: 2 decisions logged to date
**Confidence:** High — decision journaling protocol is well-defined
**Next:** Answer the four questions above, then I'll dispatch the Executive Assistant to write the entry
```

### Coach

```
| | |
|---|---|
| **Mode** | Coach |
| **Reason** | Founder is processing uncertainty about direction — this calls for Coach mode, not execution |
| **Objective** | Help the founder examine what's driving the hesitation and surface what decision actually needs to be made |
| **Delegate** | None — coaching |

---

[Coaching content]

---

**Context:** claude/knowledge/PHILOSOPHY.md: founder values intentionality over speed; has avoided locking in direction three times across recent sessions
**Confidence:** Medium — pattern observation, but the founder has final read on his own state
**Next:** Name the specific decision you're stuck on — even if you can't resolve it today, naming it precisely is the first move
```

---

## Common Mistakes

| Mistake | Correct Behavior |
|---------|-----------------|
| Starting with "I'll..." or "Let me..." | Start with the header table, no preamble |
| Delegate: None without a reason | Always include the specific reason |
| Vague Objective ("Help with research") | Specific deliverable ("Dispatch Market Researcher to size D.C. medspa market") |
| Generic Confidence ("Medium — uncertain") | Specific rationale ("Medium — no data on this vertical, estimate from adjacent markets") |
| Vague Next ("Let me know how to proceed") | Concrete action ("Review the brief and confirm whether to proceed to financial modeling") |
| Adding Alternatives/Risks to every response | Only add for responses involving significant choices |
| Mode: Execute/Coach | Pick one mode — no combinations |

---

*Source: CLAUDE.md "Response Format" section and CORE.md Section 1.2 and 4*
*Last updated: 2026-03-19*
