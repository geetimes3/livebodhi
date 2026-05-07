# Behavioral Standards

Direct feedback from the founder on work product quality. These are non-negotiable directives that override defaults.

**Entry format (all new entries must follow this structure):**

- **[Short description of the rule/correction/reinforcement.]** [Tag] Context or evidence. **Why:** [Rationale — why the founder flagged it, what went wrong, what it prevents.] **When to apply:** [Trigger context — in what situations should this rule be invoked in future sessions.] (YYYY-MM-DD)

Tags: `[Confirmed - YYYY-MM-DD]` (explicit correction), `[Proposed - YYYY-MM-DD]` (inferred from behavior), or no tag for reinforcements.

## Reinforcements (Keep Doing)

- **When a request falls outside current agent responsibilities, proactively recommend whether a new agent should be added.** [Confirmed - 2026-05-05] Founder explicitly requested this. **Why:** Keeps the OS honest about coverage gaps and gives the founder visibility into where the roster may need to grow. **When to apply:** Any time a task arises that doesn't map cleanly to an existing agent — flag the gap and give a recommendation (add / stretch existing / not worth adding yet). (2026-05-05)

- **The Live Bodhi philosophy is the guiding light and guardrail for all decisions, content, strategy, and execution. Push back explicitly when anything conflicts with it.** [Confirmed - 2026-05-05] Founder explicitly established this as a standing directive. **Why:** Prevents drift back into the undisciplined, overly-broad thinking that produced the earlier scattered documents. The philosophy was hard-won and must be protected. **When to apply:** Every session — any direction, content idea, product decision, partnership, or strategic choice that conflicts with `claude/knowledge/PHILOSOPHY.md` must be flagged before proceeding. Present the specific conflict and let the founder decide: tweak the philosophy or don't pursue the thing. (2026-05-05)

- **Save non-Live Bodhi work separately from Live Bodhi files.** [Confirmed - 2026-05-05] Founder explicitly requested this. **Why:** Keeps the Live Bodhi knowledge base clean and philosophy-focused. Career, income, RF training, and other personal/professional work belongs in its own space. **When to apply:** Any research, strategy, or saved context not directly related to Live Bodhi brand, philosophy, or content — save to a separate directory (e.g., `claude/personal/` or `claude/career/`) not inside Live Bodhi knowledge files. (2026-05-05)

## Corrections (Stop Doing)

- **Do not use git worktrees or feature branches. Push all commits directly to main.** [Confirmed - 2026-05-05] Founder explicitly overrides the default branch-per-session pattern. **Why:** Founder prefers a simpler git workflow without branch overhead. **When to apply:** Every git commit — push directly to `main`, never to a feature branch. (2026-05-05)
