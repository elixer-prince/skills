import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import test from 'node:test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const adapterPath = path.join(repositoryRoot, 'scripts/openai-compatible-adapter.mjs');

async function withMockApi(responses, run) {
  const requests = [];
  const server = createServer(async (request, response) => {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    requests.push(JSON.parse(Buffer.concat(chunks).toString('utf8')));
    const content = responses[requests.length - 1];
    response.writeHead(content ? 200 : 500, { 'content-type': 'application/json' });
    response.end(JSON.stringify(content
      ? { choices: [{ message: { content: JSON.stringify(content) } }] }
      : { error: { message: 'Unexpected extra request.' } }));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    return await run(`http://127.0.0.1:${port}/v1`, requests);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

function runAdapter(baseUrl, payload) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [adapterPath], {
      cwd: repositoryRoot,
      env: {
        ...process.env,
        LEARNING_ENGINE_EVAL_BASE_URL: baseUrl,
        LEARNING_ENGINE_EVAL_MODEL: 'mock-agent',
        LEARNING_ENGINE_EVAL_GRADER_MODEL: 'mock-grader',
        LEARNING_ENGINE_EVAL_API_KEY: '',
        LEARNING_ENGINE_EVAL_REQUEST_TIMEOUT_MS: '5000',
      },
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.setEncoding('utf8').on('data', (chunk) => { stdout += chunk; });
    child.stderr.setEncoding('utf8').on('data', (chunk) => { stderr += chunk; });
    child.on('error', reject);
    child.on('close', (code) => resolve({ code, stdout, stderr }));
    child.stdin.end(JSON.stringify(payload));
  });
}

function payload() {
  return {
    protocol_version: 1,
    repository_root: repositoryRoot,
    skill_path: path.join(repositoryRoot, 'personal/learning-engine/SKILL.md'),
    evaluation: {
      id: 1,
      prompt: 'Create a small test artifact.',
      expected_output: 'A complete test artifact exists.',
      files: [],
      assertions: ['The artifact contains the expected heading.'],
    },
  };
}

test('OpenAI-compatible adapter generates, stages, and grades a case', async () => {
  const agentResult = {
    response: 'I created the requested artifact.',
    artifacts: [{ path: 'learning/test.md', content: '# Expected heading\n' }],
  };
  const assertion = payload().evaluation.assertions[0];
  const graderResult = {
    criteria: [{ assertion, passed: true, evidence: 'learning/test.md contains “# Expected heading”.' }],
  };

  await withMockApi([agentResult, graderResult], async (baseUrl, requests) => {
    const result = await runAdapter(baseUrl, payload());
    assert.equal(result.code, 0, result.stderr);
    assert.equal(result.stderr, '');
    assert.deepEqual(JSON.parse(result.stdout), graderResult);
    assert.equal(requests.length, 2);
    assert.equal(requests[0].model, 'mock-agent');
    assert.equal(requests[1].model, 'mock-grader');
    assert.equal(requests[0].response_format.type, 'json_object');
    assert.ok(requests[0].messages.some(({ content }) => content.includes('Create a small test artifact.')));
    const gradingInput = requests[1].messages.map(({ content }) => content).join('\n');
    assert.ok(gradingInput.includes('A complete test artifact exists.'));
    assert.ok(gradingInput.includes('learning/test.md'));
    assert.ok(gradingInput.includes('# Expected heading'));
  });
});

test('OpenAI-compatible adapter rejects artifact paths that escape its sandbox', async () => {
  await withMockApi([{
    response: 'Attempted an unsafe write.',
    artifacts: [{ path: '../outside.md', content: 'not allowed' }],
  }], async (baseUrl, requests) => {
    const result = await runAdapter(baseUrl, payload());
    assert.equal(result.code, 1);
    assert.match(result.stderr, /normalized relative path without traversal/);
    assert.equal(requests.length, 1);
  });
});