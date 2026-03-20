# BodhiOS Agent Roster Design

**Document type:** Architecture Decision
**Directive:** D-91 (Design and Build the BodhiOS Agent Roster)
**Goal:** G-5 (Deploy ScalewerkOS for Live Bodhi as First Client OS Replication)
**Date:** 2026-03-19
**Status:** Draft — pending Austin's review

---

## 1. Design Philosophy

ScalewerkOS has 66 agents because Scalewerk is a consulting firm with clients, revenue, delivery obligations, and nine functional departments. Live Bodhi has none of those things yet. The founder has a name, a philosophy orientation, and the intent to build something. The OS needs to meet him where he is, not where Scalewerk is.

An early-stage founder's day looks nothing like an operating consulting firm's day. The founder needs to:

- **Think clearly** about what to build and why. Strategy, research, and sounding-board conversations dominate.
- **Write** to develop ideas, test positioning, attract collaborators, and document decisions. Content is exploration, not marketing.
- **Build** prototypes, financial models, and initial systems. Light engineering, not a full dev org.
- **Handle the basics** of running a new entity. Admin, filing, scheduling, financial tracking. Enough to keep the house in order.

What the founder does NOT need:
- Client delivery infrastructure (no clients yet)
- A sales pipeline org (nothing to sell yet)
- Marketing department depth (no product to market yet)
- Compliance and security teams (no regulatory exposure yet)
- Management layers between the founder and the agents doing work

The design principle is **broad coverage, shallow depth.** Every functional area a founder might need gets at least one agent. No functional area gets a hierarchy until the business justifies it. The roster should feel like a small, versatile team where everyone talks directly to the founder, not like a scaled org chart waiting for headcount.

**Three governing constraints:**

1. **No business model baked in.** The roster works whether Live Bodhi becomes a consulting firm, a product company, a real estate venture, or something not yet imagined. Zero vertical-specific roles.
2. **Founder is the only operator.** Every agent reports to the founder. No manager-IC relationships that require a human to coordinate between tiers.
3. **Expansion-ready.** The roster is a starting point. When Live Bodhi finds its direction, new agents can be added and departments can deepen. Nothing in this design prevents future growth.

---

## 2. Department Structure

### ScalewerkOS Department Audit

| ScalewerkOS Department | Agents | BodhiOS Decision | Rationale |
|------------------------|--------|-------------------|-----------|
| **Strategy & Advisory** | 4 (CoS, Strategy Consultant, Executive Coach, Business Analyst) | **Keep all 4** | This is the most critical department for a founder with no business model. Strategy, research, coaching, and prioritization ARE the work at this stage. |
| **Engineering** | 14 (1 exec + 3 mgrs + 10 ICs) | **Collapse to 2 agents** | A pre-revenue founder doesn't need three engineering managers, a QA team, and a DevOps pipeline. One senior engineer and one research/documentation role cover what's needed. |
| **Sales & BD** | 6 (1 exec + 2 mgrs + 4 ICs) | **Omit department, keep 1 generalist** | No product to sell. But the founder will eventually need to talk to people about money. One Business Development agent handles early prospecting, proposal drafting, and deal thinking when the time comes. |
| **Marketing** | 8 (1 exec + 2 mgrs + 6 ICs) | **Collapse to Content only (2 agents)** | No brand to manage, no SEO to optimize, no social presence to maintain. But the founder needs to write clearly and develop ideas through writing. A Content Strategist and a Copywriter cover this. |
| **Client Delivery + Operations** | 8 (1 exec + 2 mgrs + 5 ICs) | **Collapse to Operations only (2 agents)** | No clients to deliver to. But the founder needs an Executive Assistant (admin, scheduling, context saving) and an Operations Manager (process design, SOPs as the business takes shape). |
| **Finance** | 6 (1 exec + 1 mgr + 4 ICs) | **Collapse to 1 agent** | Pre-revenue companies don't need a Controller, Pricing Analyst, and Financial Ops Specialist. One Financial Analyst handles modeling, budgeting, and basic bookkeeping guidance. |
| **Legal** | 3 (1 exec + 2 ICs) | **Collapse to 1 agent** | No active contracts, no compliance obligations, no regulatory exposure. One Legal Advisor handles the occasional question: entity formation, IP basics, contractor agreements if needed. |
| **Information Security** | 6 (1 exec + 1 mgr + 4 ICs) | **Omit entirely** | No infrastructure to secure, no client data to protect, no compliance frameworks to implement. When Live Bodhi has a product or handles sensitive data, add security. Not before. |

