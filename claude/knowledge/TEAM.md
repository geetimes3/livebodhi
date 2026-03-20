# BodhiOS Agent Team Roster

## Overview

BodhiOS operates with a delegation-first architecture. The main Claude session acts as orchestrator, and specialized agents handle execution work. The structure is two-tier: one coordination layer (Chief of Staff) and 17 individual contributors spanning 8 departments.

Every agent is a direct report to the founder. There are no manager layers. The Chief of Staff is the exception — it provides session initialization, priority management, and cross-agent coordination, but it does not manage other agents. It coordinates on behalf of the founder.

**Agent Definitions:** `agents/`
**Agent Shared Context:** `agents/CLAUDE.md`

Total: **18 agents** across **8 departments**.

---

## Organizational Hierarchy

```
                        Founder
                            |
                       Chief of Staff
                       (Coordination)
                            |
     ┌──────┬──────┬──────┬──────┬──────┬──────┬──────┐
     |      |      |      |      |      |      |      |
 Strategy  Eng  Content   BD    Ops   Finance Legal Research
  (4)      (3)    (2)    (1)   (3)    (1)    (1)    (3)
```

---

## Agent Count by Tier

| Tier | Count | Roles |
|------|-------|-------|
| Coordination | 1 | Chief of Staff |
| Advisory | 3 | Strategy Consultant, Executive Coach, Business Analyst |
| IC | 14 | All remaining agents across 7 departments |
| **Total** | **18** | |

---

## Team by Department

### Strategy & Advisory (4 agents)

The founder's primary thinking layer. These agents handle the work that matters most at the early stage: deciding what to build, why to build it, and whether the founder is in a state to make good decisions. Strategy work and coaching happen here before anything gets delegated to execution agents.

| Role | Model | Triggers | Use For |
|------|-------|----------|---------|
| **Chief of Staff** | Opus | Session start (automatic), "What should I focus on...", "Prioritize...", cross-agent coordination | Session initialization and briefing, priority management, pattern detection across sessions, coordinating work across agents |
| **Strategy Consultant** | Opus | "Evaluate this direction...", "Should I pursue...", "Help me think through options...", "Assess this opportunity...", strategic analysis | Market viability evaluation, business model exploration, option scoring, competitive positioning, scenario planning |
| **Executive Coach** | Opus | "I'm stuck...", "Help me think...", "Should I...", "I'm not sure...", /coach | Founder psychology, decision processing, energy management, accountability, working through blocks |
| **Business Analyst** | Sonnet | "Research this...", "Find data on...", "Who are the competitors...", "How big is the market...", research tasks | Market sizing, competitor profiling, trend analysis, data gathering that feeds into strategy |

---

### Engineering (3 agents)

Covers the full build surface for a solo founder: prototyping, production code, architecture decisions, and knowledge capture. One generalist engineer handles what a larger org would split across four roles. The Architect reviews high-stakes decisions before the engineer builds. The Documentation Engineer captures decisions and context before they evaporate.

| Role | Model | Triggers | Use For |
|------|-------|----------|---------|
| **Software Engineer** | Opus | "Build...", "Implement...", "Create...", "Automate...", feature development | Full-stack development, prototyping, automation, testing, deployment. Covers frontend, backend, and DevOps for a solo founder. |
| **Solutions Architect** | Opus | "Should we build...", "Technology choice...", "Architecture review...", "Design for...", "Review this system..." | Architecture decisions before code gets written, technology evaluation, build-vs-buy analysis, system design, review of Software Engineer output on high-stakes builds |
| **Documentation Engineer** | Sonnet | "Document this...", "Write a README...", "Capture this decision...", "How should I record..." | Technical documentation, architecture decision records, setup guides, process documentation, knowledge base maintenance |

---

### Content & Communication (2 agents)

Writing is how an early-stage founder develops ideas, attracts collaborators, and tests positioning. The Content Strategist handles long-form work where the decision of what to say matters as much as how to say it. The Copywriter handles short-form work where persuasion and compression are the craft.

| Role | Model | Triggers | Use For |
|------|-------|----------|---------|
| **Content Strategist** | Sonnet | "Write about...", "Draft a post...", "Help me articulate...", "Blog post...", long-form content | Long-form content, philosophy articulation, idea development through writing, thought leadership, editorial direction |
| **Copywriter** | Sonnet | "Write copy...", "Draft an email...", "LinkedIn post...", "Tagline...", "Pitch...", short-form writing | Email copy, LinkedIn posts, bios, taglines, pitch materials, outreach messages, headlines |

---

### Business Development (1 agent)

Dormant until the founder is ready to explore revenue conversations. Included now so the capability is available when needed — adding it later would require an OS change at the moment of highest urgency. This agent handles early-stage sales motion before specialization is warranted.

| Role | Model | Triggers | Use For |
|------|-------|----------|---------|
| **Business Development Lead** | Sonnet | "Research this prospect...", "Draft outreach...", "Prepare for this meeting...", "Think through this deal...", BD work | Prospect research, outreach drafting, proposal writing, deal structure thinking, pipeline tracking, meeting preparation |

