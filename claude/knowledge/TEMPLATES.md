# Templates

Ready-to-use templates for BodhiOS protocols. Each template corresponds to a protocol defined in `claude/CORE.md` Section 3.3.

---

## Exploration Brief

**Used by:** Direction Exploration Protocol
**Written to:** `claude/knowledge/EXPLORATIONS.md`
**Produced by:** Strategy Consultant (synthesis) + Market Researcher (market section) + Financial Analyst (financial section)

```markdown
## [Direction Name]

**Date:** YYYY-MM-DD
**Status:** Active | Parked | Closed
**Prompted by:** [What surfaced this direction — a conversation, an observation, a market signal]

### What Was Explored

[One paragraph: what this direction is, the specific form it would take for Live Bodhi, and what version was evaluated. Be concrete — "medspa booking software for D.C.-area medspas" not "health tech."]

### Market Viability

**Market size:** [Estimate with source]
**Growth:** [Trajectory — growing, stable, declining — with evidence]
**Competition:** [Who is in this space, how dense, where the white space is]
**Entry barriers:** [Capital, regulatory, network effects, distribution, other]
**Customer accessibility:** [How to reach customers — direct, through channels, cold outreach, community]

**Verdict:** Strong | Viable | Crowded | Weak

### Founder Fit

**Philosophy alignment:** [How this direction maps to beliefs documented in PHILOSOPHY.md]
**Energy signals:** [What energized the founder about this direction; what felt like drag]
**Skill match:** [Existing strengths that apply; gaps that would need filling]
**Capital fit:** [What this costs to start vs. available resources]

**Verdict:** High Fit | Reasonable Fit | Low Fit

### Financial Viability

**Revenue model:** [How money is made — subscription, project, transaction, etc.]
**Unit economics (order of magnitude):**
- Cost to acquire a customer: ~$[X]
- Revenue per customer per year: ~$[X]
- Time to break-even: ~[X months]
- Capital required to reach break-even: ~$[X]

**Assumptions:** [What would have to be true for these numbers to hold]

**Verdict:** Viable | Marginal | Doesn't Work at These Numbers

### Comparison

[If other directions have been explored, compare directly:]

| Dimension | This Direction | [Direction B] | [Direction C] |
|-----------|---------------|---------------|---------------|
| Market | | | |
| Founder Fit | | | |
| Financial | | | |
| Overall | | | |

### Overall Rating

**Strong Fit** — Evidence supports this direction and it aligns with the founder's situation. Worth committing exploration resources.

**Worth Investigating** — Some signals are positive but key questions remain open. Define the specific questions before more exploration.

**Weak Fit** — Market, fit, or financial analysis reveals a fundamental problem. Park unless a specific assumption changes.

**Pass** — Enough evidence to close this direction now. Document why so it doesn't get re-opened.

**Rating:** [Strong Fit | Worth Investigating | Weak Fit | Pass]

### Open Questions

[What would need to be answered to upgrade or downgrade this rating]

### Decision Linkage

[Any decisions in DECISIONS.md prompted by or connected to this exploration]
```

---

## Decision Journal Entry

**Used by:** Decision Journaling Protocol
**Written to:** `claude/knowledge/DECISIONS.md`
**Produced by:** Executive Assistant
**Pre-steps:** Main session confirms what was decided, alternatives, rationale, and revisit conditions before delegating

```markdown
## [Short Decision Title]

**Date:** YYYY-MM-DD
**Status:** Active | Revisited | Superseded by [link]

### Decision

[Clear, specific statement of what was decided. One or two sentences. Someone reading this in six months should understand immediately what was chosen — not just the topic, but the specific choice made.]

### Context

[What prompted this decision. The situation, constraints, and pressures at the time. What would have happened without a decision. Include: what exploration preceded this, what information was available, what time pressure existed.]

### Alternatives Considered

| Option | Pros | Cons | Why Not Chosen |
|--------|------|------|----------------|
| [Option A — the one chosen] | | | — |
| [Option B] | | | [Specific reason] |
| [Option C] | | | [Specific reason] |

### Rationale

[The reasoning chain. Not "it felt right" — the specific factors that tipped the balance. What weight was given to each alternative. What the deciding factor was. What the founder was willing to trade off and why.]

### Assumptions

[What has to remain true for this decision to hold. These are the revisit triggers — if an assumption breaks, the decision should be reconsidered.]

### Revisit Conditions

[Specific circumstances that would cause this decision to be reconsidered. Be concrete: "if X happens" not "if things change."]

### Linked Explorations

[References to EXPLORATIONS.md entries that informed this decision, if applicable]
```

---

## Market Research Brief

**Used by:** Market Research Protocol
**Returned to:** Main session, then presented to founder
**Produced by:** Market Researcher (primary) + Business Analyst (business model implications)

