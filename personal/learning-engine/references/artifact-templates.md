# Artifact templates

Copy these structures when creating coach-authored learning-system files. Every file starts with a short HTML-comment header describing what the file is for and how it may change. Paths are relative to the learning-system directory (default `learning/<goal-slug>/`); keep the four system files at its root and put each new stage packet in its own folder under `stages/`. Existing single-file stage packets stay valid and are not migrated. Link mentions of sibling learning-system files to their filenames so they open directly. The coach may create these files directly when possible; if not, give the learner the exact repository-relative path and complete copy-ready coach-authored contents rather than only telling them to add headings. Keep learner-answer fields blank and never copy or paraphrase a learner's response into a file without the explicit request and prior approval required by [`SKILL.md`](../SKILL.md#learner-ownership-and-coaching-boundaries).

Replace `<...>` placeholders with real content. Never ship a template with placeholders still in it.

## Activity submission directions

Every learner-facing activity in a stage packet must say **what to submit**, **how and where to submit it**, and **what the coach will do with it**. For a response that does not need a saved artifact, use an explicit direction such as: “Reply in this chat with [specific work]. No separate file is required. I will [specific feedback/evaluation/recording action].” A generic “send,” “share,” “tell me,” or “submit” is not a channel instruction.

If an activity requires a saved file, explicitly say the file is required, name its exact filename and repository-relative path, provide short tool-neutral save instructions, and put the complete copy-ready **blank** file template in the activity with every required heading and prompt. Do not fill the fields or supply a finished answer. Tell the learner to save their own work at that path, then reply in this chat with confirmation and the path. State what you will assess or update. Do not make a chat-only activity create a file unnecessarily. If the learner asks you to save or transcribe their answer, first show the exact path and proposed content and wait for approval; after approval, copy only what they supplied without edits.

If an activity requires or accepts a non-text format, name the exact available channel and action (for example, attach the recording to this chat, or perform the roleplay in this chat while the coach plays the counterpart). State how the coach will access and review it, whether a separate file is required, and the fallback if the channel is unavailable. Use only a channel supported in the current environment; if an external link is used, require access for the coach and tell the learner to paste the link in this chat. If the activity names a video, image, or other non-text channel, name the fallback channel and how to provide it; media paths follow the `stages/media/images/` and `stages/media/videos/<slug>/` convention.

## Learner-facing tables

### Example (comparison row with no supported overlap)

This illustrative row shows how to cite both source locators and give full credit to a well-supported negative finding; it is an example, not a claim about real sources.

| Source A evidence (locator) | Source B evidence (locator) | Supported overlap (or 'none established' with reason) |
|---|---|---|
| “The bank widened after the storm.” (`A, §2, para. 3`) | “The bank raised its interest rate.” (`B, §4, para. 1`) | none established — shared term only: Source A uses “bank” for a river edge, while Source B uses it for a financial institution. |

### Example (priority-ranking row supported by recurrence)

This illustrative row demonstrates how a recurrence pattern can support a priority; it is not a claim about a real curriculum.

| Rank | Priority | Evidence reason |
|---|---|---|
| 1 | Unit 1 content | Appears in Grades 7, 8, and 9 — Unit 1 (recurrence across all three grades). |

Before delivering a learning artifact or response, audit every table the learner will see. Add brief prose immediately before each table that explains why it appears and what the learner should do with it; explain row and column meanings when they are not obvious. Identify informational or source-summary tables as references to read/use, and distinguish them from response templates to complete. For fill-in tables, say what belongs in each field and what evidence or source should support the entry. For evidence or comparison tables, distinguish claims supplied by sources from judgments the learner must make, and state what the evidence does and does not support. For rubrics, say how criteria are scored and how the pass threshold is applied. Do not rely on a title or column headings alone. Keep the explanation to one sentence when that is enough, and do not repeat what nearby instructions already explain.

---

## ROADMAP.md

