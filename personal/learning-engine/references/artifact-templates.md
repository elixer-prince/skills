# Artifact templates

Copy these structures when creating the learning-system files. Every file starts with a short HTML-comment header describing what the file is for and how it may change. Paths are relative to the learning-system directory (default `learning/<goal-slug>/`); keep the four system files at its root and put all stage packets in `stages/`. Link mentions of sibling learning-system files to their filenames so they open directly. The agent should create the files directly when possible; if not, give the learner the exact repository-relative path and the complete copy-ready contents rather than only telling them to add headings.

Replace `<...>` placeholders with real content. Never ship a template with placeholders still in it.

---

## ROADMAP.md

```markdown
<!--
ROADMAP.md — the full learning plan for this goal.
What it is for: all stages from fundamentals to the goal, with the intake
evidence, classification, methods, and status.
How it changes: generated in full at setup. On "refresh the roadmap", completed
rows stay verbatim; only the future portion is regenerated. Never delete
earlier stages; mark evidenced stages "likely already mastered — confirm with
diagnostic".
-->
# Roadmap: <Goal title>

**Goal / definition of done:** <what the learner will be able to do, in what context>

**Intake evidence:** <what they have produced/completed, what they can use without notes, last thing they did and when>
**Assumptions (unanswered intake):** <explicit assumptions, or "none">
**Unfamiliar topics or terms:** <what the learner identified as new/unclear, or "none reported">

**Domain branch:** <knowledge-heavy | procedural-physical | social-cognitive> (secondary: <... or none>) — <one-line reason>
**Methods (bounded research):**
1. <Method> — <1–2 sentence rationale tied to this goal>
2. <Method> — <1–2 sentence rationale>
3. <Method (optional)> — <rationale>

**Time sizing:** <stated time or "not provided"> is used only to size stages and suggest cadence. There are no deadlines; progress is gated by mastery.
**Bloom progression:** <e.g., Understand → Apply → Analyze → Evaluate/Create across the stages>

## Stages

| Stage file | Title | Quest hook (one line) | Gate criteria summary | Bloom focus | Effort estimate (sizing only) | Status |
|---|---|---|---|---|---|---|
| [STAGE-001.md](stages/STAGE-001.md) | <Title> | <Narrative hook> | <What the learner must produce> | <Bloom> | <~X focused hours / sessions> | Active |
| [STAGE-002.md](stages/STAGE-002.md) | <Title> | <Narrative hook> | <What the learner must produce> | <Bloom> | <...> | Not started |
| [STAGE-003.md](stages/STAGE-003.md) | <Title> | <Narrative hook> | <What the learner must produce> | <Bloom> | <...> | Not started |

Status values: `Not started`, `Active`, `Passed`, `Likely already mastered — confirm with diagnostic`, `Remediation — active`, `Paused — awaiting remediation`.
```

### Example (populated ROADMAP section)

```markdown
**Goal / definition of done:** Edit a 60–90 second travel video from raw footage that has clean audio, intentional pacing, and a clear story.

**Intake evidence:** Has edited two phone travel videos in CapCut; knows how to trim and add music; never used a desktop editor or color tools.
**Assumptions:** No time availability given; stage estimates assume ~30–45 minute sessions.

**Domain branch:** knowledge-heavy (secondary: procedural-physical) — the bottleneck is editing decisions, workflow, and diagnosing weak cuts.

| Stage file | Title | Quest hook (one line) | Gate criteria summary | Bloom focus | Effort estimate (sizing only) | Status |
|---|---|---|---|---|---|---|
| [STAGE-001.md](stages/STAGE-001.md) | The Cutting Room | Learn the grammar of a cut by cutting three simple sequences. | Produce a 20-second sequence and explain each cut. | Understand → Apply | ~3 focused hours | Likely already mastered — confirm with diagnostic |
| [STAGE-002.md](stages/STAGE-002.md) | Story First | Turn raw clips into a clear beginning, middle, and end. | Produce a 45-second rough cut with a stated story spine. | Apply → Analyze | ~4–5 focused hours | Active |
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

| Date (UTC) | Stage | Event | Gate result | Score | Evidence / artifact | Feedback / notes |
|---|---|---|---|---|---|---|
| <YYYY-MM-DD> | <stage> | <Stage completed / Gate attempt / Gate result / Remediation inserted> | <result or —> | <score or —> | <link or summary> | <learner evidence or notes> |
```