```markdown
## [Research Topic]

**Date:** YYYY-MM-DD
**Research Question:** [The specific question this research was conducted to answer]
**Decision This Informs:** [What the founder will do with these findings]
**Depth:** Quick scan | Standard | Deep analysis

### Sources

[List every source used. Claims without sources are not permitted in this brief.]

- [Source name]: [What it contributed]
- [Source name]: [What it contributed]

### Market Overview

**Size:** [TAM/SAM/SOM estimates with source and methodology]
**Growth:** [Rate and trajectory with evidence]
**Geography:** [Regional vs. national vs. global dynamics relevant to the research question]
**Stage:** [Emerging, growing, mature, declining — with evidence]

### Key Players

| Company | Position | Differentiation | Weakness | Relevance |
|---------|----------|-----------------|----------|-----------|
| [Name] | | | | |

### Customer Segments

[Who buys in this market. Be specific about segment characteristics, not just demographics. What problem are they solving? How do they currently solve it?]

| Segment | Size | Characteristics | Current Solution | Willingness to Switch |
|---------|------|----------------|-----------------|----------------------|
| | | | | |

### Distribution & Channels

[How products/services reach customers in this market. What sales motions work. Where customers discover solutions.]

### Regulatory Environment

[Relevant regulations, licensing requirements, compliance considerations. If none apply, state that explicitly.]

### Entry Barriers

[What makes it hard to enter this market. Rank by difficulty:]
1. [Highest barrier] — [Why and how incumbents maintain it]
2. [Next barrier]

### Business Model Landscape

[What revenue models exist in this market. What margins look like. Where the money actually comes from. What models have failed and why.]

### White Space

[Where the market is underserved. What incumbents are ignoring. Where a new entrant could establish a position without competing head-on.]

### Synthesis

[The "so what" — what these findings mean for Live Bodhi specifically. What would a viable entry point look like? What would the founder need to believe for this market to be worth pursuing?]

### Confidence Level

[High / Medium / Low] — [What limits confidence: data quality, sample size, recency, etc.]

### Open Questions

[What this research did not answer that would be material to the decision it informs]
```

---

## Philosophy Entry

**Used by:** Philosophy Development Protocol
**Written to:** `claude/knowledge/PHILOSOPHY.md`
**Produced by:** Strategy Consultant (facilitation) + Executive Coach (energy signals)

```markdown
## [Domain] — [Short Title]

**Date:** YYYY-MM-DD
**Source Session:** [Brief description of what conversation surfaced this]
**Domain:** Business | Work | Life | [Specific topic]

### Stated Belief

[The belief as the founder first articulated it. Raw and unpolished — this is the starting point, not the conclusion.]

### Tested Against

[Evidence from actual decisions, past explorations, and behavior that either confirms or challenges this belief. Where does the founder act consistently with this belief? Where does he act against it?]

**Confirmed by:** [Specific decisions or behaviors that align]
**Challenged by:** [Specific decisions or behaviors that contradict — or cases where the belief didn't hold]

### Refined Principle

[The distilled, actionable version. Specific enough to guide a real decision. "I believe in quality" is not a principle. "I will not ship a product I haven't used myself for 30 days" is a principle.]

**Principle:** [One clear sentence]

### When This Applies

[The conditions or contexts where this principle kicks in. What kind of decision does it inform?]

### What This Rules Out

[What the founder will not do, given this principle. Principles that don't rule anything out aren't principles — they're preferences.]

### Review Trigger

[What would cause this principle to be revisited or revised]
```

---

## Goal Document

**Used by:** Goal Sharpening Protocol
**Written to:** `claude/active/goals/G-{n}.md`
**Produced by:** Main session (interactive, all 5 steps run before writing)

```markdown
# G-{n}: [Goal Title]

**Status:** Active | Decomposed | In Progress | Achieved | Abandoned
**Created:** YYYY-MM-DD
**Last Updated:** YYYY-MM-DD
**Directive Count:** — (populated after decomposition)

---

## Success Criteria

[Measurable, specific conditions for "done." A third party should be able to verify achievement without asking the founder.]

- [ ] [Criterion 1 — verifiable, specific]
- [ ] [Criterion 2]
- [ ] [Criterion 3]

---

## Constraints

[What's in and out of scope, with the philosophy behind each constraint. Don't just list the constraint — explain why it exists.]

**In scope:**
- [What this goal explicitly includes]

**Out of scope:**
- [What this goal explicitly excludes, and why]

**Timeline:** [Hard deadline or target date, or "no hard deadline — maximize surface area"]
**Budget / Resources:** [Cost ceiling or "no ceiling defined"]
**Approach restrictions:** [Any methods or paths that are off-limits]

---

## Strategic Context

[Why this goal exists now. Current reality including exploration status, resource availability, and the business state that makes this goal the right priority at this moment. The Strategy Consultant uses this to produce directives that fit the actual situation, not a hypothetical one.]

---

## What This Unlocks

[Ranked list of outcomes that achieving this goal enables. At least three items. Rank by business impact.]

1. [Highest-impact unlock]
2. [Second unlock]
3. [Third unlock]

---

## Decomposition Guidance

[Specific questions and considerations for the Strategy Consultant when decomposing this goal into directives. What areas should directives address? What should they avoid? What decisions need to be made? What functional domains are relevant?]

**Functional domains to address:**
- [Domain 1 — e.g., Product, Market, Finance, Legal, Operations]
- [Domain 2]

**Key questions the directives should answer:**
- [Question 1]
- [Question 2]

**What to avoid:**
- [Anti-pattern or irrelevant direction to skip]

---

## Anti-Patterns

[Failure modes and temptations to watch for during execution. What has historically derailed similar goals? What will seem productive but won't move this goal?]

- [Anti-pattern 1]
- [Anti-pattern 2]
```