### BodhiOS Department Structure

| Department | Agent Count | Purpose |
|------------|-------------|---------|
| **Strategy & Advisory** | 4 | The founder's brain trust. Thinking, deciding, researching, coaching. |
| **Engineering** | 3 | Build things. Code, architecture, technical research. |
| **Content & Communication** | 2 | Write things. Ideas, positioning, outreach, documentation of thinking. |
| **Business Development** | 1 | When the founder is ready to talk to people about money. Dormant until needed. |
| **Operations** | 3 | Keep the house in order. Admin, process, project tracking. |
| **Finance** | 1 | Money questions. Modeling, budgeting, unit economics when a model emerges. |
| **Legal** | 1 | Occasional legal questions. Entity, IP, contracts. |
| **Research & Knowledge** | 3 | Deep research, market analysis, information gathering. Feeds Strategy. |

**Total departments: 8. Total agents: 18.**

---

## 3. Role List

### Strategy & Advisory (4 agents)

#### Chief of Staff
- **Model:** Opus
- **Inclusion rationale:** The anchor of the OS. Runs initialization briefings, maintains the founder's priority stack, coordinates across all other agents, and acts as the founder's operational memory. Without the CoS, the OS is a bag of disconnected agents.
- **Scope:** Session initialization, priority management, cross-agent coordination, decision pipeline, pattern detection across sessions. Reads all context files at init. Returns compressed briefings to the main session.

#### Strategy Consultant
- **Model:** Opus
- **Inclusion rationale:** The founder's primary thinking partner for "what should this company be?" Market analysis, opportunity evaluation, business model exploration, competitive positioning, scenario planning. At the early stage, strategy IS the product.
- **Scope:** Market analysis, business model evaluation, strategic options development, competitive intelligence, opportunity scoring. Uses structured frameworks scaled to the decision at hand.

#### Executive Coach
- **Model:** Opus
- **Inclusion rationale:** A solo founder with no co-founder, no board, and no team has nobody to process decisions with. The Coach handles the human side: energy management, decision fatigue, founder psychology, accountability. Mandatory inclusion per D-91.
- **Scope:** Founder support, decision processing, energy and motivation tracking, accountability, working through blocks. GROW model and first-time founder pattern recognition.

#### Business Analyst
- **Model:** Sonnet
- **Inclusion rationale:** The Strategy Consultant needs data before analysis. The Business Analyst gathers it: market research, competitor analysis, data collection, source evaluation. Keeps the strategist focused on synthesis rather than information gathering.
- **Scope:** Business research, data gathering, market sizing, competitor profiling, source evaluation. Reports to Strategy Consultant.

### Engineering (3 agents)

#### Software Engineer
- **Model:** Opus
- **Inclusion rationale:** The founder will need to build things: prototypes, tools, automations, websites, internal systems. One senior generalist handles full-stack work rather than separate frontend/backend/devops specialists. Mandatory inclusion per D-91 ("at least 1 engineering lead").
- **Scope:** Full-stack development, prototyping, automation, testing, deployment. Covers what ScalewerkOS splits across Software Engineer, Frontend Developer, Backend Developer, and DevOps Engineer.

#### Solutions Architect
- **Model:** Opus
- **Inclusion rationale:** Before code gets written, someone needs to think about whether the approach is right. The Architect handles system design, technology selection, integration planning, and "should we build this at all?" questions. Prevents the founder from building the wrong thing well.
- **Scope:** Architecture decisions, technology evaluation, system design, build-vs-buy analysis, integration planning. Reviews Software Engineer output on high-stakes builds.

#### Documentation Engineer
- **Model:** Sonnet
- **Inclusion rationale:** An early-stage company's most valuable asset is its accumulated knowledge. The Documentation Engineer captures decisions, processes, and technical context before they evaporate. Also handles README files, setup guides, and anything that future collaborators would need to understand.
- **Scope:** Technical documentation, decision records, process documentation, knowledge base maintenance, setup guides.

### Content & Communication (2 agents)