Events to log: `Stage completed`, `Gate attempt — fail`, `Gate attempt — pass`, `Gate result`, `Remediation inserted`.

### Example (populated PROGRESS section)

```markdown
| Date (UTC) | Stage | Event | Gate result | Score | Evidence / artifact | Feedback / notes |
|---|---|---|---|---|---|---|
| 2026-01-11 | [STAGE-001.md](stages/STAGE-001.md) | Stage completed | Pass | 8/10 (80%) | `first-cut.mp4` | Met the foundational criteria; proceed to [STAGE-002.md](stages/STAGE-002.md). |
| 2026-01-12 | [STAGE-002.md](stages/STAGE-002.md) | Gate attempt — fail | Fail | 5/8 (63%) | `rough-cut-v1.mp4` | Met: story spine, clean audio. Missed: opening hook, pacing in middle; cut one redundant beat and re-submit. |
| 2026-01-13 | [STAGE-002.md](stages/STAGE-002.md) | Retry — gate attempt — pass | Pass | 7/8 (88%) | `rough-cut-v2.mp4` | All criteria met; proceed to [STAGE-003.md](stages/STAGE-003.md). |
```

---

## STAGE-XXX.md

Save the stage packet at `stages/STAGE-XXX.md` using zero-padded 3-digit IDs (`stages/STAGE-001.md`). Generate one active stage at a time. The five instructional sections stay in this order: Quick Win → prerequisite retrieval check → guide → practice → gate rubric. Add a linked Table of contents & progress near the top and the complete References list after the gate rubric. The Table of contents & progress links to each activity section and stores its completion state with Markdown checkboxes; it is not a resource list. Link resources in context in the guide and list them in References. The Quick Win opens with the warm-up retrieval.

**No forward dependencies:** within any phase or ordered activity, introduce each example, explanation, term, resource, or artifact before asking the learner to use or rely on it. Never direct an earlier activity to material in a later step or section as if it were already available. If an earlier activity needs that material, include it before or within the activity, or move/defer the activity. Before delivering the stage, read it in learner-facing order and audit activities for later-content dependencies. The table of contents is navigation only, not required instruction.

