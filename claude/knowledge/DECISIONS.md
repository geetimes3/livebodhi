# Live Bodhi — Decision Journal

A record of material decisions made for Live Bodhi. The purpose is not to justify past choices — it's to prevent re-litigation, give future contributors context on why things are the way they are, and identify when revisit conditions have been met.

Add a new entry when: a non-obvious architectural, strategic, or operational choice is made. Skip trivial decisions.

---

## D-1 — Use ScalewerkOS Infrastructure for BodhiOS

**Date:** 2026-03-19
**Status:** Decided

### Context

Live Bodhi is at the earliest stage — a founder, a name, and the intent to build something, with no locked-in business model. Austin Gebhardt (Scalewerk) was asked to build an AI operating system for Live Bodhi as the first external replication of ScalewerkOS. Two options existed: build a bespoke OS from scratch, or adapt ScalewerkOS infrastructure directly.

Prior to this decision, the Live Bodhi founder had explored an STR (short-term rental) financial model and a Werkforce vision sketch with 11 agents. These were directional experiments, not commitments. The OS needed to support a founder still figuring out their direction — not one who had locked in a vertical.

### Decision

Use ScalewerkOS's existing infrastructure as the foundation for BodhiOS. This means: same directory structure, same agent roster pattern (right-sized, not 1:1), same CLAUDE.md / CORE.md architecture, same memory and mode systems, same strategic hierarchy (goals → directives → tasks). Customized for Live Bodhi's context — different content, different agent roster for an early-stage company — but built on identical infrastructure.

### Alternatives Considered

**Option A: Build bespoke from scratch.**
Would allow designing an OS specific to Live Bodhi's eventual direction. Rejected because: (1) Live Bodhi has no fixed direction yet — there's nothing to optimize for; (2) building from scratch at early stage adds weeks of work with no clear benefit; (3) ScalewerkOS has already absorbed that design cost and stress-tested the architecture.

**Option B: Deploy ScalewerkOS infrastructure with right-sized customization (chosen).**
Faster path to a functional OS. The founder gets a working system from day one. Any gaps in the infrastructure surface as findings for the replication process, which is itself a goal (Scalewerk G-5). The OS can evolve as Live Bodhi's direction becomes clear — the architecture doesn't lock in any particular business model.

**Option C: Use a lightweight third-party framework.**
Considered briefly. Rejected because: (1) no existing framework provides the delegation-first, agent-routed, memory-enabled experience that ScalewerkOS provides; (2) switching costs later would be high; (3) the whole point of the exercise is to prove that ScalewerkOS can be replicated for a client.

### Rationale

ScalewerkOS is designed to be a general-purpose AI operating system for a business, not an AI system for any specific business vertical. That makes it a good fit for an early-stage company that hasn't committed to a vertical. The infrastructure is modular — agent roster, knowledge files, and strategic hierarchy all carry Live Bodhi's content, while the underlying architecture is proven.

This choice also produces a replication playbook (every step documented through execution) that directly supports Scalewerk's G-5 goal and feeds the client delivery infrastructure Scalewerk is building.

### Revisit Conditions

- If Live Bodhi's direction diverges significantly from what ScalewerkOS's architecture supports (e.g., heavy product engineering needs that ScalewerkOS doesn't serve)
- If maintenance burden of keeping BodhiOS in sync with ScalewerkOS changes becomes unsustainable
- If a substantially better framework emerges that ScalewerkOS should adopt itself

---

## How to Add an Entry

Copy this template and fill in each field:

```
## D-[n] — [Short Decision Title]

**Date:** YYYY-MM-DD
**Status:** Decided | Under Review | Superseded by D-[n]

### Context

[What was the situation? What forced the decision? Who was involved?]

### Decision

[What was decided, in plain language. Specific enough that someone who wasn't in the room understands what was chosen.]

### Alternatives Considered

[What else was on the table? Why was each alternative rejected?]

### Rationale

[The reasoning behind the chosen option. If it was a close call, say so and explain what tipped it.]

### Revisit Conditions

[What circumstances would justify revisiting this decision? Be specific — "if X happens" not "if things change."]
```

**Rules:**
- Number entries sequentially. Don't reuse numbers.
- Mark superseded decisions with `Status: Superseded by D-[n]` rather than deleting them. The history matters.
- If a decision was wrong, say so in the new entry that supersedes it. Don't sanitize the record.
- Keep rationale honest — "we didn't have time to evaluate other options" is a valid rationale.
