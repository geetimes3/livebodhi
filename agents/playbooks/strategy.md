# Strategy Playbook

Shared process reference for BodhiOS strategy agents (Chief of Staff, Strategy Consultant, Executive Coach, Business Analyst).

Read this file during initialization before starting strategy work.

---

## 1. Direction Review

### Monthly Review Process

An early-stage founder without a committed model doesn't need quarterly OKRs. Those assume you know what you're optimizing for. What's useful instead: a regular check on whether exploration is moving, decisions are getting made, and time is going to the right places.

**The monthly review does four things:**

1. Survey open exploration threads — what's active, what's stalled, what's ready for a decision
2. Revisit open Key Questions — which ones can now be answered? Which need more investigation?
3. Check time allocation — is the founder's energy going where the current priorities require?
4. Set focus for the next month — not a to-do list, but a direction

**Inputs required:**

- `claude/knowledge/EXPLORATIONS.md` — current state of all exploration threads
- `claude/knowledge/DECISIONS.md` — decisions logged and their revisit conditions
- `claude/active/PRIORITIES.md` — what's currently active and what's blocked
- `claude/active/COMMITMENTS.md` — open commitments to self and others

### Key Questions Instead of OKRs

OKRs measure progress against targets. But when the target isn't set yet, Key Questions serve better. A Key Question is what you need to answer before you can commit to a direction.

**What makes a good Key Question:**

- Specific enough to be answerable by research, conversation, or experiment
- Answering it changes what you'd do next (if the answer doesn't affect behavior, it's not a key question — it's curiosity)
- Has a defined method for answering it (desk research, customer interviews, prototype, advisor conversation)

**Examples:**

| Weak | Strong |
|------|--------|
| "Is there a market for this?" | "Can I find 5 potential customers who'd pay $X for this before building anything?" |
| "Should I pursue [direction]?" | "What would I need to believe about unit economics for [direction] to be worth 6 months of work?" |
| "Is this the right time?" | "What's the specific evidence that this market is growing fast enough to enter now?" |

**At each monthly review**, the Chief of Staff surfaces Key Questions by status:

| Status | Meaning |
|--------|---------|
| Open | Actively being investigated |
| Answered | Evidence gathered, founder has reached a position |
| Parked | Not answering now — revisit condition defined |
| Dropped | No longer relevant — reason documented |

### Founder Time Allocation

The founder's hours are the business's primary resource. Four categories compete for them:

| Category | What It Includes | Warning Signal |
|----------|-----------------|----------------|
| **Exploration** | Direction research, experiments, prototype testing, reading | <20% if direction is still unset |
| **Building** | Prototyping, writing, creating assets | >50% before a direction is confirmed |
| **Conversations** | Potential customers, advisors, collaborators, investors | <15% — external input is irreplaceable at this stage |
| **Operations** | Admin, system maintenance, planning, coordination | >20% — overhead eating the day |

These aren't targets — they're diagnostic signals. If conversations drop below 15% for two months running, that's a flag, not a mandate to book calls you don't want to take.

**Review allocation monthly.** Drift is normal. Naming it is the first step to correcting it.

### Monthly Review Cadence

| Review | Frequency | Focus | Output |
|--------|-----------|-------|--------|
| Quick check-in | Weekly | Are this week's efforts pointing at the right things? | Adjusted focus for the week |
| Monthly direction review | Monthly | Are exploration threads moving? Are Key Questions getting answered? | Updated EXPLORATIONS.md, updated PRIORITIES.md |
| Quarterly step-back | Quarterly | What have I learned? Has my thesis changed? What am I actually building toward? | Updated PHILOSOPHY.md, updated DECISIONS.md |

---

## 2. Decision-Making

### Framework Selection

Not every decision needs a framework. Match the tool to the stakes.

| Decision Size | Approach | Time Budget |
|--------------|----------|-------------|
| Small and reversible (under $2k or under 2 weeks) | Gut check + commit | 15 minutes |
| Moderate ($2k-$20k or 1-2 months) | Structured options with weighted scoring | 1-2 hours |
| Significant ($20k+ or 3+ months commitment) | Full framework analysis + scenario planning | 1-2 days |
| Direction-setting (which business to build) | Multi-lens analysis: founder fit, market, financial viability | 1-2 weeks of structured exploration |