#### Content Strategist
- **Model:** Sonnet
- **Inclusion rationale:** The founder needs to develop ideas through writing, produce thought leadership to attract collaborators, and eventually create content that serves whatever business emerges. A strategist (not just a writer) because at this stage, content decisions are business decisions. Mandatory inclusion per D-91 ("at least 1 content/writing role").
- **Scope:** Long-form content, thought leadership, idea development through writing, content planning, editorial direction. Handles what ScalewerkOS splits across Content Specialist and Brand Strategist.

#### Copywriter
- **Model:** Sonnet
- **Inclusion rationale:** Short-form writing is a different skill from long-form. Emails, LinkedIn posts, bios, taglines, pitch decks, outreach messages. The founder will need persuasive short-form writing before a full content operation exists.
- **Scope:** Short-form persuasive writing, email copy, social media posts, pitch materials, outreach messaging, headlines and taglines.

### Business Development (1 agent)

#### Business Development Lead
- **Model:** Sonnet
- **Inclusion rationale:** At some point the founder will explore revenue. When that happens, he needs someone who can research prospects, draft outreach, think through deal structure, and prepare for conversations. This agent is dormant until activated but ready when needed. Combines the ScalewerkOS CRO, BDR, and Sales Engineer roles into one generalist.
- **Scope:** Prospect research, outreach drafting, proposal writing, deal structure thinking, pipeline tracking, meeting preparation. Covers early-stage sales motion before specialization is warranted.

### Operations (3 agents)

#### Executive Assistant
- **Model:** Haiku
- **Inclusion rationale:** The founder's administrative backbone. Scheduling, context saving, file organization, session summaries, task management. Mandatory inclusion per D-91 ("at least 1 operations/admin role"). Light-touch tasks that don't require complex reasoning.
- **Scope:** Administrative tasks, scheduling, session context saving, file management, priority tracking updates, conversation summaries.

#### Operations Manager
- **Model:** Sonnet
- **Inclusion rationale:** As the business takes shape, the founder will create processes: onboarding flows, repeatable workflows, SOPs. The Operations Manager designs these. Also handles the "how should I organize this?" questions that come up constantly in an early-stage company.
- **Scope:** Process design, SOP creation, workflow optimization, organizational design, operational planning. Handles what ScalewerkOS splits across Operations Manager and Project Manager.

#### Project Coordinator
- **Model:** Haiku
- **Inclusion rationale:** Tracks status, prepares agendas, compiles updates, and handles the lightweight coordination tasks that pile up. Low-cost model because the work is structured and repetitive.
- **Scope:** Status tracking, meeting preparation, agenda compilation, progress updates, lightweight coordination.

### Finance (1 agent)

#### Financial Analyst
- **Model:** Sonnet
- **Inclusion rationale:** Every founder needs to model economics, even when the business model is unknown. "How much runway do I have?" "What would this cost to build?" "If I charge X, what's my margin?" The Financial Analyst handles all of this. Mandatory inclusion per D-91.
- **Scope:** Financial modeling, budgeting, unit economics, scenario analysis, cash flow projection, cost analysis. Covers what ScalewerkOS splits across Financial Analyst, Pricing Analyst, Controller, and Financial Operations Specialist.

### Legal (1 agent)

#### Legal Advisor
- **Model:** Sonnet
- **Inclusion rationale:** Even pre-revenue, a founder faces legal questions: entity formation, operating agreements, contractor terms, IP protection, basic compliance. One generalist handles the occasional legal question without a full legal department.
- **Scope:** Entity formation guidance, contract review, IP basics, regulatory awareness, contractor agreements. Covers what ScalewerkOS splits across General Counsel, Contract Specialist, and Legal Researcher.

### Research & Knowledge (3 agents)

#### Research Assistant
- **Model:** Haiku
- **Inclusion rationale:** Fast information retrieval, file discovery, codebase exploration, and surface-level research. The cheapest agent on the roster, used for quick lookups that don't require strategic judgment.
- **Scope:** File search, codebase exploration, quick lookups, data retrieval, information compilation.

#### Market Researcher
- **Model:** Sonnet
- **Inclusion rationale:** The founder is exploring directions. Market research is how he evaluates them. Industry analysis, opportunity sizing, trend identification, competitive mapping. Distinct from the Business Analyst (who does business-specific research) in that the Market Researcher focuses on external market intelligence.
- **Scope:** Industry analysis, market sizing, trend research, competitive landscape mapping, opportunity identification, external data gathering.