```markdown
<!--
ROADMAP.md — the full learning plan for this goal.
What it is for: all stages from fundamentals to the goal, with coach-authored
placement statuses, classification, methods, and status.
How it changes: generated in full at setup. On "refresh the roadmap", completed
rows stay verbatim; only the future portion is regenerated. Never delete
earlier stages; mark evidenced stages "likely already mastered — confirm with
diagnostic".
-->
# Roadmap: <Goal title>

**Goal / definition of done:** <coach-authored learning target and observable outcome>

**Placement status (coach-authored):** <stage status/hypothesis only; do not copy, quote, or paraphrase learner answers, diagnostic responses, or artifact content>
**Assumptions (unanswered intake):** <explicit assumptions, or "none">
**Unfamiliar topics or terms:** <coach-authored topic labels only; do not copy learner wording>

**Domain branch:** <knowledge-heavy | procedural-physical | social-cognitive> (secondary: <... or none>) — <one-line reason>
**Methods (bounded research):**
1. <Method> — <1–2 sentence rationale tied to this goal>
2. <Method> — <1–2 sentence rationale>
3. <Method (optional)> — <rationale>

**Time sizing:** <stated time or "not provided"> is used only to size stages and suggest cadence. There are no deadlines; progress is gated by mastery.
**Bloom progression:** <e.g., Understand → Apply → Analyze → Evaluate/Create across the stages>

## Stages

Use this as the learning-path overview, not a response form: each row is one stage, the linked file contains its instructions, the gate summary describes the evidence to produce, the effort estimate is for sizing rather than a deadline, and the status shows progression. Open the linked file for the active stage's tasks.

| Stage | Title | Quest hook (one line) | Gate criteria summary | Bloom focus | Effort estimate (sizing only) | Status |
|---|---|---|---|---|---|---|
| [STAGE-001](stages/STAGE-001/00-index.md) | <Title> | <Narrative hook> | <What the learner must produce> | <Bloom> | <~X focused hours / sessions> | Active |
| [STAGE-002](stages/STAGE-002/00-index.md) | <Title> | <Narrative hook> | <What the learner must produce> | <Bloom> | <...> | Not started |
| [STAGE-003](stages/STAGE-003/00-index.md) | <Title> | <Narrative hook> | <What the learner must produce> | <Bloom> | <...> | Not started |

Status values: `Not started`, `Active`, `Passed`, `Likely already mastered — confirm with diagnostic`, `Remediation — active`, `Paused — awaiting remediation`.
```

### Example (populated ROADMAP section)

```markdown
**Goal / definition of done:** Edit a 60–90 second travel video from raw footage that has clean audio, intentional pacing, and a clear story.

**Placement status:** STAGE-001 is likely already mastered — confirm with diagnostic; later stages remain unconfirmed.
**Assumptions:** No time availability given; stage estimates assume ~30–45 minute sessions.

**Domain branch:** knowledge-heavy (secondary: procedural-physical) — the bottleneck is editing decisions, workflow, and diagnosing weak cuts.

Use this as the learning-path overview, not a response form: each row is one stage, the linked file contains its instructions, the gate summary describes the evidence to produce, the effort estimate is for sizing rather than a deadline, and the status shows progression. Open the linked file for the active stage's tasks.

| Stage | Title | Quest hook (one line) | Gate criteria summary | Bloom focus | Effort estimate (sizing only) | Status |
|---|---|---|---|---|---|---|
| [STAGE-001](stages/STAGE-001/00-index.md) | The Cutting Room | Learn the grammar of a cut by cutting three simple sequences. | Produce a 20-second sequence and explain each cut. | Understand → Apply | ~3 focused hours | Likely already mastered — confirm with diagnostic |
| [STAGE-002](stages/STAGE-002/00-index.md) | Story First | Turn raw clips into a clear beginning, middle, and end. | Produce a 45-second rough cut with a stated story spine. | Apply → Analyze | ~4–5 focused hours | Active |
```