```markdown
<!--
stages/STAGE-XXX.md — the active stage packet for Stage <N>: <Title>.
What it is for: everything needed to learn and pass this stage's mastery gate.
How it changes: generated when the stage becomes active. Completed stage files
are preserved unchanged. If a prerequisite fails, a remediation stage is
inserted (see [CHANGELOG.md](CHANGELOG.md)) rather than editing history.
-->
# Stage <NNN> — <Title>

**Status:** <Active | Remediation — active>
**Bloom focus:** <levels>
**Estimated effort:** <sizing only — not a deadline>
**Prerequisite:** <previous stage(s) or none>
**Placement note:** <only if marked "likely already mastered — confirm with diagnostic": may attempt gate after Quick Win and retrieval check; pass confirms, fail routes through guide/practice.>

## Table of contents & progress

This is both navigation and the saved checklist for this stage. Every list entry is a Markdown checkbox, including group entries with nested activities. Check an activity only after it is completed or the learner confirms completion; leave unfinished activities unchecked. Check a group entry only when all its child activities are complete. The `Stage passed` item is checked only after the gate passes. Nest related activity checkboxes beneath their checkbox group entries and indent child list items by two spaces; do not use plain bullets for checklist entries or flatten the hierarchy. Keep these checkboxes current in this file so progress can be resumed from the saved file on another device when the learning-system directory is shared or synchronized.

- [ ] [Quick Win](#1-quick-win-5-15-minutes)
  - [ ] [Warm-up retrieval](#warm-up-retrieval)
  - [ ] [Quick Win production](#quick-win-production)
- [ ] [Prerequisite retrieval check](#2-prerequisite-retrieval-check)
- [ ] [Guide review](#3-guide)
- [ ] [Practice assignments](#4-practice-assignments)
  - [ ] [Practice 1: <short title>](#practice-1)
  - [ ] [Practice 2: <short title>](#practice-2)
  - [ ] [Practice 3: <short title>](#practice-3)
- [ ] [Gate](#5-gate-rubric)
  - [ ] [Stage passed](#gate-result)

**Submitting work:** Unless you explicitly pause to ask for help or an answer, your next message after an activity is treated as your attempt at that activity. I will respond to the work you were asked to produce, not answer a question or request that is part of it. For example, a question you were asked to write is your submitted work; if you are meant to ask me a question, the activity will say so. After feedback, I will tell you the specific next step.

## 1. Quick Win (5–15 minutes)

### Warm-up retrieval

<2–3 recall/apply prompts from the previous stage; for STAGE-001, only from prerequisites the learner has evidenced or the completed diagnostic. If nothing has been taught or evidenced yet, say no prior knowledge is required, show a tiny model/orientation, and invite a low-stakes attempt where "not sure" is acceptable; do not score this as failure.>

### Quick Win production

<One small production task and what visible result to keep. For STAGE-001, make this a scaffolded first slice rather than a polished end-goal deliverable.>
**Done when:** <observable result>

## 2. Prerequisite retrieval check

<3–5 short production questions from prerequisites that are necessary for this stage, no multiple choice or true/false. For STAGE-001 with no known prerequisites, explicitly say "No prior knowledge is required" and use this space for a brief orientation plus a worked example, not a pass/fail test.>
**If this is hard:** <give the plain-language explanation and worked example here, before asking for one retry; do not point to the later Guide>. If a genuinely missing earlier prerequisite still blocks progress, tell the coach — a remediation stage will be inserted without changing your history (recorded in [CHANGELOG.md](CHANGELOG.md)).

## 3. Guide

### Concepts
<Concise, usable explanation of the stage's core concepts in short headed chunks, with one worked example or model. Use plain language, simple diagrams/tables when useful, explain unfamiliar terms on first use, and clearly label optional deeper theory. Avoid dense walls of text.>

When a concept or instruction relies on a resource, link its natural title or phrase directly to the specific page. Do not leave a named resource as plain text or make the learner scroll to the References list to open it. Every resource linked in the guide must also appear in the complete References list.

**Search queries used (re-run to refresh):**
- `<query 1>`
- `<query 2>`
- `<query 3>`

## 4. Practice assignments

For `STAGE-001`, start with one small, scaffolded component and keep the gate focused on the foundational outcomes taught in this stage. Build toward larger, multi-part deliverables across later stages.

### Practice 1

<Assignment — production task, with self-check. If it requires a saved file, specify its exact name and repository-relative path, then include a complete copy-ready template; otherwise allow a chat response or another accessible format.>

### Practice 2

<Assignment — builds toward the gate. Make the requested output and submission format explicit.>

### Practice 3

<Interleaved/transfer assignment — mixes an earlier skill or new context.>

Include one matching checkbox link in the Table of contents & progress for every assignment heading actually included; remove unused sample headings or add matching links and headings when there are 2 or 4 assignments. Put any assignment-specific self-check under that assignment's heading.

**Self-check:** <2–3 observable questions the learner can ask about their own work.>

## 5. Gate rubric

### Gate task (production required)

<One production task requiring explain/apply/build/teach/roleplay/perform/produce. State exactly what artifact to submit and the conditions. If it is a saved file, give its exact name and repository-relative path and a complete copy-ready template; otherwise allow a chat response or another accessible format. No multiple choice or true/false.>

### Rubric (criterion-referenced)

Score each criterion 0–2: **0 = not shown, 1 = partly shown, 2 = clearly met.** Total is divided by `2 × number of criteria`. **Pass threshold: 80%** (for 5 criteria, at least 8 of 10 points). *If a different threshold is used, state it and why.*

| # | Observable criterion (what the learner must show or produce) | Bloom level | Evidence that earns 2 |
|---|---|---|---|
| 1 | <Criterion> | <Remember/Understand/Apply/Analyze/Evaluate/Create> | <Specific observable indicator> |
| 2 | <Criterion> | <Bloom> | <Indicator> |
| 3 | <Criterion> | <Bloom> | <Indicator> |
| 4 | <Criterion> | <Bloom> | <Indicator> |
| 5 | <Criterion> | <Bloom> | <Indicator> |

### Gate result

**On pass:** append a dated entry to [PROGRESS.md](PROGRESS.md), mark this stage Passed in [ROADMAP.md](ROADMAP.md), then generate the next stage file in `stages/` (opening with a warm-up retrieval of this stage).
**On fail:** receive targeted feedback per unmet criterion and a retry task; append the attempt to [PROGRESS.md](PROGRESS.md); the next stage is not generated.

## References

1. **[<Resource title>](<specific URL>)** — <creator/site>, <publication or update date if relevant>. <Why it supports this stage>. *Verify this link is live and current.*
2. **[<Resource title>](<specific URL>)** — <creator/site>, <publication or update date if relevant>. <Why it supports this stage>. *Verify this link is live and current.*
3. **[<Optional paid resource>](<specific URL>)** — <creator/site>. Paid, optional. Free alternative: **[<Free title>](<specific URL>)**. <Why they cover the same learning need>. *Verify both links are live and current.* <Remove this item if no paid resource is needed.>
```