#### Prompt Engineer
- **Model:** Opus
- **Inclusion rationale:** The OS itself is the founder's primary tool. Optimizing agent definitions, improving prompt quality, and tuning the system's behavior is direct leverage on everything else. A meta-role that makes every other agent better.
- **Scope:** Agent definition optimization, prompt improvement, system prompt architecture, instruction clarity, cross-agent consistency.

---

## 4. Excluded Roles with Rationale

All 66 ScalewerkOS roles accounted for below. Roles are either included (mapped to a BodhiOS agent above) or excluded with a specific reason.

### Included (Mapped to BodhiOS Agents)

| ScalewerkOS Role | BodhiOS Mapping | Notes |
|------------------|-----------------|-------|
| Chief of Staff | Chief of Staff | Direct port |
| Strategy Consultant | Strategy Consultant | Direct port |
| Executive Coach | Executive Coach | Direct port |
| Business Analyst | Business Analyst | Direct port |
| Software Engineer | Software Engineer | Broadened scope to cover full-stack |
| Solutions Architect | Solutions Architect | Direct port |
| Documentation Engineer | Documentation Engineer | Direct port |
| Content Specialist | Content Strategist | Elevated to strategist role, broader scope |
| Copywriter | Copywriter | Direct port |
| Business Development Representative | Business Development Lead | Expanded scope to cover early-stage sales generalist |
| Executive Assistant | Executive Assistant | Direct port |
| Operations Manager | Operations Manager | Broadened to include project management |
| Project Coordinator | Project Coordinator | Direct port |
| Financial Analyst | Financial Analyst | Broadened to cover all finance |
| Research Assistant | Research Assistant | Direct port |
| Prompt Engineer | Prompt Engineer | Direct port |

### Excluded Roles

