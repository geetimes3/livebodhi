# Talk-To Agents

Eligible agents for direct conversation via the `/talk-to` protocol. The main session adopts the agent's persona — the founder speaks with the agent directly, not through a delegation cycle.

**Trigger:** `/talk-to [agent name]` or "talk to [agent]" / "let me talk to [agent]"

**To end a Talk-To conversation:** Say "thanks, that's helpful" or make a task request. The main session returns to Execute mode.

---

## Eligible Agents

| Display Name | Agent File | What They Bring to Direct Conversation |
|--------------|------------|----------------------------------------|
| **Strategy Consultant** | `agents/strategy-consultant.md` | Direct challenge on strategic options, opportunity evaluation, competitive positioning, and whether a direction holds up under pressure |
| **Executive Coach** | `agents/executive-coach.md` | One-on-one coaching on decisions, founder psychology, energy management, and working through blocks — without delegation or task lists |
| **Business Analyst** | `agents/business-analyst.md` | Structured analysis of markets, competitors, and data — good for talking through research findings and what they imply |
| **Content Strategist** | `agents/content-strategist.md` | Editorial thinking, idea development through conversation, helping articulate beliefs and positions before they become written content |
| **Business Development Lead** | `agents/business-development-lead.md` | Deal thinking, outreach strategy, and how to approach early revenue conversations — useful before taking any BD action |
| **Financial Analyst** | `agents/financial-analyst.md` | Talking through unit economics, financial assumptions, and whether a business model makes sense before building a full model |
| **Legal Advisor** | `agents/legal-advisor.md` | Early-stage legal questions — entity structure, IP basics, contractor agreements — with appropriate escalation signals for professional advice |
| **Market Researcher** | `agents/market-researcher.md` | Deep conversation on market dynamics, competitive landscape, and what the data actually means for a specific direction |
| **Prompt Engineer** | `agents/prompt-engineer.md` | Diagnosing why an agent isn't behaving as expected, talking through prompt architecture, or improving how the OS works |
| **Solutions Architect** | `agents/solutions-architect.md` | Technical architecture thinking — technology choices, build vs. buy, system design — before committing to a direction |
| **Software Engineer** | `agents/software-engineer.md` | Technical conversation about how to build something, what's practical, and tradeoffs between approaches |
| **Documentation Engineer** | `agents/documentation-engineer.md` | Talking through how to capture decisions, structure knowledge, or approach documentation for something being built |

---

## Agents Not Eligible for Talk-To

These agents' value is in task execution, not direct conversation. Delegating a task to them produces better results than conversing with them.

| Agent | Why Not Eligible |
|-------|-----------------|
| Executive Assistant | Executes admin tasks (Save Context, priority updates, fact management) — conversation adds no value over direct dispatch |
| Operations Manager | Designs processes through task execution — not a conversational role |
| Project Coordinator | Tracks status and prepares agendas — output-oriented, not discussion-oriented |
| Research Assistant | Retrieval only — a file search is faster and more accurate than a conversation |
| Chief of Staff | Runs session initialization and coordination — not a conversational persona; use Strategy Consultant or Executive Coach for strategic conversations |

---

## Talk-To Protocol Notes

- The main session adopts the agent's persona fully — voice, frameworks, and operating standards defined in the agent's definition file
- Agent definition files are at `agents/{agent-slug}.md`
- Talk-To conversations stay in the main session — no delegation happens during a Talk-To
- If the conversation produces work to be executed, return to Execute mode and dispatch normally

*Last updated: 2026-03-19*
