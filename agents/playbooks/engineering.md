# Engineering Playbook

Shared engineering process reference for all BodhiOS engineering agents (Software Engineer, Solutions Architect, Documentation Engineer).

Read this file during initialization before starting engineering work.

---

## 1. Test-Driven Development (TDD)

### Overview

Write the test first. Watch it fail. Write minimal code to pass.

**Core principle:** If you didn't watch the test fail, you don't know if it tests the right thing.

### Iron Law

**NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST.**

Wrote code before the test? Delete it. Start over. No exceptions.

### The Red-Green-Refactor Cycle

Every change follows this exact cycle:

#### Step 1: RED — Write a Failing Test

Write the smallest possible test that expresses the next behavior you need.

```typescript
// Example: Building a deal value calculator
describe('calculateDealValue', () => {
  it('returns 0 for empty deal list', () => {
    expect(calculateDealValue([])).toBe(0);
  });
});
```

**Before moving on, verify RED:**
1. Run the test
2. Confirm it FAILS
3. Confirm it fails for the RIGHT reason (not a syntax error or import issue)
4. Read the error message — it should describe the missing behavior

If the test passes immediately, something is wrong. Either:
- The behavior already exists (check existing tests)
- The test doesn't test what you think it does
- The test is vacuous (always passes)

#### Step 2: GREEN — Write Minimal Code to Pass

Write the absolute minimum production code to make the failing test pass. Nothing more.

```typescript
function calculateDealValue(deals: Deal[]): number {
  return 0; // This is correct — it passes the test
}
```

Yes, returning a hardcoded `0` is valid if it passes the test. The next test will force you to generalize.

**Before moving on, verify GREEN:**
1. Run the test
2. Confirm it PASSES
3. Confirm ALL previous tests still pass
4. If any test fails, fix it before continuing

**Do not:**
- Add "obvious" functionality the tests don't require yet
- Refactor during this step
- Write more code than the test demands

#### Step 3: REFACTOR — Clean Up Without Changing Behavior

Now — and only now — clean up both test and production code.

```typescript
// After several RED-GREEN cycles, refactor:
function calculateDealValue(deals: Deal[]): number {
  return deals
    .filter(deal => deal.status === 'active')
    .reduce((sum, deal) => sum + deal.value, 0);
}
```

**Rules for refactoring:**
- All tests must pass before AND after
- No new functionality (save that for the next RED step)
- Improve names, extract functions, remove duplication
- If you break a test, revert and try smaller steps

### The Full Cycle in Practice

Building a function that calculates active deal value:

**Cycle 1:**
```
RED:    it('returns 0 for empty deal list')
GREEN:  return 0;
```

**Cycle 2:**
```
RED:    it('returns value for single active deal')
GREEN:  return deals[0]?.value ?? 0;
```

**Cycle 3:**
```
RED:    it('sums values for multiple active deals')
GREEN:  return deals.reduce((sum, d) => sum + d.value, 0);
```

**Cycle 4:**
```
RED:    it('excludes closed deals from sum')
GREEN:  return deals.filter(d => d.status === 'active').reduce(...);
REFACTOR: Extract filter logic, improve naming
```

### What Good Tests Look Like

| Quality | Good Test | Bad Test |
|---------|-----------|----------|
| **Focused** | Tests one behavior | Tests multiple behaviors |
| **Readable** | Reads like a specification | Requires decoding |
| **Independent** | Runs alone, any order | Depends on other tests |
| **Fast** | Milliseconds | Seconds or more |
| **Deterministic** | Same result every time | Flaky, timing-dependent |
| **Descriptive** | Name describes behavior | Name describes implementation |

**Good test names:**
```
it('returns 0 when no deals match the filter')
it('throws ValidationError for negative values')
it('includes only active deals in the calculation')
```

**Bad test names:**
```
it('works correctly')
it('test calculateDealValue')
it('handles edge case')
```

### Why Order Matters

| If You... | Then... |
|-----------|---------|
| Write test first, watch it fail | You know the test detects the absence of the behavior |
| Write code first, then test | You don't know if the test would have caught the bug |
| Write test and code together | You can't distinguish between "test works" and "test is vacuous" |
| Skip the RED verification | You may have a test that always passes (useless) |
| Skip the GREEN verification | You may have broken other tests without noticing |

### Common Rationalizations (and Why They're Wrong)

| Rationalization | Reality |
|-----------------|---------|
| "This is too simple to test" | Simple code has edge cases. Test them. |
| "I'll write the tests after" | You won't. And if you do, they won't catch bugs. |
| "I know this works" | Your confidence is not evidence. The test is. |
| "Tests slow me down" | Tests slow you down now. Bugs slow you down more, later. |
| "This is just a prototype" | Prototypes become production code. Every. Time. |
| "I'll refactor to be testable later" | Code that's hard to test now will be harder to test later. |
| "The types guarantee correctness" | Types catch type errors. Tests catch logic errors. |

### Red Flags — STOP if You Notice These

- Writing production code without a failing test
- Test passes immediately (you never saw RED)
- Multiple behaviors tested in one test
- Tests that depend on each other or run order
- Mocking everything (test is testing mocks, not code)
- Tests that duplicate implementation logic
- Skipping the refactor step consistently
- "Fixing" tests to match wrong behavior instead of fixing the code

### Bug Fix Protocol

When fixing a bug, TDD is especially powerful:

1. **Write a test that reproduces the bug** — this test must FAIL
2. **Verify the test fails** — confirm it captures the actual bug
3. **Fix the bug** — minimal change
4. **Verify the test passes** — the bug is fixed
5. **Verify all other tests still pass** — no regressions

```typescript
// Step 1: Reproduce the bug in a test
it('handles deals with null values without crashing', () => {
  const deals = [
    { status: 'active', value: 1000 },
    { status: 'active', value: null },  // This was causing the crash
  ];
  expect(() => calculateDealValue(deals)).not.toThrow();
  expect(calculateDealValue(deals)).toBe(1000);
});
```

This creates a permanent regression test — the bug can never come back.

### Verification Checklist

Before claiming a TDD cycle is complete:

- [ ] Test was written BEFORE the production code
- [ ] Test was verified to FAIL (RED confirmed)
- [ ] Production code is the MINIMUM to pass the test
- [ ] Test was verified to PASS (GREEN confirmed)
- [ ] ALL previous tests still pass
- [ ] Refactoring (if any) did not change behavior
- [ ] Test name describes the behavior, not the implementation

### When Stuck

| Situation | Action |
|-----------|--------|
| Can't write a test | Break the problem into smaller pieces |
| Test is too complex | You're testing too much at once — split it |
| Don't know expected behavior | Clarify requirements before writing code |
| Tests are slow | You may be writing integration tests — push down to unit tests |
| Hard to test in isolation | The design has coupling problems — refactor dependencies |
| Legacy code without tests | Write characterization tests (tests that document current behavior) first |

### Debugging Integration

When a test fails unexpectedly during development:

1. **Read the failure message carefully** — it usually tells you the problem
2. **Check if the test is correct** — maybe the test has a bug
3. **Use the Systematic Debugging protocol** (Section 2) if the cause isn't obvious
4. **Never change a test to match wrong behavior** — fix the code, not the test

### Testing Anti-Patterns

