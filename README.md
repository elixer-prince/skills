# Agent Skills

This repository contains reusable, self-contained instructions for AI agents. It is a collection of skills, not an application or a package that needs to be built.

## Available skills

| Skill | Description |
| --- | --- |
| [Learning Engine](personal/learning-engine/SKILL.md) | Turns a learning goal into a structured, persistent learning plan with staged practice and evidence-based mastery checks. |

## Using the Learning Engine

Make `personal/learning-engine/` available to an AI agent that supports skills, following that agent's instructions for loading or installing skill folders. Then ask for a structured learning plan, for example: “I want to learn data analysis.” The skill is designed for ongoing learning goals, not one-off factual questions.

The Learning Engine creates a default `learning/<goal-slug>/` folder in the current repository. It starts with a complete roadmap and supporting progress files, then creates only the active stage. Advancement depends on producing evidence that meets the stage's mastery criteria; progress and artifacts stay in the repository across sessions.

For its workflow, constraints, and reference material, see the [skill instructions](personal/learning-engine/SKILL.md). The skill's [references directory](personal/learning-engine/references/) contains additional guidance loaded as needed.