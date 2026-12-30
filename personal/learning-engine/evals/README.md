# Learning Engine evaluation harness

`evals.json` defines prompt-based cases and natural-language assertions. Run them with `npm run eval`; the harness delegates agent execution and semantic grading to an adapter, since this repository does not define a model provider or agent runtime.

The evaluation cases and this README live inside the skill folder, but the harness, adapter, and npm scripts are at the repository root. Installing only the `learning-engine` skill does not include those runner files, so to use the commands below, work from a full clone of this repository or obtain the harness and adapter separately.

## Commands

```sh
npm run eval -- --list
npm run eval -- --validate
npm run eval -- --adapter node --adapter-arg path/to/adapter.mjs
npm run eval -- --adapter node --adapter-arg path/to/adapter.mjs --case 4 --report eval-results.json
```

Without `--case`, all cases run sequentially. The command exits with status `0` only when every selected evaluation passes, `1` when any case fails or errors, and `2` for invalid CLI/configuration or report-writing errors. Each adapter invocation has a five-minute default timeout; change it with `--timeout-ms`.

## Adapter protocol

The harness starts the adapter executable and arguments as a process (no shell is used), in the repository root. It sends one UTF-8 JSON object to stdin for each case:

```json
{
  "protocol_version": 1,
  "repository_root": "/absolute/path/to/repository",
  "skill_path": "/absolute/path/to/repository/personal/learning-engine/SKILL.md",
  "evaluation": {
    "id": 4,
    "name": "question-as-activity-submission",
    "branch": "cross-domain",
    "prompt": "...",
    "expected_output": "...",
    "files": [],
    "assertions": ["..."]
  }
}
```

The adapter is responsible for running the target agent with the case prompt and applicable skill context, collecting its response and any resulting artifacts, and grading each assertion against that evidence. It must write exactly one JSON object to stdout and exit with status `0`:

```json
{
  "criteria": [
    { "assertion": "Exact assertion text from the input", "passed": true, "evidence": "Observed response or artifact supporting this decision." }
  ]
}
```

Return one criterion result for every input assertion, in the same order. `passed` must be a boolean, and `evidence` must be non-empty. The harness rejects missing, extra, reordered, or malformed results; substantive evidence quality is the adapter's grading responsibility. Adapter diagnostics belong on stderr; a non-zero exit, invalid JSON, or timeout marks that case as an error. The optional JSON report contains each criterion decision and its evidence.

Cases that create or modify learner artifacts should run in an isolated temporary workspace managed by the adapter, not in the working repository. The harness does not provide a model, agent runner, or semantic judge; configure an adapter for the desired agent/grader before running model evaluations. The built-in tests validate the harness and adapter protocol only, not the quality of agent responses.

## OpenAI-compatible adapter

The repository includes a basic Chat Completions adapter at `scripts/openai-compatible-adapter.mjs`. It calls the configured model once to produce a learner-facing response and any complete file contents, then calls a grader model to judge every assertion against that response and the resulting files. Generated files are staged and read back only from a fresh temporary workspace; the adapter never writes learner artifacts to the repository.

Configure the endpoint and agent model in your local shell, then run:

```sh
export LEARNING_ENGINE_EVAL_BASE_URL="https://your-provider.example/v1"
export LEARNING_ENGINE_EVAL_MODEL="your-agent-model"
export LEARNING_ENGINE_EVAL_API_KEY="your-key"
npm run eval -- --adapter node --adapter-arg ./scripts/openai-compatible-adapter.mjs
```

`LEARNING_ENGINE_EVAL_API_KEY` is optional for local endpoints that do not require authentication. `LEARNING_ENGINE_EVAL_GRADER_MODEL` optionally selects a separate grader model (otherwise the agent model grades its own output); `LEARNING_ENGINE_EVAL_REQUEST_TIMEOUT_MS` sets the timeout for each API request (default `120000`), and `LEARNING_ENGINE_EVAL_MAX_TOKENS` sets the per-response token limit (default `16000`). The adapter uses the endpoint's Chat Completions API and JSON response mode, retrying without JSON mode only when the endpoint explicitly rejects that parameter.

The adapter supplies `SKILL.md` and every Markdown reference linked from it. Evaluation `files` may contain repository-relative path strings to copy into the sandbox, or objects shaped as `{"path":"relative/file.md","content":"fixture contents"}`. The model must return complete file contents in its `artifacts` array for file-writing tasks; the grader receives those exact contents and the case's `expected_output` and assertions. This is a text-model adapter, not a tool-enabled agent: it cannot browse, run commands, or invoke the IDE, and file creation is represented by generated contents rather than executed editing operations. The same configured model may act as both agent and grader unless a separate grader is configured, so semantic scores are model judgments, not independent ground truth. Evaluation prompts, skill text, references, and generated artifacts are sent to the configured endpoint; use a trusted endpoint and avoid including sensitive data.