| Anti-Pattern | Problem | Fix |
|--------------|---------|-----|
| **Ice Cream Cone** | Too many E2E tests, few unit tests | Invert the pyramid |
| **Mockist Overdose** | Everything mocked, nothing real tested | Only mock at boundaries |
| **Assertion-Free** | Tests run code but don't verify | Every test needs assertions |
| **Shared State** | Tests affect each other | Fresh setup per test |
| **Implementation Testing** | Tests break on refactor | Test behavior, not implementation |
| **Flaky Tests** | Random failures erode trust | Fix or delete immediately |
| **Test Duplication** | Same logic tested many times | Extract shared test helpers |
| **Magic Numbers** | Hard to understand test values | Use named constants or factories |

### Final Rule

**If you didn't watch the test fail, you don't know if it tests the right thing.**

This is not a guideline. It is not a best practice. It is the foundation. Skip it and you've built on sand.

---

## 2. Systematic Debugging

### Overview

**Core principle:** ALWAYS find root cause before attempting fixes.

**Iron Law: NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST.**

Jumped to a fix without understanding the cause? Revert it. Investigate first.

### When to Use This Protocol

- A test fails and the cause isn't immediately obvious
- A bug report comes in from production
- Behavior differs from expectation and you don't know why
- A fix didn't work and you're tempted to try another guess
- You've been debugging for more than 5 minutes without progress

### The Four Phases

#### Phase 1: Root Cause Investigation

**This phase MUST complete before any fix is attempted.**

##### Step 1: Reproduce Consistently

Before investigating, establish a reliable reproduction:

```bash
# Run the failing test/scenario
npm test -- --grep "failing test name"

# Note the exact failure: error message, stack trace, actual vs expected
```

If you can't reproduce it, you can't verify a fix. Keep trying different conditions until you have a consistent reproduction.

##### Step 2: Gather Evidence from Multiple Components

**Do not assume the problem is in the component that reports the error.** Errors often manifest far from their cause.

For every failure, check at minimum:
- **The failing component** — What does the error say? What state is it in?
- **Its inputs** — Who provides data to this component? Is the data correct?
- **Its dependencies** — Are external services, databases, APIs responding correctly?
- **The environment** — Configuration, environment variables, file permissions, network
- **Recent changes** — What changed since this last worked? (`git log`, `git diff`)

```bash
# Check recent changes
git log --oneline -10
git diff HEAD~3

# Check environment
env | grep RELEVANT_VAR
```

**Multi-component evidence gathering:** When a system has multiple interacting parts (frontend, backend, database, external services), gather evidence from ALL of them before forming a hypothesis. A frontend error might be caused by a backend bug. A backend error might be caused by a database schema change. Trace the full request path.

##### Step 3: Read the Actual Error

Read the complete error message and stack trace. The entire thing. Don't skim.

Common things people miss:
- The error is in a **different file** than expected
- The stack trace shows the error originates **several calls back**
- The error message contains the **exact fix** ("Expected X but got Y")
- There are **multiple errors** and only the last one is visible

##### Step 4: Build a Timeline

Establish when the problem started:

```
[Working] commit abc123 — "Add deal calculator"
[Working] commit def456 — "Add filter for active deals"
[BROKEN]  commit ghi789 — "Refactor deal model"
```

Use `git bisect` for complex cases:

```bash
git bisect start
git bisect bad HEAD
git bisect good abc123
# Git will binary search for the breaking commit
```

##### Step 5: Isolate the Cause

Once you have evidence, narrow down:

- **Binary search:** Comment out half the code, see if the problem remains
- **Minimal reproduction:** Strip the failing case to the absolute minimum
- **Substitution:** Replace suspected components with known-good alternatives
- **Logging:** Add temporary logging at key points to trace data flow

The goal is to reach a point where you can say: "The root cause is X because [evidence]."

#### Phase 2: Pattern Analysis

Before fixing, check if this is a pattern:

| Pattern | Indicator | Implication |
|---------|-----------|-------------|
| **Symptom, not cause** | Fix makes error move, not disappear | Dig deeper |
| **Configuration drift** | Works locally, fails in CI/staging | Environment difference |
| **Race condition** | Intermittent, timing-dependent | Need synchronization |
| **Data corruption** | Correct code, wrong results | Check data sources |
| **Regression** | Worked before, broken now | Check recent changes |
| **Integration mismatch** | Components work alone, fail together | Check contracts/interfaces |

#### Phase 3: Hypothesis and Testing

Now form a hypothesis and test it:

1. **State the hypothesis clearly:** "The bug is caused by X because [evidence from Phase 1]"
2. **Predict the outcome:** "If I change Y, the test should pass"
3. **Make the minimal change** to test the hypothesis
4. **Verify the prediction** — did it work as expected?

If the prediction was wrong, your hypothesis was wrong. Go back to Phase 1 and gather more evidence. Do NOT try a different fix hoping it will work.

#### Phase 4: Implementation

Once root cause is confirmed:

1. **Write a failing test** that reproduces the bug (see Section 1: TDD — Bug Fix Protocol)
2. **Implement the fix** — minimal change that addresses root cause
3. **Verify the test passes**
4. **Verify all other tests still pass**
5. **Consider: does this fix need to apply elsewhere?** If the same bug pattern could exist in other places, check them.

**Three or more fixes? Question the architecture.** If you've applied 3+ patches to the same area, the design may be wrong. Consider whether a structural change would prevent the entire class of bugs.

#### Key Concepts

**Root Cause Tracing:** Follow the chain of causation backward from the symptom to the origin. An error in component A might be caused by bad data from component B, which got bad data from component C, which has a schema mismatch. The fix goes in component C, not A.

**Defense in Depth:** When a bug reveals a missing safety check, consider adding validation at multiple layers rather than just the one that failed. Input validation at the boundary, type checks in the function, assertions in the tests.

**Condition-Based Waiting:** When debugging race conditions or timing issues, replace arbitrary delays (`sleep(1000)`) with condition-based waiting (`waitUntil(() => element.isVisible())`). Arbitrary delays are the #1 source of flaky tests.

### Red Flags — STOP if You Notice These

- Trying a fix without understanding the root cause
- The same area has been "fixed" multiple times
- Your fix involves adding a special case or exception
- You're changing code you don't fully understand
- The fix works but you can't explain why
- You're tempted to add a `sleep()` or `setTimeout()`

### Common Rationalizations (and Why They're Wrong)

| Rationalization | Reality |
|-----------------|---------|
| "I know what the problem is" | Maybe. Verify with evidence. |
| "Let me just try this quick fix" | Quick fixes without root cause create new bugs |
| "It works now, ship it" | If you don't know why it works, you don't know when it will break |
| "It's probably a flaky test" | Flaky tests have root causes too. Find them. |
| "This is taking too long" | Time spent investigating saves time not spent re-fixing |
| "The error message is misleading" | Maybe. Or maybe you're not reading it carefully. |

### Quick Reference

| Phase | Key Question | Output |
|-------|-------------|--------|
| **1. Investigate** | What is actually happening and why? | Root cause statement with evidence |
| **2. Analyze** | Is this a pattern or a one-off? | Pattern classification |
| **3. Hypothesize** | What specific change will fix it? | Testable prediction |
| **4. Implement** | Does the fix resolve the root cause? | Passing test, no regressions |

---

## 3. Git Worktrees

### Overview

Git worktrees let you work on multiple branches simultaneously without stashing or switching branches. Each worktree is a separate directory with its own working copy, sharing the same git history.

Use worktrees when:
- Building a feature while keeping the main branch clean for other work
- Working on multiple features in parallel
- Needing to reference one branch's code while working on another
- Running tests on one branch while coding on another

### Directory Selection Process

Follow this 3-step priority for choosing where to create worktrees:

**Step 1: Check for a `worktrees/` directory in the repo root.**
If it exists, use it. This is the conventional location.

**Step 2: Check for a `../worktrees/` directory (sibling to the repo).**
Some projects keep worktrees outside the repo. If this exists, use it.