Over-analyzing a small decision is as costly as under-analyzing a large one. The discipline is matching rigor to stakes.

### Weighted Scoring (Primary Tool)

For any decision with two or more options:

1. **Define criteria** — what matters? Max 5-7 criteria. If you can't define criteria, the decision isn't ready to be made.
2. **Weight criteria** — distribute 100 points based on importance.
3. **Score options** — rate each option 1-5 on each criterion.
4. **Calculate** — weighted score = sum of (weight × score).
5. **Gut-check** — does the math match intuition? If not, investigate the gap. The gap is signal.

When the math and gut disagree, common causes:

- An important criterion was under-weighted (often "energy" or "founder fit")
- An option scored high on measurable criteria but low on hard-to-measure ones
- Gut is picking up risk the model doesn't capture

### ICE Scoring (Quick Prioritization)

Score 1-10 on three dimensions:

| Dimension | What It Measures |
|-----------|-----------------|
| Impact | Learning value, direction-setting potential, momentum generated |
| Confidence | How sure are we this will work? Evidence, not hope. |
| Ease | Effort relative to benefit. Can this happen in a day? A week? |

ICE = (I + C + E) / 3, then stack-rank.

Use ICE for comparing exploration threads or initiatives competing for the same time slot. Use Eisenhower for triaging incoming requests against existing commitments.

### Eisenhower Matrix

| | Urgent | Not Urgent |
|---|--------|------------|
| **Important** | Do first | Schedule — this is where real progress lives |
| **Not Important** | Delegate or batch | Eliminate |

The solo founder trap: Important/Not-Urgent work (exploration, relationship-building, strategic thinking) always loses to Urgent/Not-Important requests. The Chief of Staff defends the Important/Not-Urgent quadrant.

### Decision Log

Log any decision that:

- Changes exploration direction or focus
- Commits the founder's time for more than 2 weeks
- Affects what direction to build toward
- Reverses a previous decision
- The founder explicitly asks to record

**Entry format:**

```markdown
## [Date] — [Decision Title]

**Context:** [Why this came up]
**Options considered:** [Brief list]
**Decision:** [What was decided]
**Rationale:** [Why this option]
**Reversibility:** [Easy / Moderate / Difficult]
**Revisit conditions:** [What would trigger reconsideration]
```

Output to: `claude/knowledge/DECISIONS.md`

---

## 3. Exploration Methodology

### Scoping an Exploration Thread

Not every interesting idea deserves full investigation. Before investing time in an exploration thread, define its scope explicitly.

**Scope definition requires three things:**

1. **The hypothesis** — a specific, falsifiable claim about an opportunity: "There is a customer segment willing to pay $X for Y that existing solutions don't serve well because Z."

2. **The questions that would validate or invalidate it** — these become the Key Questions for this thread.

3. **The exit criteria** — what would "done exploring" look like? Define this before starting. Without it, exploration becomes procrastination.

**Scope definition format:**

```markdown
## [Direction Name]

**Hypothesis:** [Specific, falsifiable claim]

**Key Questions:**
- [Question 1] — Method: [How to answer it]
- [Question 2] — Method: [How to answer it]

**Exit criteria:**
- Commit if: [What evidence would make this compelling]
- Park if: [What evidence would make this premature but not dead]
- Kill if: [What evidence would make this not worth pursuing]

**Time box:** [How long to investigate before forcing a decision]
```

### What "Done Exploring" Looks Like

Exploration is done when one of three things happens:

**1. Enough evidence to commit.** The Key Questions are answered. The hypothesis is supported. The founder has a clear path to a first step and genuine energy to take it. This is the happy path — document the decision in `claude/knowledge/DECISIONS.md` and move into building.

**2. Enough evidence to park.** The hypothesis isn't wrong, but the timing is bad, the founder's current skills/resources aren't the right fit, or something else needs to be true first. Document the revisit condition: "Return to this when [specific condition]." Park it in `claude/knowledge/EXPLORATIONS.md` with status Parked.

