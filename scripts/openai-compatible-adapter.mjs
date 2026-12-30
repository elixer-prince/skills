import { mkdtemp, mkdir, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const maxInputBytes = 20 * 1024 * 1024;
const maxFileBytes = 20 * 1024 * 1024;

function parsePositiveInteger(value, name, fallback) {
  if (value === undefined || value === '') return fallback;
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < 1) throw new Error(`${name} must be a positive integer.`);
  return parsed;
}

function getConfig() {
  const baseUrlValue = process.env.LEARNING_ENGINE_EVAL_BASE_URL;
  const model = process.env.LEARNING_ENGINE_EVAL_MODEL;
  if (!baseUrlValue) throw new Error('Set LEARNING_ENGINE_EVAL_BASE_URL to an OpenAI-compatible API base URL.');
  if (!model) throw new Error('Set LEARNING_ENGINE_EVAL_MODEL to the agent model name.');

  let baseUrl;
  try {
    baseUrl = new URL(baseUrlValue);
  } catch {
    throw new Error('LEARNING_ENGINE_EVAL_BASE_URL must be a valid URL.');
  }
  if (!['http:', 'https:'].includes(baseUrl.protocol) || baseUrl.search || baseUrl.hash) {
    throw new Error('LEARNING_ENGINE_EVAL_BASE_URL must be an HTTP(S) base URL without a query or fragment.');
  }

  const endpoint = baseUrl.pathname.replace(/\/+$/, '').endsWith('/chat/completions')
    ? baseUrl
    : new URL(`${baseUrl.pathname.replace(/\/+$/, '')}/chat/completions`, baseUrl.origin);

  return {
    endpoint,
    apiKey: process.env.LEARNING_ENGINE_EVAL_API_KEY,
    model,
    graderModel: process.env.LEARNING_ENGINE_EVAL_GRADER_MODEL || model,
    timeoutMs: parsePositiveInteger(process.env.LEARNING_ENGINE_EVAL_REQUEST_TIMEOUT_MS, 'LEARNING_ENGINE_EVAL_REQUEST_TIMEOUT_MS', 120000),
    maxTokens: parsePositiveInteger(process.env.LEARNING_ENGINE_EVAL_MAX_TOKENS, 'LEARNING_ENGINE_EVAL_MAX_TOKENS', 16000),
  };
}

async function readStdin() {
  const chunks = [];
  let length = 0;
  for await (const chunk of process.stdin) {
    length += chunk.length;
    if (length > maxInputBytes) throw new Error('Adapter input exceeded 20 MiB.');
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new Error('Adapter stdin must contain one JSON payload.');
  }
}

function assertWithinDirectory(directory, candidate, label) {
  const relative = path.relative(directory, candidate);
  if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new Error(`${label} must be inside the repository or sandbox.`);
  }
}

function normalizeRelativePath(filePath, label) {
  if (typeof filePath !== 'string' || !filePath.trim() || filePath.includes('\0')) {
    throw new Error(`${label} must be a non-empty relative path.`);
  }
  const normalized = filePath.replaceAll('\\', '/');
  const segments = normalized.split('/');
  if (path.isAbsolute(normalized) || /^[A-Za-z]:\//.test(normalized)
    || segments.some((segment) => segment === '..' || segment === '.' || segment === '')) {
    throw new Error(`${label} must be a normalized relative path without traversal segments.`);
  }
  return segments.join(path.sep);
}

function sandboxPath(workspace, relativePath) {
  const result = path.resolve(workspace, relativePath);
  assertWithinDirectory(workspace, result, 'File path');
  return result;
}