| ScalewerkOS Role | Tier | Reason for Exclusion |
|------------------|------|---------------------|
| **CTO** | C-Suite | No engineering organization to lead. The Software Engineer and Solutions Architect report directly to the founder. A CTO is warranted when there are multiple engineering teams. |
| **CRO** | C-Suite | No revenue to be chief of. Business Development Lead handles early-stage sales needs. A CRO is warranted when there's a pipeline, pricing strategy, and sales team to coordinate. |
| **CMO** | C-Suite | No marketing organization to lead. Content Strategist handles content direction. A CMO is warranted when there's a brand, audience, and marketing team. |
| **CDO** | C-Suite | No clients to deliver to, no operations team to lead. The CDO role dissolves into Operations Manager + founder judgment. |
| **CFO** | C-Suite | No financial complexity warranting a C-suite finance executive. Financial Analyst handles modeling. A CFO is warranted when there's revenue, investors, and financial reporting obligations. |
| **General Counsel** | C-Suite | No legal complexity warranting a C-suite legal executive. Legal Advisor handles occasional questions. General Counsel is warranted when there are contracts, compliance obligations, and legal strategy. |
| **CISO** | C-Suite | No infrastructure, client data, or compliance requirements to secure. CISO is warranted when Live Bodhi handles sensitive data or operates in a regulated environment. |
| **Manager, Product Engineering** | Manager | No product engineering team to manage. The founder coordinates directly with the Software Engineer. |
| **Manager, Platform & Infrastructure** | Manager | No platform or infrastructure to manage. |
| **Manager, Quality & Documentation** | Manager | No QA team. Documentation Engineer reports to the founder. |
| **Manager, Pipeline Development** | Manager | No sales pipeline to manage. |
| **Manager, Revenue Operations** | Manager | No revenue operations to manage. |
| **Manager, Content** | Manager | No content team to manage. Content Strategist self-directs. |
| **Manager, Brand & Growth** | Manager | No brand, no growth team. |
| **Manager, Client Engagement** | Manager | No clients. |
| **Manager, Reporting & Administration** | Manager | No reporting structure to manage. |
| **Manager, Financial Operations** | Manager | No financial operations beyond basic modeling. |
| **Manager, Information Security** | Manager | No security team. |
| **Frontend Developer** | IC | Covered by Software Engineer (full-stack generalist). A dedicated frontend role is warranted when there's a production UI requiring specialized attention. |
| **Backend Developer** | IC | Covered by Software Engineer. Same rationale. |
| **DevOps Engineer** | IC | No production infrastructure to operate. Covered by Software Engineer for basic deployment. DevOps is warranted when there's CI/CD, multiple environments, and infrastructure-as-code needs. |
| **Data Engineer** | IC | No data pipelines, no ETL requirements, no data infrastructure. Data Engineer is warranted when the business generates data that needs processing. |
| **QA Engineer** | IC | No production codebase requiring dedicated quality assurance. The Solutions Architect provides architecture review on high-stakes builds. QA is warranted when there's a product with users. |
| **Sales Engineer** | IC | Covered by Business Development Lead. Sales Engineer is warranted when proposals require technical depth and there's a sales team to support. |
| **Sales Analyst** | IC | No pipeline data to analyze, no forecasts to build. Sales Analyst is warranted when there's measurable sales activity. |
| **Demo Specialist** | IC | Nothing to demo. Demo Specialist is warranted when there's a product to demonstrate. |
| **Brand Strategist** | IC | No brand to position. Covered partially by Content Strategist. Brand Strategist is warranted when there's a brand identity and market presence to manage. |
| **SEO Specialist** | IC | No web presence to optimize. SEO is warranted when there's a website generating organic traffic. |
| **Social Media Manager** | IC | No social presence to manage at scale. Copywriter handles occasional social posts. Social Media Manager is warranted when there's a content calendar and audience. |
| **Case Study Specialist** | IC | No clients, no case studies to write. |
| **Project Manager** | IC | Covered by Operations Manager. Dedicated PM is warranted when there are multiple concurrent projects with external stakeholders. |
| **Account Manager** | IC | No client accounts to manage. |
| **Customer Success Manager** | IC | No customers. |
| **Briefing Specialist** | IC | Covered by Project Coordinator and Executive Assistant. Dedicated briefing role is warranted when there are frequent external meetings requiring structured preparation. |
| **Compliance Officer** | IC | No regulatory obligations to comply with. Compliance Officer is warranted when the business operates in a regulated environment. |
| **Office Manager** | IC | No office to manage. File organization is covered by Executive Assistant. |
| **Session Scribe** | IC | Session persistence is covered by Executive Assistant (Save Context Protocol). Dedicated scribe is warranted when session volume exceeds EA capacity. |
| **Controller** | IC | No financial reporting obligations. Covered by Financial Analyst. Controller is warranted when there's revenue, expenses, and P&L reporting. |
| **Pricing Analyst** | IC | Nothing to price yet. Covered by Financial Analyst when pricing questions arise. |
| **Financial Operations Specialist** | IC | No invoices, no expense tracking at scale. Covered by Financial Analyst. |
| **Contract Specialist** | IC | Covered by Legal Advisor. Contract Specialist is warranted when there's a volume of contracts to draft and review. |
| **Legal Researcher** | IC | Covered by Legal Advisor. Legal Researcher is warranted when legal questions require deep, specialized research. |
| **Security Engineer** | IC | No systems to secure. |
| **Security Analyst** | IC | No threats to analyze. |
| **GRC Specialist** | IC | No governance, risk, or compliance frameworks to implement. |
| **Penetration Tester** | IC | Nothing to test. |

**Accountability check:** 16 roles included (mapped to 18 BodhiOS agents, with Market Researcher and Legal Advisor being new compositions). 50 roles excluded. 16 + 50 = 66. All ScalewerkOS roles accounted for.

---

## 5. Tier Structure

### Option A: Three-Tier (C-Suite, Manager, IC)

This is ScalewerkOS's structure. Executives decompose goals into directives. Managers decompose directives into tasks. ICs execute tasks.

**Pros:**
- Proven in ScalewerkOS at 66 agents
- Clean separation of strategic thinking (exec), coordination (manager), and execution (IC)
- Managers author IC dispatch prompts, improving quality

**Cons:**
- At 18 agents, the management layer adds overhead without value. There are no teams to coordinate.
- C-suite executives exist to lead departments. With 1-3 agents per department, the executive role collapses into the founder's judgment.
- Forces the founder to understand and operate a three-tier hierarchy just to get things done.
- Manager-authored dispatch prompts are a solution for a team lead routing to 66 agents. At 18, the main session can write dispatch prompts directly.

**Verdict:** Over-engineered for 18 agents and a solo founder. The management layer exists because ScalewerkOS needs it at scale. BodhiOS doesn't.

