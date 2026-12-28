# Repository guide

## Purpose

This repository contains reusable agent skills. Treat each skill as a self-contained unit of instructions and supporting references, rather than as an application or a set of instructions that every agent must load.

## Layout

- `personal/<skill-name>/SKILL.md` is the entry point for a personal skill.
- A skill's `references/` directory holds supporting material that the skill should direct the agent to read when needed.
- `practicum/` is another top-level content directory; inspect its contents before adding or changing files there.

The current populated skill is `personal/learning-engine/`. Read its `SKILL.md` and the relevant references before changing its behavior.

## Working on skills

- Keep each skill's `SKILL.md` as its source of truth: define its purpose, when to use it, workflow, constraints, and links to supporting references.
- Put detailed material in a reference file when it is only needed for a particular workflow step; keep the skill's entry point focused and navigable.
- Preserve the skill's existing conventions and avoid changing unrelated skills or reference material.
- Do not add instructions to a user-facing skill to create or modify repository-level `AGENTS.md` files unless managing agent instructions is itself an explicit part of that skill's purpose.

## Agent instruction files

- Use this root `AGENTS.md` for guidance that applies across the repository.
- Do not create a nested `AGENTS.md` for every skill by default. A skill's `SKILL.md` describes how to use that skill; a nested `AGENTS.md` is only appropriate when a directory needs additional, distinct guidance for agents working on the repository.
- If nested guidance becomes necessary, keep it limited to that directory's unique rules and do not repeat the root guide or the skill's runtime instructions.

## Validation

There is no project test or build script at present. For documentation-only changes, check that links and paths are accurate, the Markdown structure is readable, and the change stays within the requested scope.