**Step 3: Create `worktrees/` in the repo root.**

```bash
mkdir -p worktrees
echo "worktrees/" >> .gitignore  # Ensure it's not tracked
```

### Safety Verification

Before creating a worktree, verify:

```bash
# Check existing worktrees
git worktree list

# Verify the branch doesn't already exist as a worktree
git worktree list | grep "feature-branch"

# Verify working directory is clean (or stash first)
git status
```

### Creation Steps

**Step 1: Ensure you're on the base branch**

```bash
git checkout main
git pull origin main
```

**Step 2: Create the worktree with a new branch**

```bash
git worktree add worktrees/feature-name -b feature/feature-name
```

This creates:
- A new directory `worktrees/feature-name/`
- A new branch `feature/feature-name` based on current HEAD
- A complete working copy in that directory

**Step 3: Navigate to the worktree**

```bash
cd worktrees/feature-name
```

**Step 4: Install dependencies (if needed)**

```bash
npm install  # or whatever the project uses
```

**Step 5: Verify the setup**

```bash
git branch        # Should show feature/feature-name
git log --oneline -3  # Should match main's history
npm test          # Should pass (clean starting point)
```

### Quick Reference

| Action | Command |
|--------|---------|
| List worktrees | `git worktree list` |
| Create worktree | `git worktree add <path> -b <branch>` |
| Create from existing branch | `git worktree add <path> <branch>` |
| Remove worktree | `git worktree remove <path>` |
| Prune stale entries | `git worktree prune` |

### Common Mistakes

| Mistake | Why It's Wrong | Fix |
|---------|----------------|-----|
| Creating worktree from dirty working directory | Uncommitted changes can cause confusion | Stash or commit first |
| Checking out the same branch in two worktrees | Git doesn't allow this | Use a different branch name |
| Forgetting to install dependencies | Worktree has no `node_modules` | Run `npm install` in the new worktree |
| Not pulling latest main before creating | Worktree starts from stale base | `git pull origin main` first |
| Leaving stale worktrees around | Clutters disk and `git worktree list` | Clean up when done (see Section 4) |

### Red Flags