---

## PROGRESS.md

```markdown
<!--
PROGRESS.md — append-only record of learner events.
What it is for: stage completions, gate attempts, gate results, and remediation
insertions. If it didn't happen to the learner, it doesn't go here.
How it changes: APPEND ONLY. Never edit or delete an earlier entry. Do not
rewrite existing entries to correct mislabeled history; apply the rule going
forward only.
-->
# Progress ledger: <Goal title>

Append-only. Newest entries go at the bottom. One row per event.

This is a coach-maintained history, not a form to fill in: each row records one learner event; date and stage identify it, event/result/score summarize the outcome, and notes capture coach-authored criterion status or next steps. The submission-reference field may contain only an existing learner-owned path/link, not answer or artifact content; never store, quote, or paraphrase the learner's response. Use it to review progress; the coach appends entries.

| Date (UTC) | Stage | Event | Gate result | Score | Learner submission reference (if already saved) | Coach notes / next step |
|---|---|---|---|---|---|---|
| <YYYY-MM-DD> | <stage> | <Stage completed / Gate attempt / Gate result / Remediation inserted> | <result or —> | <score or —> | <existing learner-owned path/link or —; never answer content> | <coach-authored status or next step; no answer content> |
```

Events to log: `Stage completed`, `Gate attempt — fail`, `Gate attempt — pass`, `Gate result`, `Remediation inserted`.

### Example (populated PROGRESS section)

```markdown
Each row records one learner event; use this history to review submitted evidence, results, and feedback. The coach, not the learner, appends these records.

| Date (UTC) | Stage | Event | Gate result | Score | Learner submission reference (if already saved) | Coach notes / next step |
|---|---|---|---|---|---|---|
| 2026-01-11 | [STAGE-001](stages/STAGE-001/00-index.md) | Stage completed | Pass | 8/10 (80%) | `first-cut.mp4` | Met the foundational criteria; proceed to [STAGE-002](stages/STAGE-002/00-index.md). |
| 2026-01-12 | [STAGE-002](stages/STAGE-002/00-index.md) | Gate attempt — fail | Fail | 5/8 (63%) | `rough-cut-v1.mp4` | Met: story spine, clean audio. Missed: opening hook, pacing in middle. Cut one redundant beat, then attach the revised clip to this chat (or paste a coach-accessible link here if attachments are unavailable); no separate critique file is required. I will review the revision against the missed criteria and log the retry. |
| 2026-01-13 | [STAGE-002](stages/STAGE-002/00-index.md) | Retry — gate attempt — pass | Pass | 7/8 (88%) | `rough-cut-v2.mp4` | All criteria met; proceed to [STAGE-003](stages/STAGE-003/00-index.md). |
```

---

## Stage folder template

Save every new stage packet in `stages/STAGE-XXX/`, using zero-padded 3-digit IDs (for example, `stages/STAGE-001/`). Generate one active stage packet at a time. Each packet has `00-index.md` plus six part files: `01-quick-win.md`, `02-prerequisite-retrieval-check.md`, `03-learning-guide.md`, `04-practice-assignments.md`, `05-gate-rubric.md`, and `06-references.md`. Each file has its own HTML-comment header. The index contains the stage header, status, placement note, Table of contents & progress, and links to the part files; it does not repeat their content. The five instructional sections stay in order across parts 01–05, followed by References in part 06. The index checklist links each item to its part file with a relative link. The learner-owned `gate-response.md` is created on first submission and is not part of the packet. Existing `stages/STAGE-XXX.md` packets remain valid and are not migrated; their gate response stays at `stages/STAGE-XXX-gate-response.md`.

**No forward dependencies:** within any phase or ordered activity, introduce each example, explanation, term, resource, or artifact before asking the learner to use or rely on it. Never direct an earlier activity to material in a later step or section as if it were already available. If an earlier activity needs that material, include it before or within the activity, or move/defer the activity. Before delivering the stage, read it in learner-facing order and audit activities for later-content dependencies. The index is navigation and saved progress, not required instruction.

