# Authority Matrix

> **Canonical Source** — This is the single source of truth for AI authority levels.
> All other documents should reference this file rather than duplicating this content.
>
> **Last Updated:** 2026-03-19

---

## Authority Level Spectrum

Every action falls into one of four authority levels:

```
FULL AUTONOMY          INFORM              APPROVE             HUMAN ONLY
────────────────────────────────────────────────────────────────────────►
     │                    │                   │                    │
     │                    │                   │                    │
  AI acts             AI acts             AI prepares          Human acts
  No notification     Notifies after      Human approves       AI advises
                                          before action
```

---

## Authority Level Definitions

### L0: Full Autonomy
**AI executes without any human involvement**

| Aspect | Details |
|--------|---------|
| Notification | None |
| Approval | None |
| Examples | Update internal task status, generate reports for internal use, organize files, draft documents for own reference, run tests, search and research |

### L1: Inform
**AI executes and informs human afterward**

| Aspect | Details |
|--------|---------|
| Notification | Post-action summary |
| Approval | None |
| Override | Human can reverse within window |
| Examples | Save session context, update priority list, organize and file documents, schedule calendar events, create draft PRs for review, archive completed items |

### L2: Approve
**AI prepares action, human approves before execution**

| Aspect | Details |
|--------|---------|
| Notification | Approval request with context |
| Approval | Explicit human approval required |
| Timeout | 24 hours, then escalate |
| Examples | Share any content externally, publish writing or posts, send outreach to external parties, deploy code to production, commit significant financial projections to a record |

### L3: Human Only
**Human executes; AI provides analysis/advice only**

| Aspect | Details |
|--------|---------|
| Notification | Advisory with recommendation |
| Approval | N/A — Human must act |
| Examples | Choosing a business direction, major pivots, signing contracts, negotiating live with another party, hiring or committing to partnerships, bank or account changes, legal matters with real-world consequences |

---

## Authority Matrix by Domain

| Domain | L0 (Autonomy) | L1 (Inform) | L2 (Approve) | L3 (Human Only) |
|--------|--------------|-------------|--------------|-----------------|
| **Strategy** | Research, option analysis, briefing preparation | Priority list updates, decision log entries | Sharing strategic memos with external parties | Choosing a business direction, major pivots |
| **Content** | Internal drafts, editing, research for writing | Saving drafts to files, content calendar updates | Publishing posts, sending any content externally | Positioning commitments, public statements on business direction |
| **Engineering** | Local development, testing, prototyping | PRs and staging deploys, technical documentation | Production deployments, architecture changes with downstream impact | Security decisions, infrastructure commitments >$10k/year |
| **Finance** | Financial model drafts, scenario analysis, research | Saving projections to files, tracking updates | Sharing financial projections externally, non-standard commitments | Bank or account changes, large unplanned expenses, investor commitments |
| **Operations** | File organization, task tracking, session saves | Process documentation, scheduling | New recurring process creation affecting external parties | Strategic organizational decisions |
| **Legal** | Research, background on legal topics | Saving legal notes and research to files | Sharing draft agreements externally | Signing anything, making binding commitments, choosing legal structure |

---

## Dynamic Authority Adjustment

Authority can shift based on context:

### Escalation Triggers

**L0 → L1:**
- Action affects externally visible state
- Action involves another person
- Unusual frequency of the same action in a short window

**L1 → L2:**
- Action involves money in any amount
- Action could be misinterpreted by an external party
- Action touches a direction that has not yet been decided

**L2 → L3:**
- Legal implications
- Choosing a business direction or making a major pivot
- Financial impact >$5,000
- Irreversible consequences
- Action defines what Live Bodhi is or commits to becoming

### Relaxation Triggers

**L2 → L1:**
- 10 consecutive approvals without changes
- Founder explicitly grants L1 for this action type
- Standard template, no customization needed

**L1 → L0:**
- 30 consecutive actions without override
- Founder explicitly grants L0 for this action type

---

*Referenced by: CORE.md §5.1, escalation-protocol.md*