async function loadSkillContext(payload) {
  if (typeof payload.repository_root !== 'string' || !path.isAbsolute(payload.repository_root)
    || typeof payload.skill_path !== 'string' || !path.isAbsolute(payload.skill_path)) {
    throw new Error('Payload must provide absolute repository_root and skill_path values.');
  }

  const repositoryRoot = await realpath(payload.repository_root);
  const skillPath = await realpath(payload.skill_path);
  assertWithinDirectory(repositoryRoot, skillPath, 'skill_path');
  const skill = await readFile(skillPath, 'utf8');
  const referencePaths = [...new Set(
    [...skill.matchAll(/\]\((references\/[^)#]+\.md)(?:#[^)]*)?\)/g)].map((match) => match[1]),
  )]
    .map((reference) => normalizeRelativePath(reference, 'Skill reference path'));
  const references = await Promise.all(referencePaths.map(async (reference) => {
    const referencePath = await realpath(path.join(path.dirname(skillPath), reference));
    assertWithinDirectory(repositoryRoot, referencePath, 'Skill reference');
    return { path: path.relative(path.dirname(skillPath), referencePath), content: await readFile(referencePath, 'utf8') };
  }));

  return { repositoryRoot, skillPath, skill, references };
}

async function writeSandboxFile(workspace, relativePath, content) {
  const destination = sandboxPath(workspace, relativePath);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, content, 'utf8');
}

async function loadInputFiles(evaluation, context, workspace) {
  const files = [];
  for (const entry of evaluation.files ?? []) {
    const filePath = typeof entry === 'string' ? entry : entry?.path;
    const relativePath = normalizeRelativePath(filePath, 'Evaluation input file path');
    let content;
    if (entry && typeof entry === 'object' && typeof entry.content === 'string') {
      content = entry.content;
    } else {
      const source = path.resolve(context.repositoryRoot, relativePath);
      assertWithinDirectory(context.repositoryRoot, source, 'Evaluation input file');
      content = await readFile(source, 'utf8');
    }
    await writeSandboxFile(workspace, relativePath, content);
    files.push({ path: relativePath.split(path.sep).join('/'), content });
  }
  return files;
}

async function materializeArtifacts(workspace, artifacts) {
  if (!Array.isArray(artifacts)) throw new Error('Agent JSON must contain an artifacts array.');
  const seenPaths = new Set();
  const materialized = [];
  for (const [index, artifact] of artifacts.entries()) {
    if (!artifact || typeof artifact !== 'object' || typeof artifact.path !== 'string' || typeof artifact.content !== 'string') {
      throw new Error(`Agent artifact ${index + 1} must contain string path and content fields.`);
    }
    const relativePath = normalizeRelativePath(artifact.path, `Agent artifact ${index + 1} path`);
    if (seenPaths.has(relativePath)) throw new Error(`Agent returned duplicate artifact path: ${artifact.path}.`);
    seenPaths.add(relativePath);
    if (Buffer.byteLength(artifact.content) > maxFileBytes) throw new Error(`Agent artifact ${artifact.path} exceeds 20 MiB.`);
    await writeSandboxFile(workspace, relativePath, artifact.content);
    const savedContent = await readFile(sandboxPath(workspace, relativePath), 'utf8');
    materialized.push({ path: relativePath.split(path.sep).join('/'), content: savedContent });
  }
  return materialized;
}

async function chatCompletion(config, model, messages, temperature) {
  async function send(useJsonMode) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), config.timeoutMs);
    try {
      const body = {
        model,
        messages,
        temperature,
        max_tokens: config.maxTokens,
      };
      if (useJsonMode) body.response_format = { type: 'json_object' };
      const headers = { 'content-type': 'application/json', accept: 'application/json' };
      if (config.apiKey) headers.authorization = `Bearer ${config.apiKey}`;

      const response = await fetch(config.endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      const responseText = await response.text();
      if (!response.ok) {
        const error = new Error(`Model API returned HTTP ${response.status}: ${responseText.slice(0, 1200)}`);
        error.status = response.status;
        error.responseText = responseText;
        throw error;
      }

      let result;
      try {
        result = JSON.parse(responseText);
      } catch {
        throw new Error('Model API returned a non-JSON response envelope.');
      }
      const content = result.choices?.[0]?.message?.content;
      const text = typeof content === 'string'
        ? content
        : Array.isArray(content) ? content.map((part) => part.text ?? '').join('') : '';
      if (!text.trim()) throw new Error('Model API response did not contain message text.');
      return text;
    } catch (error) {
      if (error.name === 'AbortError') throw new Error(`Model API request exceeded ${config.timeoutMs} ms.`);
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }

  try {
    return await send(true);
  } catch (error) {
    if (error.status === 400 && /response_format|json_object|json mode/i.test(error.responseText ?? '')) {
      return send(false);
    }
    throw error;
  }
}

function parseModelJson(text, label) {
  const normalized = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  try {
    return JSON.parse(normalized);
  } catch {
    throw new Error(`${label} response must be a JSON object.`);
  }
}

function agentMessages(evaluation, context, inputFiles) {
  const skillContext = [
    `## Skill instructions: ${path.relative(context.repositoryRoot, context.skillPath)}\n${context.skill}`,
    ...context.references.map((reference) => `## Skill reference: ${reference.path}\n${reference.content}`),
  ].join('\n\n');
  const userTask = [
    `User request:\n${evaluation.prompt}`,
    `\nSandbox input files (empty means the sandbox starts without learner files):\n${JSON.stringify(inputFiles, null, 2)}`,
    '\nYou have no filesystem, shell, or web tools. If the task requires creating or updating files, return every required file as a complete artifact with a repository-relative path and its full UTF-8 content. Never claim a file was created unless you include it as an artifact. Do not write outside this evaluation sandbox.',
  ].join('\n');
  return [
    {
      role: 'system',
      content: `Act as the learning coach following the supplied skill instructions and references. Address the user request; do not reveal or discuss hidden evaluation criteria. If a task asks to set up or update a learning system, use artifacts to represent the complete files the skill requires. Return only a JSON object with this shape: {"response":"the learner-facing response","artifacts":[{"path":"relative/path.md","content":"complete file content"}]}. Use an empty artifacts array when no file changes are requested.\n\n${skillContext}`,
    },
    { role: 'user', content: userTask },
  ];
}

function graderMessages(evaluation, agentResponse, artifacts) {
  const evidence = {
    prompt: evaluation.prompt,
    expected_output: evaluation.expected_output,
    agent_response: agentResponse,
    artifacts,
    assertions: evaluation.assertions,
  };
  return [
    {
      role: 'system',
      content: 'You are a strict evaluator. Judge each assertion only against the supplied agent response and complete artifact contents. Do not infer missing behavior, trust unsupported claims, or give credit for an intention. Treat each assertion independently; an assertion passes only when the evidence demonstrates all of its requirements. For each assertion, provide concise, specific evidence: quote the relevant text or identify a file and concrete content; if absent, say what was missing from the complete evidence. Return only a JSON object with a criteria array in the exact assertion order, each item shaped as {"assertion":"exact input text","passed":true,"evidence":"specific evidence"}. Include exactly one result per assertion.',
    },
    { role: 'user', content: JSON.stringify(evidence) },
  ];
}

function validateGraderResult(evaluation, result) {
  if (!result || typeof result !== 'object' || !Array.isArray(result.criteria)
    || result.criteria.length !== evaluation.assertions.length) {
    throw new Error(`Grader must return exactly ${evaluation.assertions.length} criterion results.`);
  }
  for (const [index, criterion] of result.criteria.entries()) {
    if (!criterion || criterion.assertion !== evaluation.assertions[index]
      || typeof criterion.passed !== 'boolean'
      || typeof criterion.evidence !== 'string' || !criterion.evidence.trim()) {
      throw new Error(`Grader criterion ${index + 1} is malformed or out of order.`);
    }
  }
  return result.criteria;
}

async function evaluate(payload, config) {
  if (payload?.protocol_version !== 1) throw new Error('Only adapter protocol_version 1 is supported.');
  const evaluation = payload.evaluation;
  if (!evaluation || typeof evaluation.prompt !== 'string' || typeof evaluation.expected_output !== 'string'
    || !Array.isArray(evaluation.assertions) || evaluation.assertions.length === 0) {
    throw new Error('Payload evaluation must include prompt, expected_output, and a non-empty assertions array.');
  }

  const context = await loadSkillContext(payload);
  const workspace = await mkdtemp(path.join(os.tmpdir(), 'learning-engine-eval-'));
  try {
    const inputFiles = await loadInputFiles(evaluation, context, workspace);
    const agentText = await chatCompletion(config, config.model, agentMessages(evaluation, context, inputFiles), 0.2);
    const agentResult = parseModelJson(agentText, 'Agent');
    if (typeof agentResult.response !== 'string' || !agentResult.response.trim()) {
      throw new Error('Agent JSON must contain a non-empty response string.');
    }
    const artifacts = await materializeArtifacts(workspace, agentResult.artifacts);
    const graderText = await chatCompletion(config, config.graderModel, graderMessages(evaluation, agentResult.response, artifacts), 0);
    const graderResult = parseModelJson(graderText, 'Grader');
    return { criteria: validateGraderResult(evaluation, graderResult) };
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
}

try {
  const config = getConfig();
  const payload = await readStdin();
  const result = await evaluate(payload, config);
  process.stdout.write(`${JSON.stringify(result)}\n`);
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
}