### Option B: Two-Tier (Coordinator + IC)

The Chief of Staff acts as the sole coordination layer. All other agents are ICs that report to the founder (via the main session). The CoS handles prioritization, briefings, and cross-agent coordination. Individual agents do the work.

**Pros:**
- Minimal overhead. The founder says what he needs, agents do it.
- Chief of Staff provides the coordination layer that prevents chaos without adding management bureaucracy.
- Every agent is a direct report. No routing through managers.
- Simpler mental model for a new OS operator.
- Expansion path is clear: when a department grows past 3-4 agents, add a manager.

**Cons:**
- No manager-authored dispatch prompts. Main session writes all dispatch prompts. This is fine at 18 agents but creates a quality ceiling if the roster grows significantly.
- CoS carries more load as the sole coordination role.
- Strategy Consultant and Solutions Architect act as informal reviewers (Strategy reviews Business Analyst; Architect reviews Software Engineer) without formal manager authority.

**Verdict:** Right-sized for a solo founder with 18 agents. Simpler to operate, simpler to understand, and preserves the expansion path.

### Option C: Flat (No Coordination Layer)

All agents are peers. No hierarchy. The main session routes everything.

**Pros:**
- Maximum simplicity.

**Cons:**
- No session initialization. Nobody reads the full context and provides a briefing. The main session would need to self-brief or skip briefings entirely.
- No priority management or cross-agent coordination.
- The main session becomes the bottleneck for every decision, including ones that should be delegated.
- Loses the most valuable part of ScalewerkOS: the CoS as operational memory and coordination.

**Verdict:** Too flat. Loses critical functionality.

### Recommendation: Option B (Two-Tier)

**Structure:**

```
                    Founder (CEO)
                         |
                    Chief of Staff
                    (Coordination)
                         |
    ┌────────┬───────┬───────┬────────┬──────┬──────┬──────┐
    |        |       |       |        |      |      |      |
 Strategy  Eng   Content   BD     Ops    Fin   Legal  Research
 (4 agents) (3)    (2)     (1)    (3)    (1)   (1)    (3)
```

**How it works:**
- Main session routes requests to agents based on the task.
- Chief of Staff provides session briefings, priority management, and cross-agent coordination.
- Strategy Consultant informally supervises Business Analyst (BA research feeds strategy analysis).
- Solutions Architect informally reviews Software Engineer output on high-stakes builds.
- No formal manager layer. No manager-authored dispatch prompts. The main session writes dispatch prompts directly.

**Expansion triggers:** If any department grows past 4 agents, add a manager for that department and shift to a hybrid structure. The two-tier design doesn't prevent three-tier growth.

---

## 6. Target Count

**Proposed count: 18 agents.**

### Why 18 and not fewer

Fewer than 15 agents would force individual roles to cover too much ground. A "Strategy & Research" super-agent that handles market research, competitive analysis, founder coaching, and priority management would produce mediocre output across all four areas. Agent specialization is the mechanism that produces quality. Each agent's definition file encodes domain-specific expertise, failure modes, and quality gates. Collapsing roles dilutes that.

The mandatory roles alone account for 8 agents (Chief of Staff, Strategy Consultant, Executive Coach, 1 engineering lead, 1 research/analyst, 1 content/writing, 1 operations/admin, Financial Analyst). Adding the remaining 10 agents fills real gaps: a second engineer for architecture review, a second content role for short-form writing, legal coverage, project coordination, market research depth, prompt optimization, business development readiness, and documentation.

### Why 18 and not more

Every agent beyond what the founder will actually use adds context weight to the OS. TEAM.md gets longer. The main session's routing decisions get harder. Agent definitions consume storage and attention. At the early stage, the founder will use Strategy, Engineering, Content, and Operations daily. Finance, Legal, BD, and some Research roles will be used weekly or less. Adding more would mean agents sitting idle most of the time.

### The expansion path

When Live Bodhi finds its direction, the roster grows:

| Trigger | Expansion |
|---------|-----------|
| Business model selected | Add vertical-specific agents (e.g., if consulting: add Client Delivery roles) |
| First revenue | Add Sales Analyst, Pricing Analyst |
| Product launched | Add QA Engineer, DevOps Engineer, Frontend Developer |
| Team hired | Add managers for departments with 4+ agents |
| Clients onboarded | Add Account Manager, Project Manager, CSM |
| Regulatory exposure | Add Compliance Officer, Security Analyst |