````markdown
<!--
stages/STAGE-XXX/00-index.md — stage packet index for Stage <N>: <Title>.
What it is for: stage status, placement note, links, and the activity checklist.
How it changes: generated when the stage becomes active. Keep completed stage
packets unchanged after marking the final status; if a prerequisite fails,
insert a remediation stage (see [CHANGELOG.md](../CHANGELOG.md)).
-->
# Stage <NNN> — <Title>

**Status:** <Active | Remediation — active>
**Bloom focus:** <levels>
**Estimated effort:** <sizing only — not a deadline>
**Prerequisite:** <previous stage(s) or none>
**Placement note:** <only if marked "likely already mastered — confirm with diagnostic": may attempt gate after Quick Win and retrieval check; pass confirms, fail routes through guide/practice.>

## Table of contents & progress

This index holds navigation and the saved checklist; instructional content is in the linked part files. Start every box unchecked. After the learner submits an activity's required work or explicitly confirms a non-production activity, check that item here; this tracks activity completion, not answer quality or mastery. Saving an answer alone counts only when saving/confirming it is the required submission. Check `Stage passed` only after the learner's own gate work passes, and check a group only when all child activities are complete. Nest related activity checkboxes beneath their checkbox group entries and indent child list items by two spaces; do not use plain bullets for checklist entries or flatten the hierarchy. On gate pass, update the checklist and then preserve the completed packet unchanged. Saved checklist state can be resumed on another device when the learning-system directory is shared or synchronized.

