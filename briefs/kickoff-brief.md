# BodhiOS — Kickoff Brief

**Prepared by:** Austin Gebhardt, Scalewerk
**Date:** 2026-03-19

---

## What BodhiOS Is

BodhiOS is not a chatbot. It's an AI operating system — a structured system that lets you run your company through a team of specialized AI agents, each with a defined role, identity, and set of responsibilities.

The simplest analogy: Austin uses a system called ScalewerkOS to run Scalewerk. Every session starts with a Chief of Staff briefing, then he delegates to agents — a Sales Engineer who writes proposals, a Project Manager who tracks clients, a Strategy Consultant for decisions. The system has memory, a strategic hierarchy, and agents that do real work.

BodhiOS is the same architecture, built for Live Bodhi. Agents, context, philosophy, structure — all of it customized to you.

---

## What Gets Built

Seven components make up a complete BodhiOS deployment.

**Agent roster** — A set of AI specialists right-sized for an early-stage founder. Not the 66-agent structure Austin uses for a consulting firm — closer to 18, covering the roles that matter most when you're building from scratch: strategy, execution, writing, research, and coaching.

**CLAUDE.md** — The master configuration file. Every session starts here. It tells the OS who you are, what you're working on, what to prioritize, and how to initialize. Think of it as the nerve center.

**CORE.md** — The operating principles. How the OS delegates, what modes it works in (Execute, Coach, etc.), what boundaries exist, how agents interact with each other. This is the rules of the system.

**Strategic hierarchy** — The three-tier structure where your goals live: Goals at the top, Directives below them (initiatives that serve the goal), Tasks at the bottom (specific executable work). Every agent knows what matters and why.

**Knowledge files** — Persistent documents about Live Bodhi: company philosophy, founding context, key people and relationships, how you think about your ICP as it comes into focus. Agents read these before working, so they have real context instead of starting cold.

**Memory system** — Two layers: persistent facts (things that never need to be re-explained) and conversation logs (what happened in prior sessions). The OS remembers. You don't have to repeat yourself.

**Mode system** — Operating modes that shift the OS's behavior based on what you need. Execute mode gets things done. Coach mode helps you think through a hard decision. Modes make the system adapt to the moment.

---

## What Austin Needs From You

The OS is built around your specific context. Without that input, what gets built is a generic structure, not BodhiOS. A few things Austin needs to understand:

**Your operating philosophy.** How do you actually make decisions? What do you optimize for? What do you resist? This shapes every part of the system from agent behavior to how strategy gets framed.

**What "Live Bodhi" means.** The name carries intent. Understanding what it means to you informs the knowledge files, the company identity layer, and how the OS frames your work.

**Directional hypotheses.** Even early and uncertain ones count. No finalized business model needed — the OS is designed to work before that's locked in. But if you have instincts about where this is heading, those go into the system now.

**How you prefer to receive information.** Some people want dense structured briefings. Others want a direct answer and nothing else. The OS gets tuned to this.

**Tools and systems you already use.** Notes apps, project trackers, calendar systems — anything holding information about your work the OS should know about.

None of this is homework. It comes out in conversation.

---

## Build Sequence

**Phase 1 — Infrastructure**
Directory structure, configuration files, and the scaffolding that every other component depends on. This is already underway.

**Phase 2 — Agent roster**
Design and build the initial set of agents. Names, roles, triggers, specialties. This is where your feedback matters most early — the roster should feel like your team, not a generic org chart.

**Phase 3 — Knowledge files and identity layer**
Encode Live Bodhi's founding context, your operating philosophy, and the ICP as you understand it today. This is what gives agents real context when they work.

**Phase 4 — Strategic hierarchy initialization**
Set up the goals, directives, and tasks structure. Start with the actual goals on the table — even if they're directional, not final. The hierarchy can evolve.

**Phase 5 — Validation and founder onboarding**
You run the OS. Austin watches. The goal is for you to be able to open a session, get a briefing, and delegate a task without needing guidance. This phase catches anything that doesn't feel right.

**Phase 6 — Repo transfer**
When the system is stable and you're operating it independently, it moves to your own repository. You own it.

---

## Your Role During the Build

You're observing, not coding. There's nothing technical you need to do or understand.

Three things: answer philosophy questions when Austin asks, push back on agent names or roster design that doesn't fit, and actually try running the OS during validation — not just watch.

The system gets better the more specific you are. A founder who says "that agent name doesn't feel right, here's what I'd call it instead" ends up with a better OS than one who approves everything. Don't be polite about it.

---

*This document is internal to the engagement. Questions go directly to Austin.*