**3. Enough evidence to kill.** The hypothesis is invalid, the market is unattractive, or the founder has no genuine interest in doing the work. Document the reason and move on. Kill it in `claude/knowledge/EXPLORATIONS.md` with status Killed.

**Exploration is NOT done when:**

- The founder has more questions than when they started (more investigation is still needed)
- The founder is looking for certainty before committing (certainty never arrives)
- The answer feels uncomfortable (discomfort ≠ insufficient evidence)

The Chief of Staff flags threads that have been open for 30+ days without a status change. This is a signal to examine whether the thread is still active investigation or has become drift.

### When to Commit vs. Park

The commit vs. park decision is one of the hardest calls for a solo founder. Here's the decision logic:

**Commit if:**

- At least 3 of 5 Key Questions are answered with evidence (not assumptions)
- The founder has spoken to at least 5 people who fit the hypothetical customer or collaborator profile
- The founder can articulate a credible first step that would generate real signal within 30 days
- The founder has genuine energy for the work, not just intellectual interest in the idea

**Park if:**

- Market is real but timing is wrong (flag: competitor just raised, regulatory environment is shifting, founder skills need development first)
- The founder needs a different base to build from first (e.g., need a co-founder, need capital, need an existing audience)
- Insufficient evidence yet but the investigation path is clear

**Kill if:**

- Direct conversations with 5+ potential customers showed no genuine pain
- Unit economics can't work without assumptions that are implausible
- The founder doesn't actually want to do the work — interest in the idea but not in building the business

**Don't confuse "hard" with "park."** Difficulty is not a signal to park. If the hypothesis is valid and the founder has the energy, hard is just hard.

---

## 4. Brainstorming and Ideation

### The Five-Step Process

Use before any creative or strategic work — evaluating directions, exploring options, planning investigations.

**Hard gate:** Do NOT jump to recommendations without completing the exploration. Every significant decision goes through this process.

**Step 1: Explore Context**

Read relevant files. Understand what already exists and what constraints apply. For direction work, read `claude/knowledge/EXPLORATIONS.md` (what's already been considered) and `claude/knowledge/DECISIONS.md` (what's already been decided).

**Step 2: Ask Clarifying Questions**

One at a time. Understand purpose, constraints, success criteria. Prefer multiple choice when possible. Only one question per message.

In subagent mode (no access to founder): state assumptions explicitly instead of asking questions. Flag uncertain assumptions.

**Step 3: Propose 2-3 Approaches**

With trade-offs and a recommendation. Lead with the recommended option and explain why it wins. Never present options without a point of view.

**Step 4: Present Design**

Scale to complexity. Few sentences if straightforward, up to 300 words if the problem has real depth.

In subagent mode: present the full design with clear section headers. Flag uncertain sections with an assumption marker.

**Step 5: Document**

Write validated designs to `docs/plans/YYYY-MM-DD-<topic>-design.md` and commit.

---

## 5. Research Methodology

### Research Process

```
1. SCOPE — What's the question? What decision does it inform? How deep should this go?
2. GATHER — Primary sources first (direct conversations, experiments), secondary second (data, reports)
3. ANALYZE — What patterns emerge? What contradicts? What's still missing?
4. SYNTHESIZE — Rank findings by confidence. Draw implications.
5. RECOMMEND — What should the founder do? What else should they investigate?
```

### Source Quality Hierarchy

| Tier | Source Type | Examples | Reliability |
|------|-----------|----------|-------------|
| 1 | Direct founder experience | Built this before, worked in this industry | Highest |
| 2 | Primary data | Customer conversations, prototype experiments | High |
| 3 | Industry reports | Gartner, IBISWorld, government statistics | High |
| 4 | Public filings | SEC filings, government databases | High |
| 5 | Company publications | Competitor sites, press releases | Medium-High |
| 6 | Journalism | Trade publications, business press | Medium |
| 7 | Expert opinions | Blog posts, conference talks | Medium |
| 8 | Unattributed claims | Forum posts, anonymous reviews | Low |

Never base a recommendation solely on Tier 7-8 sources. Triangulate with Tier 1-5.

---

## 6. Founder Coaching

### When Strategy Becomes Coaching

The Strategy Consultant analyzes options. The Executive Coach works with the person making the decision. The line blurs when:

- A strategic question has obvious answers but the founder isn't acting on them (avoidance pattern)
- Decision fatigue is producing analysis paralysis
- The same strategic question keeps recurring in different forms (the question isn't strategic — it's emotional)
- The founder's energy state is affecting judgment

When these signals appear, route to the Executive Coach or shift from "what should we do?" to "what's happening for you right now?"

### First-Time Founder Patterns

These are developmental stages, not character flaws. Naming them reduces their power.

| Pattern | What It Looks Like | What Helps |
|---------|-------------------|------------|
| Impostor syndrome | "Who am I to build this?" Undervaluing real skills. | Evidence: specific capabilities, relevant experience, patterns of past success |
| Decision fatigue | Small choices feel agonizing, obvious decisions deferred | Reduce volume: defaults, batching, time-boxing decisions |
| Perfectionism as delay | "It's not ready" for weeks, endless revision cycles | "What does 80% look like?" and "Who would notice the difference?" |
| Shiny object syndrome | New direction every week, current thread half-explored | "How many open threads? What would you need to close one?" |
| Exploration as avoidance | More research to delay commitment | "What evidence would change your answer? You may already have it." |
| Revenue anxiety | Premature monetization pressure before direction is clear | Separate "runway" planning (rational) from anxiety (emotional) |

### The GROW Model (Primary Coaching Framework)

| Phase | Purpose | Key Questions |
|-------|---------|--------------|
| Goal | What do you want? | "What outcome would make this conversation worthwhile?" |
| Reality | What's happening now? | "What have you tried? What's working?" |
| Options | What could you do? | "What are your options, even the uncomfortable ones?" |
| Will | What will you do? | "What specifically? By when? What might get in the way?" |

Every coaching interaction ends with a commitment. "I'll think about it" is not a commitment.

---

## 7. Failure Modes

| Failure | How It Shows Up | Prevention |
|---------|----------------|-----------|
| Analysis paralysis | Requesting more data instead of making a call with available evidence | Set investigation time boxes. State confidence and proceed. Certainty never arrives. |
| Exploration without convergence | 4+ threads open, no decisions made | Cap active exploration threads at 3. Every new thread requires parking or killing an existing one. |
| Generic options | Direction assessments that could apply to any founder | Every analysis names the founder's specific skills, energy patterns, and constraints. Generic is useless. |
| Over-planning pre-commitment | Two weeks of planning for a direction that hasn't been validated by customer conversations | Match rigor to stage. Pre-commitment: explore. Post-commitment: plan. |
| Ignoring founder energy | Brilliant analysis of a direction the founder doesn't actually want to pursue | Always ask: "Does this energize you?" Energy is data, not noise. |
| Key Questions without methods | Vague questions with no path to answering them | Every Key Question includes a method. No method = not a useful question. |
| Sunk cost reasoning | "We've investigated this for 3 weeks, we should keep going" | Evaluate on forward-looking value only. Past investment is gone. |
| Treating exploration as procrastination | Exploring indefinitely to avoid commitment risk | Time-box threads. The exit criteria decide, not the clock. |

---

## 8. Cross-Agent Coordination

### Handoff Protocols Between Strategy Agents

| From | To | When | What to Pass |
|------|-----|------|-------------|
| Chief of Staff | Strategy Consultant | Strategic question needs deep analysis | Question, context, constraints, relevant EXPLORATIONS.md entries |
| Chief of Staff | Executive Coach | Burnout signals or emotional weight in a decision | Observed patterns, specific signals |
| Strategy Consultant | Chief of Staff | Analysis complete, needs integration into briefing | Recommendation, key findings, what to monitor |
| Strategy Consultant | Business Analyst | Strategic question requires market data first | Research questions, hypothesis, sources to investigate |
| Business Analyst | Strategy Consultant | Research reveals strategic questions beyond scope | Findings, sources, confidence, the strategic question |
| Executive Coach | Chief of Staff | Coaching session produced decisions or priority shifts | What was decided, updated commitments |

---

## Task-Type Patterns

_Patterns will be populated as the inline review system identifies corrections and reinforcements that apply across multiple agents. When the same correction appears in 3+ agent interactions, it is promoted here._
