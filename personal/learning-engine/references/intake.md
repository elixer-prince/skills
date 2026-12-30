# Intake, diagnostic, and placement

Use this reference in [Step 0](../SKILL.md#step-0--intake). The goal is placement based on **evidence of what the learner has produced or can do**, never on self-rated confidence.

## How to run intake

- Ask the questions below in **one concise message** (numbered). Tell the learner to reply to that message in the current chat; no separate file is required. Say that you will use their answers to inform placement and coach-authored planning, but will not copy, quote, or paraphrase their answers or diagnostic work into project files. Do not interrogate the learner one question at a time.
- Reduce the writing burden: keep the goal prompt short and use a few clear, goal-relevant choices for questions where choices make answering easier. Allow multiple selections when experiences can overlap. Include **Other — write your own answer** where choices are offered, and a separate **Additional context (optional)** field under every choice question so a learner can explain any selection before sending. A choice never limits them to that answer.
- Adapt choices to the learner's goal instead of reusing a fixed menu that assumes a particular subject. Include options such as **None yet** or **Not sure** where appropriate. Accept brief replies, selected labels, and fragments; do not require polished paragraphs.
- Keep the intake visually scannable and lightweight. Do not turn every question into a long form or require the learner to fill every context line.
- If the learner's message already answers a question, do not ask it again; use it for placement without quoting, copying, or paraphrasing their answer in project files.
- Ask for the optional items, but **do not block**: if the learner gives a bare request ("I want to learn video editing"), state your assumptions in [`ROADMAP.md`](artifact-templates.md#roadmapmd), build the roadmap and active stage, and invite corrections. A usable system now beats an empty one.
- Never invent evidence. With no evidence, no stage gets a "likely already mastered" mark.
- Never ask for confidence, a self-rating, or a level label ("beginner / intermediate / advanced"). If the learner volunteers one, treat it as a hypothesis and ask what they have produced or can do without notes.
- Treat observing, hearing about, or encountering a topic as exposure, not demonstrated knowledge. A learner saying a topic or term is unfamiliar is useful for placement: do not infer mastery from context, and begin with the foundations they need. Do not store their statement or diagnostic response in project files.
- Do not assume the learner knows the vocabulary in the intake or diagnostic. Explain necessary specialist terms briefly, and allow the learner to say "not sure" without it counting as a failed assessment.

## Exact intake questions

Use this compact structure, adapting the choices and examples to the learner's goal. Keep the goal itself open-ended enough for the learner to name what they want; use choices for the parts that benefit from them.

1. **Goal** — "What would you like to learn or be able to do? A short phrase is enough; add the setting or outcome if you already know it."

2. **Experience so far** — Offer a few concise, goal-relevant choices; for example: "Which fit your experience so far? Choose any: made/completed something; practiced or performed it; studied it but haven't tried it yet; mostly observed or encountered it; haven't started; not sure; Other — write your own answer. Reply in this chat; no separate file is required. I will use your answer to inform placement, without copying it into project files."
   - Add a separate **Additional context (optional):** line. Invite a brief example of something made or done, what they can do without looking it up, or when they last tried it. A few words are enough; they can leave it blank.

3. **Time availability (optional):** Offer simple ranges or concise choices appropriate to the goal, plus **Other** and **Prefer not to say**. Make clear that time is only for sizing stages and suggesting practice cadence, never a deadline. Accept a short written estimate instead of a choice. Add a separate **Additional context (optional):** field for constraints or preferences. Ask for the answer in this chat; no separate file is required. Say you will use it only to size stages and suggest a practice cadence.

4. **Tiny diagnostic (optional):** Offer **Try it** / **Skip for now**, and only include a task if a small sample would help placement. Keep it to one approachable action that takes about 3–5 minutes and checks one foundational target. By default, ask for a reply in this chat; no separate file is required. If another format is useful, name the exact channel/action (for example, attach a supported recording to this chat) and how you will use it. State that skipping is fine and placement can be confirmed in Stage 1. Add a separate **Additional context (optional):** field so the learner can clarify their choice.

When choices are presented as plain text rather than an interactive selector, use a compact response cue such as `Experience: [selected choices]` and `Additional context (optional): ...`. Ask the learner to reply to the intake message in the current chat; no separate file is required. Say that you will use the response to inform placement and coach-authored roadmap planning, but will not store the response itself. Do not require the learner to copy a template if they can answer naturally.

## Diagnostic task pattern

Write **one tiny, low-stakes production sample** matched to the domain branch. The learner produces a small piece of evidence — a brief explanation, one micro-attempt, a short roleplay opening, or a description of an attempt. It is an invitation, not an assignment or a test of readiness. Do not ask for a complete, polished, multi-part deliverable (for example, an entire lesson plan) just to establish initial placement; sample one small foundational target instead. No multiple choice, no true/false, no self-rating.

Properties:

- Takes about 3–5 minutes.
- Targets one small foundational outcome, not several topics or a whole project.
- By default, answer in text in the current chat; no separate file is required. If audio, video, or another format is accepted, tell the learner exactly what to attach to this chat or where to provide an accessible link, and what you will inspect.
- Requires no special file creation, elaborate preparation, or polished result; a chat reply is fine.
- Provides only tentative placement evidence and is not evaluated as a pass/fail gate.

Templates by branch. For each, tell the learner to reply in the current chat; no separate file is required. Say that you will use the response as tentative placement evidence, not as a pass/fail gate, and will not copy the response into project files:

- **Knowledge-heavy:** "In a sentence or two, explain [one foundational idea] in your own words, or say what part is new to you."
- **Procedural-physical:** "Try [one safe, foundational micro-action] once; recording is optional. You can instead describe what you tried."
- **Social-cognitive:** "Write or say one opening line for [a simple realistic scenario], or tell me what you would want to ask first."

## Interpreting answers into placement

Use only evidence that maps to a stage's gate criteria or its prerequisites:

| Evidence | What it can support |
|---|---|
| A produced artifact or completed work in the domain | A stage whose gate requires that level of production — only if the artifact meets the gate criteria on inspection |
| Something the learner can do or use **without looking it up** | Early-stage outcomes, if specific enough to evaluate |
| The last thing they did and when | Recency and context; weight, never proof by itself |
| A diagnostic response that meets the gate criteria | The corresponding stage(s), confirmed |
| A confidence rating, level label, or "I know the basics" | **Nothing by itself.** Ask for evidence. |

Rules:

- Mark a roadmap stage **"likely already mastered — confirm with diagnostic"** only when concrete learner-produced evidence plausibly meets that stage's gate criteria. Mark only those stages — do not leap to later stages from one artifact. Store the placement status, not the response or artifact content.
- **Always keep the stage in the roadmap.** Marking never deletes or omits a stage, and never changes its number.
- Marking is a hypothesis. Confirmation requires a **learner-produced task**: either the optional diagnostic evaluated against the stage's rubric, or the stage's own gate. When confirmed, append a placement confirmation entry to [`PROGRESS.md`](artifact-templates.md#progressmd) with date, stage, and coach-authored status/result only; do not write the response, artifact content, or a paraphrase of it. Update the status in [`ROADMAP.md`](artifact-templates.md#roadmapmd). When a learner is placed quickly through a marked stage, they may attempt its gate after the Quick Win and prerequisite check; passing confirms mastery and unlocks the next stage.
- If evidence is partial (for example, can play two pieces by ear but cannot read sheet music), mark only the stages the evidence covers and leave the rest unmarked. Do not mark music-reading stages because the learner plays pieces.
- Initial setup still creates [`STAGE-001.md`](artifact-templates.md#stage-xxxmd) unless the learner's diagnostic work has already been evaluated and confirmed Stage 1; in that case record only the confirmation status in [`PROGRESS.md`](artifact-templates.md#progressmd) and make the first unconfirmed stage active. Keep every roadmap entry.

## Recording the result

In [`ROADMAP.md`](artifact-templates.md#roadmapmd), include coach-authored placement statuses and assumptions for unanswered intake only. Do not quote, copy, or paraphrase learner answers, diagnostic responses, or artifact content.

Append an initial coach-authored entry to [`PROGRESS.md`](artifact-templates.md#progressmd) titled something like "Roadmap created; placement recorded" with the date and status only. Later placement confirmations are separate appended entries and must not reproduce the learner's response.