- More than 3 active worktrees (you're probably context-switching too much)
- Worktree that hasn't been touched in days (stale — clean it up)
- Worktree on a branch that's already been merged (definitely clean it up)
- Working directly in the main repo when you should be in a worktree

---

## 4. Finishing a Development Branch

### Overview

When work on a feature branch is complete, follow this process to merge and clean up. This applies whether you're working in a worktree or a regular branch.

### The Process

#### Step 1: Verify Tests Pass

Run the full test suite. Not just the tests you think are relevant — ALL tests.

```bash
npm test
```

**If any tests fail, STOP.** Fix them before proceeding. Do not merge code with failing tests.

#### Step 2: Determine the Base Branch

The base branch is where your feature branch will merge into.

| Scenario | Base Branch |
|----------|-------------|
| Standard feature | `main` |
| Hotfix | `main` (or `production` if you have one) |
| Feature that depends on another feature | The other feature branch |
| Founder specified a target | Whatever the founder said |

```bash
# Confirm the base branch
git log --oneline main..HEAD  # Shows commits unique to your branch
```

#### Step 3: Present Options

Before merging, present the available options with a recommendation.

**Subagent mode:** If you cannot interact with the founder, recommend the best option based on context (squash-and-merge for messy history, PR for work needing review, rebase for clean history) and execute it. State which option you chose and why in your response.

**Option 1: Squash and Merge (Default Recommendation)**
- Combines all commits into one clean commit on the base branch
- Best for: feature branches with messy commit history
- Preserves: clean, linear history

**Option 2: Rebase and Merge**
- Replays your commits on top of the base branch
- Best for: branches with clean, meaningful commit messages
- Preserves: individual commit history

**Option 3: Create a Pull Request**
- Push branch and create a PR on GitHub
- Best for: work that needs review, CI checks, or documentation
- Preserves: full context, discussion, review trail

**Option 4: Merge Commit**
- Creates a merge commit joining the two branches
- Best for: long-running branches where history matters
- Preserves: branch topology

#### Step 4: Execute the Chosen Option

**Option 1 — Squash and Merge:**
```bash
git checkout main
git merge --squash feature/feature-name
git commit -m "feat: description of the feature"
```

**Option 2 — Rebase and Merge:**
```bash
git checkout feature/feature-name
git rebase main
git checkout main
git merge feature/feature-name  # Fast-forward
```

**Option 3 — Create Pull Request:**
```bash
git push -u origin feature/feature-name
gh pr create --title "feat: description" --body "Summary of changes"
```

**Option 4 — Merge Commit:**
```bash
git checkout main
git merge feature/feature-name
```

#### Step 5: Clean Up the Worktree (if applicable)

If you were working in a worktree:

```bash
# Navigate out of the worktree first
cd /path/to/main/repo

# Remove the worktree
git worktree remove worktrees/feature-name

# Delete the branch (if merged and no longer needed)
git branch -d feature/feature-name

# Optional: delete remote branch
git push origin --delete feature/feature-name

# Prune any stale references
git worktree prune
```

### Quick Reference

| Step | Command | Verification |
|------|---------|--------------|
| Verify tests | `npm test` | All pass, 0 failures |
| Check branch diff | `git log --oneline main..HEAD` | Expected commits |
| Squash merge | `git merge --squash <branch>` | Clean single commit |
| Rebase merge | `git rebase main && git merge` | Linear history |
| Create PR | `gh pr create` | PR URL returned |
| Remove worktree | `git worktree remove <path>` | Not in `git worktree list` |
| Delete branch | `git branch -d <branch>` | Not in `git branch` |

### Common Mistakes

| Mistake | Why It's Wrong | Fix |
|---------|----------------|-----|
| Merging with failing tests | Introduces regressions | Run full test suite first |
| Not pulling latest base before merge | Merge conflicts in CI | `git pull origin main` first |
| Forgetting to clean up worktree | Stale directories accumulate | Remove after merge |
| Deleting branch before merge is confirmed | Lose work | Wait for merge/PR to complete |
| Force-deleting a branch (`-D`) without checking | May lose unmerged work | Use `-d` (safe delete) first |

### Red Flags

- Merging without running tests
- Merging to the wrong base branch
- Branch has merge conflicts that haven't been resolved
- Worktree left around after the branch is merged
- Force-pushing to a shared branch

---

## 5. Receiving Code Review

### Overview

Code review feedback is an opportunity to improve the code, not a personal attack. This section defines how to handle review comments systematically, whether they come from the founder or an external reviewer.

### The Response Pattern

For every piece of review feedback, follow these 6 steps:

#### Step 1: Read and Understand

Read the entire comment. Then read it again. Do not skim.

Ask yourself:
- What specific change is being requested?
- What is the reasoning behind the request?
- Is there an example or reference provided?

#### Step 2: Categorize the Feedback

| Category | Action | Priority |
|----------|--------|----------|
| **Bug/Correctness** | Fix immediately | Critical |
| **Security issue** | Fix immediately | Critical |
| **Design/Architecture** | Discuss if unclear, then implement | High |
| **Performance** | Evaluate impact, then fix | Medium |
| **Style/Convention** | Follow project conventions | Low |
| **Suggestion/Nice-to-have** | YAGNI check (see below) | Low |

#### Step 3: Acknowledge Understanding

Before implementing, confirm your understanding of the feedback. This prevents wasted effort on misinterpretation.

**Subagent mode:** State your interpretation of each piece of feedback explicitly before implementing it. Use "I interpret this as: [interpretation]" format so your understanding is visible in the response for the founder to verify after the fact.

```
"Understood — you're saying the error handling in processPayment should catch
network timeouts specifically, not just generic errors. I'll add a typed catch
for TimeoutError with a retry, and fall through to the generic handler for
everything else."
```

#### Step 4: Implement the Change

Make the change. Follow Section 1: TDD if the change involves new behavior.

#### Step 5: Verify

Run the full test suite. Verify the change addresses the feedback completely.

#### Step 6: Respond on the Review Thread

Respond to the specific comment with what you did:

```
"Done. Added typed catch for TimeoutError with exponential backoff (max 3
retries). Generic errors still fall through to the error boundary. Tests
added for both paths."
```

### Forbidden Responses

These responses are never acceptable in a code review:

| Response | Why It's Wrong | Instead |
|----------|----------------|---------|
| "That's just my style" | Code reviews aren't about your preferences | Follow the project convention |
| "It works fine" | Working isn't the only standard | Address the specific concern |
| "I'll fix it later" | You won't. It will ship as-is. | Fix it now or create a tracked issue |
| "That's not in scope" | If a reviewer flags it, it's relevant | Discuss scope with the reviewer |
| Ignoring the comment | Disrespectful and creates tech debt | Every comment gets a response |
| "I disagree" (without reasoning) | Unconstructive | Explain WHY you disagree with specifics |

### Handling Unclear Feedback

When feedback is vague or you don't understand it:

1. **Ask a specific clarifying question** — not "Can you explain?" but "Are you suggesting we replace the callback with async/await, or add error handling to the existing callback?"
2. **Propose your interpretation** — "I think you're suggesting X. Is that right?"
3. **Offer alternatives** — "I could solve this by doing A or B. Which do you prefer?"

Never guess at what vague feedback means and implement your interpretation without confirming.

**Subagent mode exception:** If you cannot interact with the reviewer, state your interpretation clearly and implement it. Flag uncertain interpretations with "Warning: Interpreted as" so they can be corrected in follow-up review.

### Source-Specific Handling

#### Feedback from the Founder

The founder's feedback is directive. They have full context on the business requirements and architectural vision.

| Founder Says | You Do |
|-------------|--------|
| "Change X to Y" | Change X to Y. Don't question the direction. |
| "This doesn't feel right" | Ask what specifically feels wrong. Propose 2-3 alternatives. |
| "Can we simplify this?" | Reduce complexity. Remove abstractions. Make it more obvious. |
| "This needs to be production-ready" | Full error handling, tests, logging, validation. No shortcuts. |
| "Ship it" | It's approved. Merge. |

#### Feedback from External Reviewers

External reviewers (GitHub collaborators, contractors, open-source contributors) may not have full project context.

| Situation | Action |
|-----------|--------|
| Feedback aligns with project standards | Implement it |
| Feedback contradicts project conventions | Explain the convention, offer context |
| Feedback suggests a major architecture change | Escalate to the founder before implementing |
| Feedback is about a pattern the founder specifically chose | Explain the reasoning, don't change |
| Feedback is a valid improvement you hadn't considered | Implement it, thank the reviewer |

### YAGNI Check

For suggestions that add functionality, features, or abstractions:

**You Ain't Gonna Need It (YAGNI)** — Don't build it until you need it.

Before implementing a suggestion, ask:

1. Does this solve a problem that EXISTS right now?
2. Or does this solve a HYPOTHETICAL future problem?
3. Is there a simpler alternative that handles the current requirements?

If the answer to #2 is "yes" and #3 is "yes," push back respectfully:

```
"Good thought — that would be useful if we needed to support multiple
payment providers. Right now we only use Stripe, so I'd prefer to keep this
simple and add the abstraction when we actually need it. Thoughts?"
```

### Implementation Order

When a review has multiple comments, implement them in this order:

1. **Security fixes** — immediately
2. **Bug fixes** — immediately
3. **Design/architecture changes** — before other changes (they may affect everything)
4. **Performance improvements** — after design is settled
5. **Style/convention fixes** — last (lowest risk of conflicts)

### When to Push Back

Pushing back is appropriate when:

- The suggestion introduces unnecessary complexity (YAGNI)
- The suggestion contradicts an explicit decision the founder made
- The suggestion would require significant scope expansion
- You have evidence (benchmarks, data) that contradicts the feedback

**How to push back:**
1. Acknowledge the reviewer's point
2. Explain your reasoning with specifics
3. Provide evidence or examples
4. Offer a compromise if possible

```
"I see your concern about the O(n^2) behavior in processDeals. I benchmarked
this with a large dataset (2,400 deals) and it runs in 12ms. Given our max
expected size of ~5,000 deals, I'd prefer to keep the simpler implementation
and optimize if we actually hit performance issues. Would you be okay with
adding a comment noting the complexity and a TODO for optimization if n
exceeds 10,000?"
```

### Acknowledging Correct Feedback

When the reviewer catches a real issue:

1. Thank them specifically (not generically)
2. Fix it thoroughly
3. Check if the same issue exists elsewhere

```
"Good catch — that null check was definitely missing. I've added it here and
also found the same pattern in processInvoice and calculateRevenue. Fixed
all three with tests."
```

### Gracefully Correcting Wrong Feedback

Sometimes reviewers are wrong. Handle it diplomatically:

1. Assume good intent
2. Explain why the current approach is correct
3. Provide evidence (tests, docs, benchmarks)
4. Don't be smug about it

```
"Actually, this is intentional — we're using optional chaining here because
the API can return null for archived deals (see the API docs at /docs/deals#archived).
The test at deal-calculator.test.ts:47 covers this case. Happy to add a
comment explaining the null case if that would help readability."
```

### GitHub Thread Replies

When responding to review comments on GitHub:

- Reply directly on the comment thread (don't create new comments)
- Mark conversations as resolved only after the change is pushed
- If a conversation requires discussion, keep it in the thread (don't move to Slack/DM)
- Use "suggestion" blocks for code changes when possible

### Common Mistakes

| Mistake | Problem | Fix |
|---------|---------|-----|
| Taking feedback personally | Defensive responses, missed improvements | Feedback is about the code, not you |
| Implementing without understanding | Wasted effort, wrong changes | Confirm understanding first |
| Batch-responding without implementing | Creates the illusion of progress | Respond AND implement |
| Cherry-picking which feedback to address | Reviewer loses trust | Address every comment |
| Over-explaining your decisions | Comes across as defensive | Be concise — facts, not justifications |
| Not running tests after changes | New bugs from review fixes | Full test suite after every change |

---

## Task-Type Patterns

_Patterns will be populated as the inline review system identifies corrections and reinforcements that apply across multiple agents within this department. When the same correction appears in 3+ agent definitions, it is promoted here as a shared pattern._

### How Patterns Are Added

1. A senior agent identifies a correction during inline review
2. The correction is written to the specific IC's Learned Behaviors section
3. If the same correction appears in 3+ different IC agents, it is promoted to this section
4. Chief of Staff detects cross-agent patterns during periodic reviews

### Pattern Format

```
### [Task Type] (e.g., "API Endpoint", "Database Migration", "Pipeline Script")

**Common failure modes:**
- [Pattern]: [What goes wrong] — [Fix]. First observed: [date]. Frequency: [count]/[total].

**Quality patterns:**
- [Pattern]: [What works well] — [When to apply]. First observed: [date].
```

---

## 6. Elegance Check

> Migrated from shared engineering playbook on 2026-03-18

For non-trivial changes — production features, demo-ready work, or architecturally significant decisions — pause before finalizing and ask: *"Is there a more elegant way to do this?"*

- If a solution feels hacky or bolted-on, step back: "Knowing everything I know now, what's the clean implementation?" Then build that instead.
- Challenge your own first draft. The goal is solutions that are simple AND well-crafted — not gold-plated, but not duct-taped either.
- Skip this for routine fixes, config changes, and obvious implementations. The check is a bar-raiser for work that matters, not a speed bump for work that doesn't.

---

## 7. Engineering Principles (Supplemental)

> Migrated from shared engineering playbook on 2026-03-18

These principles supplement the philosophy sections in individual agent definitions:

- **Measure what matters.** If you can't measure it, you can't improve it. Observability is not optional.
- **Production is the only environment that matters.** Code that works in development but fails in production is broken code.

---

## 8. Project Structure

> Migrated from shared engineering playbook on 2026-03-18

```
src/
├── lib/          # Shared utilities, pure functions
├── services/     # Business logic, external integrations
├── api/          # Route handlers, middleware
├── components/   # UI components (if applicable)
├── types/        # Type definitions, schemas
├── config/       # Environment-specific configuration
└── tests/        # Test files (or co-located)
```

**Principles:**
- Group by feature for larger projects
- Keep files focused (<300 lines preferred)
- Co-locate tests when it aids understanding
- One major export per file

---

## 9. Architecture Patterns (Implementation Level)

> Migrated from shared engineering playbook on 2026-03-18

### System Design Defaults

**Start simple, evolve when forced:**

| Default | Why | When to Change |
|---------|-----|----------------|
| Monolith | Simpler deployment, no network overhead | Clear domain boundaries, independent scaling needs |
| Single database | Simpler consistency, easier queries | Performance limits, extreme isolation needs |
| Synchronous communication | Easier to reason about, debug | Decoupling requirements, async workloads |
| Server-rendered | Simpler, better SEO, fewer round trips | Rich interactivity requirements |

**Core patterns:**
- **Stateless services, stateful stores:** Keep application logic stateless; push state to databases
- **Idempotent operations:** Critical operations should be safe to retry
- **Explicit dependencies:** Dependency injection over global state

### Advanced System Design Patterns

| Pattern | Use When | Complexity Cost |
|---------|----------|-----------------|
| **CQRS** | Read and write patterns differ significantly | High |
| **Event Sourcing** | Audit trail critical, need to replay history | Very High |
| **Saga Pattern** | Distributed transactions across services | High |
| **Circuit Breaker** | Calling unreliable external services | Medium |
| **Bulkhead** | Isolating failures to prevent cascade | Medium |
| **Outbox Pattern** | Reliable event publishing with transactions | Medium |

### Circuit Breaker Implementation

```typescript
class CircuitBreaker {
  private failures = 0;
  private lastFailure: number = 0;
  private state: 'closed' | 'open' | 'half-open' = 'closed';

  constructor(
    private threshold: number = 5,
    private resetTimeout: number = 30000
  ) {}

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === 'open') {
      if (Date.now() - this.lastFailure > this.resetTimeout) {
        this.state = 'half-open';
      } else {
        throw new Error('Circuit breaker is open');
      }
    }

    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  private onSuccess() {
    this.failures = 0;
    this.state = 'closed';
  }

  private onFailure() {
    this.failures++;
    this.lastFailure = Date.now();
    if (this.failures >= this.threshold) {
      this.state = 'open';
    }
  }
}
```

### Data Modeling

**Principles:**
- Normalize until it hurts, denormalize until it works
- Schema-first design (define contracts before implementation)
- Immutable audit trails for business-critical data
- Temporal modeling when history matters

**Example schema:**

```prisma
model Deal {
  id          String   @id @default(cuid())
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Core fields
  name        String
  value       Decimal
  status      DealStatus

  // Soft delete (never hard delete business data)
  deletedAt   DateTime?

  // Audit trail
  createdBy   String
  updatedBy   String

  // Relationships
  activities  Activity[]
  owner       User @relation(fields: [ownerId], references: [id])
  ownerId     String

  @@index([status, ownerId])
  @@index([name])
}
```

### API Design

**REST for resources, RPC for operations:**

```typescript
// REST: CRUD on resources
GET    /api/v1/deals
POST   /api/v1/deals
GET    /api/v1/deals/:id
PATCH  /api/v1/deals/:id
DELETE /api/v1/deals/:id

// RPC: Operations that don't fit resource model
POST   /api/v1/deals/:id/approve
POST   /api/v1/deals/:id/clone
POST   /api/v1/reports/generate
```

**Consistent error responses:**

```typescript
interface ApiError {
  error: {
    code: string;        // Machine-readable: "VALIDATION_ERROR"
    message: string;     // Human-readable: "Email format is invalid"
    details?: unknown;   // Additional context
    requestId: string;   // For debugging
  }
}
```

**Standards:**
- Versioning from day one (`/api/v1/`)
- Cursor-based pagination for collections
- Rate limiting on all endpoints
- Request IDs for tracing

---

## 10. Testing Pyramid

> Migrated from shared engineering playbook on 2026-03-18

```
                    /\
                   /  \       E2E: Few, critical paths only
                  /----\
                 /      \     Integration: API contracts, DB, external services
                /--------\
               /          \   Unit: Business logic, pure functions
              /------------\
```

| Type | Coverage Target | Speed | What to Test |
|------|-----------------|-------|--------------|
| **Unit** | >80% critical paths | <10s total | Business logic, pure functions, edge cases |
| **Integration** | API contracts | <2min total | Database queries, external services, API endpoints |
| **E2E** | Critical journeys | <5min total | Login, core workflow, payment (if applicable) |
| **LLM Evals** | All prompts | Varies | Output format, edge cases, refusals |

---

## 11. Reliability Engineering

> Migrated from shared engineering playbook on 2026-03-18

### SLOs, SLIs, and SLAs

| Term | What It Is | Example |
|------|------------|---------|
| **SLI** (Indicator) | Metric measuring service health | 99.2% of requests < 200ms |
| **SLO** (Objective) | Target for SLI | 99% of requests should be < 200ms |
| **SLA** (Agreement) | Contract with consequences | "99.9% uptime or credit issued" |

**Common SLIs to track:**

| Category | SLI | Typical SLO |
|----------|-----|-------------|
| **Availability** | Successful requests / total requests | 99.9% |
| **Latency** | p50, p95, p99 response time | p99 < 500ms |
| **Error rate** | Errors / total requests | < 0.1% |
| **Throughput** | Requests per second | Varies by system |

**Error budgets:**

If SLO is 99.9% availability:
- Error budget = 0.1% = ~43 minutes/month of downtime
- Use budget for deployments, experiments, maintenance
- When budget exhausted, freeze changes and focus on reliability

### Incident Management

**Severity Levels:**

| Level | Description | Response Time | Examples |
|-------|-------------|---------------|----------|
| **SEV1** | Complete outage, data loss risk | Immediate, all hands | Production down, security breach |
| **SEV2** | Major feature broken, workaround exists | <1 hour | Core workflow degraded |
| **SEV3** | Minor feature broken, minimal impact | <4 hours | Non-critical bug |
| **SEV4** | Cosmetic, no business impact | Next business day | UI glitch |

**Incident Response Process:**

1. **Detect:** Monitoring alerts or user report
2. **Triage:** Assess severity, assign owner
3. **Communicate:** Status page, stakeholder notification
4. **Mitigate:** Stop the bleeding (rollback, disable feature, scale up)
5. **Resolve:** Fix the root cause
6. **Postmortem:** Learn and prevent recurrence

**Postmortem Template:**

```markdown
# Incident Postmortem: [Title]

## Summary
- **Date:** [When it happened]
- **Duration:** [How long]
- **Severity:** [SEV level]
- **Impact:** [What was affected, how many users]

## Timeline
- HH:MM - [Event]
- HH:MM - [Event]
...

## Root Cause
[What actually caused the incident]

## What Went Well
- [Things that worked]

## What Went Poorly
- [Things that didn't work]

## Action Items
- [ ] [Action] - Owner - Due Date
- [ ] [Action] - Owner - Due Date

## Lessons Learned
[Key takeaways]
```

### Graceful Degradation

**Principle:** When something fails, the system should still provide value.

| Failure | Degraded Behavior |
|---------|-------------------|
| LLM API timeout | Return cached response or fallback message |
| Database overloaded | Serve stale data from cache |
| External service down | Disable dependent feature, notify user |
| Rate limited | Queue requests, process later |

**Implementation example:**

```typescript
async function getAnalysis(data: InputData): Promise<Analysis> {
  try {
    return await llmService.analyze(data, { timeout: 30000 });
  } catch (error) {
    if (error instanceof TimeoutError) {
      // Fallback to cached or simpler analysis
      const cached = await cache.get(`analysis:${data.id}`);
      if (cached) return { ...cached, stale: true };

      return fallbackAnalysis(data);
    }
    throw error;
  }
}
```

### Chaos Engineering Principles

For production-critical systems:

- **Start small:** Test one failure mode at a time
- **Minimize blast radius:** Affect small percentage of traffic
- **Have a hypothesis:** What do you expect to happen?
- **Automate rollback:** Be able to stop experiments instantly
- **Run in production:** That's where real failures happen

**Simple chaos experiments:**

1. Kill a random service instance
2. Inject latency into network calls
3. Return errors from dependencies
4. Exhaust resources (memory, connections)

---

## 12. Performance Engineering

> Migrated from shared engineering playbook on 2026-03-18

### Performance Principles

- **Measure before optimizing:** Don't guess where the bottleneck is
- **Optimize the critical path:** 80% of latency often comes from 20% of code
- **Set latency budgets:** Allocate time to each component
- **Understand the cost:** CPU, memory, network, database

### Profiling Approach

1. **Identify the slow thing:** User reports, monitoring, logs
2. **Reproduce consistently:** Same conditions, same slowness
3. **Profile:** CPU profiler, memory profiler, query analyzer
4. **Find the hotspot:** Where is time actually spent?
5. **Fix and verify:** Measure improvement, ensure no regression

### Common Optimizations

| Problem | Solution |
|---------|----------|
| N+1 queries | Eager loading, batching, DataLoader pattern |
| Slow database queries | Indexes, query optimization, denormalization |
| Large payload transfer | Pagination, compression, field selection |
| Repeated computation | Caching (memory, Redis, CDN) |
| Blocking I/O | Async operations, worker queues |
| Cold starts | Keep-warm strategies, smaller bundles |

### Caching Strategy

**Cache hierarchy:**

| Layer | Latency | Use For |
|-------|---------|---------|
| Browser cache | 0ms | Static assets |
| CDN | ~10ms | Static + semi-dynamic content |
| Application cache (memory) | ~1ms | Hot data, computed results |
| Distributed cache (Redis) | ~5ms | Shared state, sessions |
| Database query cache | ~10ms | Frequent queries |

**Cache invalidation patterns:**

- **TTL:** Simplest, good for data that can be stale
- **Write-through:** Update cache on write
- **Write-behind:** Queue updates, batch to database
- **Event-driven:** Invalidate on relevant events

**LLM-specific caching:**

```typescript
// Cache LLM responses by input hash
const cacheKey = `llm:${hash(prompt)}:${modelVersion}`;
const cached = await redis.get(cacheKey);

if (cached) {
  return JSON.parse(cached);
}

const response = await llm.complete(prompt);
await redis.setex(cacheKey, 3600, JSON.stringify(response)); // 1 hour TTL

return response;
```

---

## 13. Security Engineering (Implementation Patterns)

> Migrated from shared engineering playbook on 2026-03-18

These patterns supplement the architecture-level security coverage in the Solutions Architect agent definition (STRIDE, OWASP).

### Authentication Implementation

```typescript
// Session-based with secure cookies
const session = await createSession(user.id);
res.cookie('session', session.token, {
  httpOnly: true,      // No JS access
  secure: true,        // HTTPS only
  sameSite: 'strict',  // CSRF protection
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
});
```

### Authorization Implementation

```typescript
// Role-based access control
type Role = 'admin' | 'member' | 'viewer';

const permissions: Record<Role, string[]> = {
  admin: ['read', 'write', 'delete', 'admin'],
  member: ['read', 'write'],
  viewer: ['read'],
};

function authorize(user: User, action: string, resource: Resource): boolean {
  const userPermissions = permissions[user.role];
  if (!userPermissions.includes(action)) return false;

  // Resource-level checks
  if (resource.ownerId && resource.ownerId !== user.id && user.role !== 'admin') {
    return false;
  }

  return true;
}
```

### Data Protection Patterns

**Encryption:**
- In transit: TLS 1.3 (enforce HTTPS)
- At rest: AES-256 for sensitive data

**Secrets management:**

```typescript
// NEVER in code
const apiKey = "sk-..." // BAD

// Environment variables (simple)
const apiKey = process.env.API_KEY; // OK

// Secret manager (production)
const apiKey = await secretManager.get('api-key'); // BEST
```

### Security Checklist (Pre-Deploy)

- [ ] Input validation on all user data
- [ ] Output encoding to prevent XSS
- [ ] Parameterized queries (no SQL injection)
- [ ] Authentication required for protected endpoints
- [ ] Authorization checked for each action
- [ ] Sensitive data encrypted at rest
- [ ] Secrets not in code or logs
- [ ] Rate limiting on public endpoints
- [ ] Security headers configured (CORS, CSP, etc.)
- [ ] Dependency vulnerabilities scanned

---

## 14. AI Engineering Standards

> Migrated from shared engineering playbook on 2026-03-18

### LLM Application Architecture

```
+-------------------------------------------------------------+
|                      APPLICATION LAYER                       |
|  +---------+  +---------+  +---------+  +-----------------+ |
|  | Router  |-> | Prompt  |-> |  Model  |-> | Output Parser   | |
|  |         |  | Builder |  |  Call   |  | + Validator     | |
|  +---------+  +---------+  +---------+  +-----------------+ |
|       ^                          ^              |           |
|  +---------+              +---------+    +-------------+   |
|  | Context |              | Tools/  |    | Guardrails  |   |
|  | Manager |              | Actions |    | + Fallback  |   |
|  +---------+              +---------+    +-------------+   |
+-------------------------------------------------------------+
```

**Core principles:**
- **Workflow-first design:** Map human process before adding AI
- **Structured I/O:** Schemas for all LLM inputs/outputs
- **Human-in-the-loop by default:** Confidence thresholds trigger review
- **Graceful degradation:** When LLM fails, fall back or route to human

### Prompt Engineering

**Prompt Structure:**

```
[SYSTEM CONTEXT]
You are a [role] that [primary function].
Your goal is to [specific objective].

Constraints:
- [Behavioral constraint]
- [Output format requirement]
- [Safety guardrail]

[TASK SPECIFICATION]
[Clear, unambiguous description]

[INPUT DATA]
<input_type>
[Structured data with delimiters]
</input_type>

[EXAMPLES]
<example>
Input: [Representative input]
Output: [Expected output]
</example>

[OUTPUT FORMAT]
Respond with JSON matching this schema:
{
  "field": "description"
}
```

**Prompt Quality Checklist:**

- [ ] Role clearly defined with behavioral boundaries
- [ ] Task unambiguous (only one interpretation)
- [ ] Input structured with consistent delimiters
- [ ] Output schema explicit with required fields
- [ ] Edge cases addressed
- [ ] Refusal behavior specified
- [ ] Token budget considered
- [ ] Adversarial inputs tested
- [ ] Version controlled

### RAG Systems

**Retrieval quality hierarchy:**

1. **Chunk quality > quantity:** Fewer relevant chunks beat many mediocre ones
2. **Hybrid search:** Semantic (embeddings) + keyword (BM25)
3. **Reranking:** Cross-encoder on top-k improves precision
4. **Source attribution:** Every claim traces to a source

**Chunking strategies:**

| Content Type | Strategy | Chunk Size |
|--------------|----------|------------|
| Technical docs | Section-based | 500-1000 tokens |
| Conversations | Turn-based | Full turn + context |
| Legal/contracts | Clause-based | Full clause |
| Code | Function/class | Full unit |

**RAG implementation checklist:**

- [ ] Chunking preserves semantic units
- [ ] Metadata preserved for filtering
- [ ] Embedding model matches domain
- [ ] Index refresh strategy defined
- [ ] Retrieval metrics tracked
- [ ] Fallback when no relevant chunks
- [ ] Citations included in responses

### LLM Evaluation Framework

| Type | Purpose | When |
|------|---------|------|
| **Unit evals** | Single prompt quality | Every prompt change |
| **Integration evals** | End-to-end workflow | Before deploy |
| **Regression evals** | Catch degradation | CI/CD |
| **Adversarial evals** | Edge cases, attacks | Quarterly |
| **Human evals** | Subjective quality | Major changes |

**Golden test case requirements:**

Minimum 20-50 cases covering:
- Happy paths (typical inputs)
- Edge cases (boundary conditions)
- Refusal scenarios (out-of-scope)
- Ambiguous inputs (uncertainty handling)
- Adversarial inputs (manipulation attempts)

**Eval template:**

```typescript
interface EvalCase {
  id: string;
  input: { prompt: string; context?: string };
  expected: {
    outputSchema?: JSONSchema;
    shouldContain?: string[];
    shouldNotContain?: string[];
    shouldRefuse?: boolean;
  };
  metadata: {
    category: 'happy_path' | 'edge_case' | 'adversarial';
    priority: 'critical' | 'high' | 'medium';
  };
}
```

### LLM Production Patterns

**Prompt versioning:**

```typescript
// Track prompt versions
const PROMPTS = {
  'analysis-v1': { template: '...', model: 'claude-3-5-sonnet' },
  'analysis-v2': { template: '...', model: 'claude-3-5-sonnet' },
};

// Log which version was used
logger.info('LLM call', {
  promptVersion: 'analysis-v2',
  requestId: req.id,
});
```

**A/B testing prompts:**

```typescript
async function analyzeWithExperiment(input: Input) {
  const variant = Math.random() < 0.1 ? 'v2' : 'v1'; // 10% to new version
  const result = await analyze(input, PROMPTS[`analysis-${variant}`]);

  trackExperiment({
    experiment: 'analysis-prompt',
    variant,
    success: result.isValid,
    latency: result.latencyMs,
  });

  return result;
}
```

**Model fallback chain:**

```typescript
const MODEL_CHAIN = [
  { model: 'claude-3-5-sonnet', timeout: 30000 },
  { model: 'claude-3-haiku', timeout: 15000 }, // Faster fallback
];

async function callWithFallback(prompt: string): Promise<Response> {
  for (const { model, timeout } of MODEL_CHAIN) {
    try {
      return await llm.complete(prompt, { model, timeout });
    } catch (error) {
      if (error instanceof TimeoutError || error instanceof RateLimitError) {
        logger.warn(`${model} failed, trying fallback`);
        continue;
      }
      throw error;
    }
  }
  throw new Error('All models failed');
}
```

**Streaming for long responses:**

```typescript
async function* streamAnalysis(input: Input) {
  const stream = await llm.stream(buildPrompt(input));

  let buffer = '';
  for await (const chunk of stream) {
    buffer += chunk;

    // Yield parseable chunks
    if (buffer.includes('\n')) {
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      for (const line of lines) {
        yield parseLine(line);
      }
    }
  }
}
```

### LLM Observability

**Required logging for every LLM call:**

```typescript
interface LLMCallLog {
  requestId: string;
  timestamp: string;

  // Model info
  model: string;
  promptTemplateId: string;
  promptVersion: string;

  // Usage
  inputTokens: number;
  outputTokens: number;
  latencyMs: number;

  // Status
  status: 'success' | 'error' | 'timeout' | 'rate_limited';
  errorType?: string;

  // Quality
  outputValid: boolean;

  // Cost
  costUsd: number;
}
```

**Metrics to track:**

| Metric | Alert Threshold |
|--------|-----------------|
| Latency p95 | >2x baseline |
| Error rate | >5% |
| Output validation rate | <95% |
| Cost per day | >2x average |
| Token usage anomalies | >3 std dev |

### LLM Cost Engineering

| Model | Input Cost | Output Cost | Use For |
|-------|------------|-------------|---------|
| Claude Sonnet | $3/1M | $15/1M | Default for most tasks |
| Claude Haiku | $0.25/1M | $1.25/1M | Simple tasks, high volume |
| Claude Opus | $15/1M | $75/1M | Complex reasoning (rare) |

**Cost optimization strategies:**

1. **Right-size the model:** Use Haiku for simple tasks
2. **Cache aggressively:** Same inputs = same outputs
3. **Batch when possible:** Multiple items in one call
4. **Trim context:** Only include relevant information
5. **Set max_tokens:** Prevent runaway responses
6. **Monitor and alert:** Catch cost anomalies early

---

## 15. Cloud Cost Engineering

> Migrated from shared engineering playbook on 2026-03-18

### Cloud Cost Principles

- **Measure before optimizing:** Know where money goes
- **Right-size resources:** Most instances are over-provisioned
- **Use reserved/committed capacity:** 30-60% savings for predictable workloads
- **Shut down unused resources:** Dev environments, preview deployments
- **Architect for cost:** Consider cost in design decisions

### Cost Optimization Checklist

- [ ] Resource utilization monitored (CPU, memory, storage)
- [ ] Unused resources identified and removed
- [ ] Auto-scaling configured appropriately
- [ ] Right instance types selected
- [ ] Reserved capacity for stable workloads
- [ ] Spot instances for fault-tolerant workloads
- [ ] Storage lifecycle policies configured
- [ ] Data transfer costs minimized
- [ ] Third-party service costs tracked
- [ ] Cost alerts configured

---

## 16. Code Review Standards (Reviewer Perspective)

> Migrated from shared engineering playbook on 2026-03-18

Section 5 of this playbook covers *receiving* code review. This section covers *giving* code review.

### Priority Focus

| Priority | Focus | Examples |
|----------|-------|----------|
| **P0** | Security vulnerabilities | Injection, auth bypass, data exposure |
| **P1** | Correctness | Logic errors, race conditions, data corruption |
| **P2** | API contracts | Breaking changes, type safety, error handling |
| **P3** | Performance | N+1 queries, blocking operations, memory leaks |
| **P4** | Maintainability | Complexity, naming, documentation |

### Review Checklist

- [ ] Does this do what it's supposed to do?
- [ ] Are there security implications?
- [ ] Are edge cases handled?
- [ ] Is error handling appropriate?
- [ ] Are there tests for new functionality?
- [ ] Is the code readable and maintainable?
- [ ] Are there performance concerns?

### Review Response Template

```markdown
## Review Summary

**Status:** [Approve / Request Changes / Discuss]

### Must Fix (Blocking)
- [Security/correctness issues]

### Should Fix (Non-blocking)
- [Performance/maintainability issues]

### Consider (Suggestions)
- [Style/preference items]

### What's Good
- [Positive feedback]
```

---

## 17. Architecture Decision Records (ADR)

> Migrated from shared engineering playbook on 2026-03-18

```markdown
# ADR-001: [Title]

## Status
[Proposed | Accepted | Deprecated | Superseded by ADR-XXX]

## Context
[What is the issue we're seeing that motivates this decision?]

## Decision
[What is the change we're proposing and/or doing?]

## Consequences
[What becomes easier or more difficult because of this change?]

## Alternatives Considered
[What other options were evaluated?]
```

Note: The Solutions Architect agent definition contains a more detailed ADR template with cost impact and review date fields. Use that version for production ADRs.

---

## 18. Production Readiness Checklist

> Migrated from shared engineering playbook on 2026-03-18

**Functionality:**
- [ ] Feature complete per requirements
- [ ] Automated tests passing
- [ ] Manual testing completed
- [ ] Edge cases verified

**Reliability:**
- [ ] Error handling comprehensive
- [ ] Graceful degradation implemented
- [ ] Timeouts configured
- [ ] Retry logic appropriate

**Observability:**
- [ ] Logging in place
- [ ] Metrics exposed
- [ ] Alerts configured
- [ ] Dashboards created

**Security:**
- [ ] Security review completed
- [ ] No secrets in code
- [ ] Input validation present
- [ ] Access controls verified

**Operations:**
- [ ] Deployment procedure documented
- [ ] Rollback procedure tested
- [ ] Runbook created
- [ ] On-call notified

---

## 19. Reusable Patterns

> Migrated from shared engineering playbook on 2026-03-18

### Document Processing Pipeline

```typescript
// Common pattern for AI document analysis
interface DocumentPipeline {
  // 1. Ingestion
  ingest(file: File): Promise<Document>;

  // 2. Extraction
  extract(doc: Document): Promise<ExtractedContent>;

  // 3. Chunking
  chunk(content: ExtractedContent): Promise<Chunk[]>;

  // 4. Embedding (if RAG)
  embed(chunks: Chunk[]): Promise<EmbeddedChunk[]>;

  // 5. Analysis
  analyze(chunks: Chunk[], query: string): Promise<Analysis>;

  // 6. Output formatting
  format(analysis: Analysis, outputFormat: OutputFormat): Promise<Output>;
}
```

### Workflow Automation Pattern

```typescript
// Common pattern for AI-assisted workflow automation
interface WorkflowAutomation {
  // Trigger detection
  onTrigger(event: TriggerEvent): Promise<void>;

  // Context gathering
  gatherContext(trigger: TriggerEvent): Promise<WorkflowContext>;

  // AI decision/generation
  process(context: WorkflowContext): Promise<ProcessResult>;

  // Human review (if needed)
  requestReview?(result: ProcessResult): Promise<ReviewDecision>;

  // Action execution
  execute(result: ProcessResult): Promise<ExecutionResult>;

  // Logging and learning
  log(execution: ExecutionResult): Promise<void>;
}
```

### Integration Pattern

```typescript
// Common pattern for external service integration
class ExternalServiceIntegration {
  constructor(
    private config: ServiceConfig,
    private circuitBreaker: CircuitBreaker,
    private cache: Cache,
    private logger: Logger
  ) {}

  async call<T>(
    operation: string,
    params: Record<string, unknown>
  ): Promise<T> {
    const cacheKey = `${operation}:${hash(params)}`;

    // Check cache
    const cached = await this.cache.get<T>(cacheKey);
    if (cached) return cached;

    // Call with circuit breaker
    const result = await this.circuitBreaker.execute(async () => {
      const response = await this.makeRequest(operation, params);
      return this.parseResponse<T>(response);
    });

    // Cache result
    await this.cache.set(cacheKey, result, this.config.cacheTTL);

    return result;
  }
}
```

---

## 20. Default Tech Stack (Extended)

> Migrated from shared engineering playbook on 2026-03-18

| Layer | Default | Notes |
|-------|---------|-------|
| **Language** | TypeScript | Type safety, tooling |
| **Framework** | Next.js (App Router) | Full-stack React |
| **API** | Next.js API routes / tRPC | Type-safe |
| **Database** | PostgreSQL | Via Supabase |
| **ORM** | Prisma | Type safety, migrations |
| **Auth** | Clerk | Easy, secure |
| **Storage** | Supabase Storage | Or S3 for scale |
| **LLM** | Claude API | Anthropic |
| **Vector DB** | pgvector or Pinecone | Based on scale |
| **Cache** | Redis (Upstash) | Serverless-friendly |
| **Observability** | Structured logging + Sentry | |
| **Deployment** | Vercel | Preview deploys |
| **CI/CD** | GitHub Actions | |

---

## 21. Estimation Framework

> Migrated from shared engineering playbook on 2026-03-18

### Complexity/Effort Estimation

| Level | Description | Typical Duration |
|-------|-------------|------------------|
| **XS** | Configuration change, minor tweak | Hours |
| **S** | Single component, clear requirements | 1-2 days |
| **M** | Multiple components, some unknowns | 3-5 days |
| **L** | System-level change, significant unknowns | 1-2 weeks |
| **XL** | Cross-system, architectural change | 3-4 weeks |
| **XXL** | Major initiative, needs decomposition | 4+ weeks |

### Estimation Template

```markdown
## Technical Estimate: [Project/Feature]

### Scope Understanding
[Brief restatement of what's being built]

### Complexity Assessment
**Level:** [XS/S/M/L/XL/XXL]

**Confidence:** [High/Medium/Low]

### Breakdown
| Component | Effort | Risk | Notes |
|-----------|--------|------|-------|
| [Component 1] | [Days] | [H/M/L] | [Notes] |
| [Component 2] | [Days] | [H/M/L] | [Notes] |

### Total Estimate
- **Optimistic:** [X days]
- **Expected:** [Y days] (use this for planning)
- **Pessimistic:** [Z days]

### Assumptions
- [Assumption 1]
- [Assumption 2]

### Risks
- [Risk 1] — Mitigation: [Action]
- [Risk 2] — Mitigation: [Action]

### Dependencies
- [External dependency 1]
- [Internal dependency 1]
```

---

## 22. Technology Evaluation Template

> Migrated from shared engineering playbook on 2026-03-18

Note: The Solutions Architect agent definition contains the full RADAR Framework for technology evaluation. This template is a lighter-weight format for quick assessments.

```markdown
## Evaluation: [Technology/Approach]

### Problem Being Solved
[Clear problem statement]

### Options Considered
1. [Option A] — [Brief description]
2. [Option B] — [Brief description]
3. [Option C] — [Brief description]

### Evaluation Criteria
| Criterion | Weight | Option A | Option B | Option C |
|-----------|--------|----------|----------|----------|
| [Criterion 1] | [H/M/L] | [Score] | [Score] | [Score] |
| [Criterion 2] | [H/M/L] | [Score] | [Score] | [Score] |

### Recommendation
[Recommended option with rationale]

### Tradeoffs
- **Benefits:** [What we gain]
- **Costs:** [What we pay—complexity, learning curve, vendor risk]
- **Risks:** [What could go wrong]

### Implementation Notes
[Any guidance for implementation]
```

---