- [ ] [Quick Win](01-quick-win.md#1-quick-win-5-15-minutes)
  - [ ] [Warm-up retrieval](01-quick-win.md#warm-up-retrieval)
  - [ ] [Quick Win production](01-quick-win.md#quick-win-production)
- [ ] [Prerequisite retrieval check](02-prerequisite-retrieval-check.md#2-prerequisite-retrieval-check)
- [ ] [Learning guide review](03-learning-guide.md#3-learning-guide)
- [ ] [Practice assignments](04-practice-assignments.md#4-practice-assignments)
  - [ ] [Practice 1: <short title>](04-practice-assignments.md#practice-1)
  - [ ] [Practice 2: <short title>](04-practice-assignments.md#practice-2)
  - [ ] [Practice 3: <short title>](04-practice-assignments.md#practice-3)
- [ ] [Gate](05-gate-rubric.md#5-gate-rubric)
  - [ ] [Stage passed](05-gate-rubric.md#gate-result)

**References:** [Open the complete References list](06-references.md#references).

<!--
stages/STAGE-XXX/01-quick-win.md — Quick Win and warm-up retrieval for Stage <N>.
What it is for: a short production win and retrieval warm-up.
How it changes: generated with its stage packet; learner activity status is
tracked in the packet's 00-index.md.
-->
## 1. Quick Win (5–15 minutes)

### Warm-up retrieval

<2–3 recall/apply prompts from the previous stage; for STAGE-001, only from prerequisites the learner has evidenced or the completed diagnostic. If nothing has been taught or evidenced yet, say no prior knowledge is required, demonstrate a method only with a clearly unrelated topic/example, and invite a low-stakes attempt where "not sure" is acceptable; do not score this as failure.>

**Submit:** <The exact response to the prompts.>
**How to submit:** Reply in this chat; no separate file is required.
**What I will do:** <How the coach will use the response to give feedback or decide whether to move on.>

### Quick Win production

<One small production task and what visible result to keep. For STAGE-001, make this a scaffolded first slice rather than a polished end-goal deliverable. Do not provide its answer.>
**Done when:** <observable result>
**Submit:** <The exact work or evidence.>
**How to submit:** <Default: reply in this chat with the work; no separate file is required. If a file is required, explicitly say so, state its exact path and action, and include the complete copy-ready blank template without filling learner-answer fields. If another channel is needed, state that channel and exact action here.>
**What I will do:** <How the coach will review the work and give feedback.>

<!--
stages/STAGE-XXX/02-prerequisite-retrieval-check.md — prerequisite check for Stage <N>.
What it is for: a short production check of the minimum earlier knowledge needed.
How it changes: generated with its stage packet; learner activity status is
tracked in the packet's 00-index.md.
-->
## 2. Prerequisite retrieval check

<3–5 short production questions from prerequisites that are necessary for this stage, no multiple choice or true/false. For STAGE-001 with no known prerequisites, explicitly say "No prior knowledge is required" and use this space for a brief orientation plus an unrelated worked example, not a pass/fail test.>
**If this is hard:** <give the plain-language explanation and a worked example using a clearly unrelated topic, before asking for one retry; do not point to the later Learning guide or model the active task's answer>. If a genuinely missing earlier prerequisite still blocks progress, tell the coach — a remediation stage will be inserted without changing your history (recorded in [CHANGELOG.md](../CHANGELOG.md)).
**Submit:** <The exact response or retry.>
**How to submit:** Reply in this chat; no separate file is required.
**What I will do:** <How the coach will identify prerequisite gaps, explain/reteach, or confirm readiness.>

<!--
stages/STAGE-XXX/03-learning-guide.md — concepts and teaching resources for Stage <N>.
What it is for: concise explanations, examples, visuals, and anchored resources.
How it changes: generated with its stage packet; learner activity status is
tracked in the packet's 00-index.md.
-->
## 3. Learning guide

### Concepts
<Concise, usable explanation of the stage's core concepts in short headed chunks. Any worked example or model must use a clearly unrelated topic/example, not the active task's answer. Use plain language, simple diagrams/tables when useful, explain unfamiliar terms on first use, and clearly label optional deeper theory. Avoid dense walls of text.>
<Include an inline image or diagram here when a visual makes the concept clearer; see the visual-aid rule in SKILL.md.>

### What to expect
<Write two or three specific, non-generic notes about what will feel hard at this stage and why, tied to this skill (for example, which muscle or habit is being formed, what normal early awkwardness looks like, and what to track). Do not write generic encouragement.>

**Learning guide review:** Reply `Learning guide reviewed` in this chat when you have read this section; no separate file is required. I will record the confirmation and answer any question you include before you continue.

When a concept or instruction relies on a resource, link its natural title or phrase directly to the specific page. Do not leave a named resource as plain text or make the learner scroll to the References part to open it. Every resource linked in the guide must also appear in `06-references.md`.

**Search queries used (re-run to refresh):**
- `<query 1>`
- `<query 2>`
- `<query 3>`

<!--
stages/STAGE-XXX/04-practice-assignments.md — practice assignments for Stage <N>.
What it is for: production practice that builds toward the mastery gate.
How it changes: generated with its stage packet; learner activity status is
tracked in the packet's 00-index.md.
-->
## 4. Practice assignments

For `STAGE-001`, start with one small, scaffolded component and keep the gate focused on the foundational outcomes taught in this stage. Build toward larger, multi-part deliverables across later stages.

### Practice 1

<Assignment — production task, with self-check. State the exact work to submit, how and where to submit it, and what the coach will do with it. Do not provide or complete the learner's response. Default to a reply in this chat and explicitly say no separate file is required. If a file is required, give its exact filename and repository-relative path, save instructions, and the complete copy-ready blank template with all required headings/prompts. If another channel is required or accepted, name the supported channel, exact action, access method, fallback, and review action.>

### Practice 2

<Assignment — builds toward the gate. State the exact work to submit, how and where to submit it, and what the coach will do with it. Use the same explicit chat/file/alternate-channel rules as Practice 1.>

### Practice 3

<Interleaved/transfer assignment — mixes an earlier skill or new context. State the exact work to submit, how and where to submit it, and what the coach will do with it. Use the same explicit chat/file/alternate-channel rules as Practice 1.>

Include one matching checkbox link in `00-index.md` for every assignment heading actually included; remove unused sample headings or add matching links and headings when there are 2 or 4 assignments. Put any assignment-specific self-check under that assignment's heading. Tell the learner to use each self-check before submitting; they do not need to submit separate self-check answers or create a file for them. The coach uses the self-check criteria when reviewing the submitted assignment.

<!--
stages/STAGE-XXX/05-gate-rubric.md — gate task, rubric, and result guidance for Stage <N>.
What it is for: evaluate learner-produced evidence and determine progression.
How it changes: generated with its stage packet; the `Stage passed` checkbox is
stored in `00-index.md`, while the learner's response is stored separately.
-->
## 5. Gate rubric

### Gate task (assess learner-produced evidence)

<State what learner-produced evidence the gate will assess; it may include accessible work from earlier activities in this same stage. Do not provide answers or complete learner artifacts. Identify exactly what evidence to submit or make accessible, how and where to provide it, and what the coach will evaluate/update. Do not require the learner to reproduce work that already demonstrates a criterion. Request new production only for an unmet criterion or a genuine synthesis, transfer, or performance objective not already demonstrated. If new production is needed, use an explain/apply/build/teach/roleplay/perform/artifact task, not recognition. The gate response is saved in `stages/STAGE-XXX/gate-response.md`, a learner-owned file created on first submission and separate from the packet. Give its exact path and save instructions. No multiple choice or true/false.>

**Blank response-file structure (copy into `stages/STAGE-XXX/gate-response.md`):**

```markdown
# Gate response: STAGE-XXX — <Title>

## Learner response

<Leave blank for the learner to complete.>
```

### Rubric (criterion-referenced)

Use this rubric to self-check gate evidence and see how the coach will score it: each row is one criterion, the Bloom level names its intended thinking skill, and the final column describes observable evidence for full credit. The coach evaluates the learner's gate work together with accessible learner-produced evidence from earlier activities in this same stage; work that already meets a criterion need not be reproduced. Score each criterion 0–2 (0 = not shown, 1 = partly shown, 2 = clearly met), divide the total by `2 × number of criteria`, and pass at **80% or higher**. If a different threshold is used, state it and why.

| # | Observable criterion (what the learner must show or produce) | Bloom level | Evidence that earns 2 |
|---|---|---|---|
| 1 | <Criterion> | <Remember/Understand/Apply/Analyze/Evaluate/Create> | <Specific observable indicator> |
| 2 | <Criterion> | <Bloom> | <Indicator> |

### Gate result

**On pass:** after evaluating the learner's gate work and accessible same-stage portfolio evidence against the rubric and threshold, append a dated entry to [PROGRESS.md](../PROGRESS.md), check `Stage passed` and any completed parent group in `00-index.md`, mark this stage Passed in [ROADMAP.md](../ROADMAP.md), then preserve this completed packet and generate the next stage folder (opening with a warm-up retrieval of this stage).
**On fail:** receive criterion-specific feedback and only the focused addition, correction, or transfer task needed for unmet criteria; append the attempt to [PROGRESS.md](../PROGRESS.md); the next stage is not generated.

<!--
stages/STAGE-XXX/06-references.md — complete references for Stage <N>.
What it is for: linked, verifiable sources used in the learning guide.
How it changes: generated with its stage packet and updated only when the
packet's coach-authored sources require correction.
-->
## References

1. **[<Resource title>](<specific URL>)** — <creator/site>, <publication or update date if relevant>. <Why it supports this stage>. *Verify this link is live and current.*
2. **[<Resource title>](<specific URL>)** — <creator/site>, <publication or update date if relevant>. <Why it supports this stage>. *Verify this link is live and current.*
3. **[<Optional paid resource>](<specific URL>)** — <creator/site>. Paid, optional. Free alternative: **[<Free title>](<specific URL>)**. <Why they cover the same learning need>. *Verify both links are live and current.* <Remove this item if no paid resource is needed.>
````

### Example (populated STAGE section, negotiation rubric excerpt)

```markdown
## 5. Gate rubric

### Gate task (production required)
Run the 5-minute roleplay in this chat: I will play a skeptical procurement manager asking for a 15% discount, and you will respond in character here. No separate file is required. After the roleplay, reply in this chat with these five lines: `Worked: ...`, `Evidence: ...`, `Missed: ...`, `I would change: ...`, `Next practice: ...`. I will evaluate the roleplay and critique against the rubric below, give targeted feedback, and record the gate result in `PROGRESS.md`.

Use this rubric to self-check the roleplay and see how it will be scored: each row is a criterion, Bloom level identifies its target, and the last column states observable evidence for full credit. Score each criterion 0–2 (0 = not shown, 1 = partly shown, 2 = clearly met); at least 8 of 10 points (80%) passes.

| # | Observable criterion (what the learner must show or produce) | Bloom level | Evidence that earns 2 |
|---|---|---|---|
| 1 | Opens with a question that surfaces the counterpart's underlying interest | Apply | Asks at least one open question and uses the answer later. |
| 2 | Separates positions from interests in the transcript | Analyze | Names the counterpart's position and a plausible interest behind it. |
| 3 | Offers a trade or condition instead of a unilateral concession | Apply | Ties any concession to a specific return term. |
| 4 | Handles the hard pushback without capitulating | Evaluate | Responses to "that's our final number" hold the anchor or ask for criteria. |
| 5 | Self-critique identifies a specific, evidence-based improvement | Evaluate | Quotes a line from the transcript and proposes a better alternative. |
```

---

## CHANGELOG.md

```markdown
<!--
CHANGELOG.md — newest-first log of changes to the plan and the system.
What it is for: backfills, re-scoping, skill updates, template changes, and
other plan or system changes, with what changed, why, and what was preserved.
How it changes: add each new entry at the top with a UTC ISO 8601 timestamp
(YYYY-MM-DDTHH:MM:SSZ), keeping entries ordered newest first. Tag each entry
[roadmap], [backfill], or [system]. Never edit or delete existing entries.
-->
# Changelog

## <[roadmap] | [backfill] | [system]> <YYYY-MM-DDTHH:MM:SSZ> — <Change summary>
- **What changed:** <files/sections touched>
- **Why:** <reason>
- **Preserved:** <completed stages, gate results, ledger entries left unchanged>
```

---

## GLOSSARY.md

Create this file at setup. Add relevant specialist, technical, or otherwise unfamiliar terms used in the roadmap, active stage, resources, or coaching. Explain each term briefly the first time it appears; this glossary is a reference, not a substitute for in-context explanations. Keep terms alphabetized and do not add ordinary words solely to fill the list.

```markdown
<!--
GLOSSARY.md — an alphabetical reference for unfamiliar or domain-specific terms.
What it is for: plain-language definitions and contextual usage examples for
terms used in this learning system.
How it changes: add terms as they appear, keep the list alphabetized, and avoid
duplicate entries. Explain terms in context as well as listing them here.
-->
# Glossary

Use this as a reference when a term is unfamiliar, not as a worksheet: each row gives one term's plain-language meaning and how it is used in this learning system.

| Term (A–Z) | Plain-language definition | How it is used here |
|---|---|---|
| <Term> | <Short, clear definition> | <One sentence showing the term in this learning context.> |
```

---

## README.md (workspace)

```markdown
<!-- README.md — workspace overview. Update the status list on every gate pass. -->
# {goal-name} — Learning Plan

{One-line description}

## Status

- Stage 001 — passed {YYYY-MM-DD}
- Stage 002 — [in progress](learning/{goal-slug}/stages/STAGE-002/00-index.md)
- Stage 003 — not started

This list is the single derived view of stage progression. Update it on every gate pass: mark the newly passed stage with its date, and move the active-stage link to the next stage folder's `00-index.md` (or mark "all stages complete" if the final stage passed). PROGRESS.md is authoritative if they disagree.

## Start here

- [ROADMAP.md](learning/{goal-slug}/ROADMAP.md) — full plan and stage overview
- [PROGRESS.md](learning/{goal-slug}/PROGRESS.md) — detailed completion ledger
- [CHANGELOG.md](learning/{goal-slug}/CHANGELOG.md) — changes to the plan
- [GLOSSARY.md](learning/{goal-slug}/GLOSSARY.md) — domain terms

## How to resume

Paste this to the agent:

> Continue the learning plan in `learning/{goal-slug}`.

The agent reads `AGENTS.md`, opens the active stage, and tells you where you left off.

## Layout

learning/{goal-slug}/
  ROADMAP.md    plan overview and stage list
  PROGRESS.md   append-only completion ledger
  CHANGELOG.md  plan and system changes
  GLOSSARY.md   domain terms
  stages/media/ — learner-recorded images and videos (images/, videos/<slug>/)
  stages/
    STAGE-002/  one folder per new stage packet
      00-index.md
      01-quick-win.md
      02-prerequisite-retrieval-check.md
      03-learning-guide.md
      04-practice-assignments.md
      05-gate-rubric.md
      06-references.md
      gate-response.md  learner-owned, separate from the packet; created on first submission

Existing single-file stages such as `stages/STAGE-001.md` remain valid and are not migrated.
<!-- Include the legacy-format note only when stages/ mixes legacy single-file stages and folder stages. Omit it otherwise. -->

## Skill

This workspace uses the `{skill-name}` skill.
```

Placeholders:
- `{goal-name}` — human-readable goal name
- `{goal-slug}` — directory slug
- `{skill-name}` — name of the skill running this workflow
- `{YYYY-MM-DD}` — date of the pass
- `{NNN}` — zero-padded 3-digit number of the currently active stage; new active-stage links point at `learning/{goal-slug}/stages/STAGE-{NNN}/00-index.md`
- Status list: one line per stage — "Stage NNN — passed YYYY-MM-DD", "Stage NNN — in progress", or "Stage NNN — not started"

### Example (populated CHANGELOG entry)

```markdown
## [roadmap] 2026-02-18T12:00:00Z — Refresh roadmap
- **What changed:** Regenerated future stages 4–6 in [ROADMAP.md](ROADMAP.md) to add a performance-recording stage and regenerate the next stage packet.
- **Why:** Learner now wants to perform at an open mic; the original goal was solo practice only.
- **Preserved:** Stages 1–3 rows, the [STAGE-001](stages/STAGE-001/00-index.md), [STAGE-002](stages/STAGE-002/00-index.md), and [STAGE-003](stages/STAGE-003/00-index.md) packets, and every gate result in [PROGRESS.md](PROGRESS.md), unchanged.

## [backfill] 2026-02-04T09:30:00Z — Missing fundamental
- **What changed:** Inserted [STAGE-002b](stages/STAGE-002b/00-index.md) (prerequisite retrieval practice for reading rhythms) and updated only the future portion of [ROADMAP.md](ROADMAP.md) to list it as active. [STAGE-003](stages/STAGE-003/00-index.md) is paused.
- **Why:** The prerequisite retrieval check for STAGE-003 failed twice: eighth-note rests were read as crotchet rests.
- **Preserved:** [STAGE-001](stages/STAGE-001/00-index.md), [STAGE-002](stages/STAGE-002/00-index.md), all prior [PROGRESS.md](PROGRESS.md) entries, and all earlier gate results, unchanged.
```