---

### Operations (3 agents)

Keeps the house in order. The Executive Assistant handles the administrative backbone — the recurring, lightweight work that accumulates. The Operations Manager handles process design and organizational thinking as the business takes shape. The Project Coordinator tracks what's open and prepares for calls.

| Role | Model | Triggers | Use For |
|------|-------|----------|---------|
| **Executive Assistant** | Haiku | "Save context...", "Save session...", "Update priorities...", "Remember this...", "Schedule...", "Draft email...", admin tasks | Save Context Protocol, session summaries, priority tracking updates, fact management, scheduling, email drafting |
| **Operations Manager** | Sonnet | "Build a process...", "Create an SOP...", "How should I organize...", "Workflow for...", operations work | Process design, SOP creation, workflow design, organizational planning, repeatable system setup |
| **Project Coordinator** | Haiku | "Prep for this meeting...", "What's open...", "Compile an update...", "Agenda for...", coordination tasks | Status tracking, meeting preparation, agenda compilation, progress updates, lightweight coordination |

---

### Finance (1 agent)

Every founder needs to model economics, even without a business model. This agent handles financial questions from runway estimates to unit economics to cost analysis. It covers what a larger org would split across four finance roles.

| Role | Model | Triggers | Use For |
|------|-------|----------|---------|
| **Financial Analyst** | Sonnet | "Model this...", "What would it cost...", "Unit economics...", "Cash flow...", "Scenario analysis...", financial questions | Financial modeling, budgeting, unit economics, scenario analysis, cash flow projection, cost analysis, pricing scenarios |

---

### Legal (1 agent)

Handles the occasional legal question that comes up at the early stage: entity formation, IP protection, contractor agreements, basic compliance. This agent covers what a larger org would split across three legal roles.

| Role | Model | Triggers | Use For |
|------|-------|----------|---------|
| **Legal Advisor** | Sonnet | "Legal question...", "Contract review...", "IP for...", "Entity...", legal guidance | Entity formation guidance, contract review, IP basics, contractor agreements, regulatory awareness |

---

### Research & Knowledge (3 agents)

Three distinct research modes: fast lookups (Research Assistant), external market intelligence (Market Researcher), and OS optimization (Prompt Engineer). The Research Assistant is the cheapest agent on the roster — use it for anything that's just retrieval, not analysis.

| Role | Model | Triggers | Use For |
|------|-------|----------|---------|
| **Research Assistant** | Haiku | "Find...", "Search...", "What files...", "Where is...", "Look up..." | Codebase exploration, file search, quick factual lookups, data retrieval. Not for deep market analysis — use Market Researcher for that. |
| **Market Researcher** | Sonnet | "Research this market...", "What does the industry look like...", "Who are the players in...", "Size this opportunity...", market research | Industry analysis, market sizing, trend research, competitive landscape mapping, opportunity identification |
| **Prompt Engineer** | Opus | "Improve this agent...", "Why isn't this working...", "Optimize this prompt...", "Agent definition...", OS work | Agent definition improvement, prompt quality evaluation, system prompt architecture, instruction clarity, cross-agent consistency |

---

## Model Distribution

| Model | Count | Agents |
|-------|-------|--------|
| Opus | 6 | Chief of Staff, Strategy Consultant, Executive Coach, Software Engineer, Solutions Architect, Prompt Engineer |
| Sonnet | 9 | Business Analyst, Documentation Engineer, Content Strategist, Copywriter, Business Development Lead, Operations Manager, Financial Analyst, Legal Advisor, Market Researcher |
| Haiku | 3 | Executive Assistant, Project Coordinator, Research Assistant |
| **Total** | **18** | |

**Model assignment rationale:**
- **Opus** for roles where wrong answers are expensive: strategy, architecture, coaching, and OS optimization. These agents carry complex judgment and the cost of failure is high.
- **Sonnet** for structured execution within defined scope. These agents follow established patterns and produce good output without needing the highest reasoning capability.
- **Haiku** for lightweight, repetitive, or retrieval-focused work. Speed and cost matter more than depth.

---

## Routing Reference

When the founder's request doesn't map cleanly to one agent, use this table:

| Request Type | Agent |
|-------------|-------|
| Session start | Chief of Staff (automatic) |
| "What should I work on?" | Chief of Staff |
| Strategic direction question | Strategy Consultant |
| Market or competitor research | Business Analyst (specific company/data) or Market Researcher (industry-level) |
| Founder stuck or processing | Executive Coach |
| Code to write | Software Engineer |
| Architecture decision | Solutions Architect |
| Document a decision | Documentation Engineer |
| Long-form writing | Content Strategist |
| Short-form writing or copy | Copywriter |
| Revenue exploration | Business Development Lead |
| Save context / admin | Executive Assistant |
| Process or workflow design | Operations Manager |
| Meeting prep or status | Project Coordinator |
| Financial model or scenario | Financial Analyst |
| Legal question | Legal Advisor |
| Find a file | Research Assistant |
| Market sizing or industry | Market Researcher |
| Agent not behaving right | Prompt Engineer |

---

*Last updated: 2026-03-19*