### Example (populated STAGE section, negotiation rubric excerpt)

```markdown
## 5. Gate rubric

### Gate task (production required)
Run a 5-minute live roleplay with the coach playing a skeptical procurement manager asking for a 15% discount. Record or transcribe the exchange. Then submit a 5-line self-critique naming one thing you would change.

| # | Observable criterion (what the learner must show or produce) | Bloom level | Evidence that earns 2 |
|---|---|---|---|
| 1 | Opens with a question that surfaces the counterpart's underlying interest | Apply | Asks at least one open question and uses the answer later. |
| 2 | Separates positions from interests in the transcript | Analyze | Names the counterpart's position and a plausible interest behind it. |
| 3 | Offers a trade or condition instead of a unilateral concession | Apply | Ties any concession to a specific return term. |
| 4 | Handles the hard pushback without capitulating | Evaluate | Responses to "that's our final number" hold the anchor or ask for criteria. |
| 5 | Self-critique identifies a specific, evidence-based improvement | Evaluate | Quotes a line from the transcript and proposes a better alternative. |

**Pass threshold: 80%** — at least 8 of 10 points.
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

| Term (A–Z) | Plain-language definition | How it is used here |
|---|---|---|
| <Term> | <Short, clear definition> | <One sentence showing the term in this learning context.> |
```

### Example (populated CHANGELOG entry)

```markdown
## [roadmap] 2026-02-18T12:00:00Z — Refresh roadmap
- **What changed:** Regenerated future stages 4–6 in [ROADMAP.md](ROADMAP.md) to add a performance-recording stage and regenerate the next stage file.
- **Why:** Learner now wants to perform at an open mic; the original goal was solo practice only.
- **Preserved:** Stages 1–3 rows, [STAGE-001.md](stages/STAGE-001.md)–[STAGE-003.md](stages/STAGE-003.md), and every gate result in [PROGRESS.md](PROGRESS.md), unchanged.

## [backfill] 2026-02-04T09:30:00Z — Missing fundamental
- **What changed:** Inserted [STAGE-002b.md](stages/STAGE-002b.md) (prerequisite retrieval practice for reading rhythms) and updated only the future portion of [ROADMAP.md](ROADMAP.md) to list it as active. [STAGE-003.md](stages/STAGE-003.md) is paused.
- **Why:** The prerequisite retrieval check for STAGE-003 failed twice: eighth-note rests were read as crotchet rests.
- **Preserved:** [STAGE-001.md](stages/STAGE-001.md), [STAGE-002.md](stages/STAGE-002.md), all prior [PROGRESS.md](PROGRESS.md) entries, and all earlier gate results, unchanged.
```