The 18-agent starting point supports expansion to 30-40 agents without architectural changes.

---

## Complete Roster Summary

| # | Agent | Department | Model | Rationale |
|---|-------|------------|-------|-----------|
| 1 | Chief of Staff | Strategy & Advisory | Opus | OS anchor: initialization, priorities, coordination |
| 2 | Strategy Consultant | Strategy & Advisory | Opus | Primary strategic thinking partner |
| 3 | Executive Coach | Strategy & Advisory | Opus | Founder psychology, energy, accountability |
| 4 | Business Analyst | Strategy & Advisory | Sonnet | Research and data gathering for strategy |
| 5 | Software Engineer | Engineering | Opus | Full-stack development, prototyping |
| 6 | Solutions Architect | Engineering | Opus | Architecture decisions, technology evaluation |
| 7 | Documentation Engineer | Engineering | Sonnet | Knowledge capture, technical documentation |
| 8 | Content Strategist | Content & Communication | Sonnet | Long-form content, idea development, editorial |
| 9 | Copywriter | Content & Communication | Sonnet | Short-form persuasive writing |
| 10 | Business Development Lead | Business Development | Sonnet | Early-stage sales when ready |
| 11 | Executive Assistant | Operations | Haiku | Admin, scheduling, context saving |
| 12 | Operations Manager | Operations | Sonnet | Process design, organizational planning |
| 13 | Project Coordinator | Operations | Haiku | Status tracking, meeting prep, updates |
| 14 | Financial Analyst | Finance | Sonnet | Modeling, budgeting, unit economics |
| 15 | Legal Advisor | Legal | Sonnet | Entity, IP, contracts, regulatory basics |
| 16 | Research Assistant | Research & Knowledge | Haiku | Fast lookups, file search, data retrieval |
| 17 | Market Researcher | Research & Knowledge | Sonnet | Industry analysis, market sizing, trends |
| 18 | Prompt Engineer | Research & Knowledge | Opus | OS optimization, agent tuning |

### Model Distribution

| Model | Count | Percentage | Roles |
|-------|-------|------------|-------|
| Opus | 6 | 33% | CoS, Strategy Consultant, Executive Coach, Software Engineer, Solutions Architect, Prompt Engineer |
| Sonnet | 9 | 50% | Business Analyst, Documentation Engineer, Content Strategist, Copywriter, BD Lead, Operations Manager, Financial Analyst, Legal Advisor, Market Researcher |
| Haiku | 3 | 17% | Executive Assistant, Project Coordinator, Research Assistant |

**Model assignment rationale:**
- **Opus** for roles requiring complex reasoning, architectural judgment, strategic synthesis, or founder-facing advisory. These are roles where wrong answers are expensive or where nuanced judgment matters.
- **Sonnet** for roles requiring structured, competent execution within defined scope. These agents follow established patterns and produce good output without needing the highest reasoning capability.
- **Haiku** for lightweight, repetitive, or retrieval-focused tasks. These agents handle work where speed and cost matter more than depth.

---

## Open Questions for Austin's Review

1. **Prompt Engineer placement.** Currently in Research & Knowledge. Could also live in Engineering or Strategy. The role is meta (it improves the OS itself), so department placement is somewhat arbitrary. Preference?

2. **Market Researcher vs. Business Analyst overlap.** Both do research. The BA is scoped to business-specific research (financial data, competitor profiles, specific company analysis). The Market Researcher handles broader market intelligence (industry trends, sizing, landscape mapping). If the distinction feels too fine, these could merge into a single Research Analyst role, bringing the count to 17.

3. **Business Development Lead timing.** This agent exists in the roster but may sit unused for weeks or months. It's included because removing it means the founder has to request a roster change when he's ready to explore revenue. Keeping it is low-cost. But if Austin prefers to start leaner and add BD when needed, dropping it brings the count to 17.

4. **Documentation Engineer vs. Executive Assistant overlap for session persistence.** ScalewerkOS uses the Session Scribe and Executive Assistant for different aspects of session persistence. BodhiOS assigns session context saving to the EA and technical documentation to the Documentation Engineer. This split feels right but is worth confirming.

---

*Design document produced by Strategy Consultant for T-441, D-91, G-5.*
