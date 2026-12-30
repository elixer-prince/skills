import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runAdapter, validateAdapterResult, validateEvaluations } from '../scripts/evaluate.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const document = JSON.parse(await readFile(path.join(repositoryRoot, 'personal/learning-engine/evals/evals.json'), 'utf8'));

test('evaluation definitions are valid and uniquely identified', () => {
  assert.equal(validateEvaluations(document).length, 14);
  const duplicate = structuredClone(document);
  duplicate.evals[1].id = duplicate.evals[0].id;
  assert.throws(() => validateEvaluations(duplicate), /Duplicate evaluation id/);
});

test('adapter results must cover each assertion in order with evidence', () => {
  const evaluation = document.evals[0];
  const result = {
    criteria: evaluation.assertions.map((assertion) => ({ assertion, passed: true, evidence: 'Observed evidence.' })),
  };
  assert.equal(validateAdapterResult(evaluation, result).status, 'passed');
  assert.throws(() => validateAdapterResult(evaluation, { criteria: result.criteria.slice(1) }), /Expected .* criterion results/);
  assert.throws(() => validateAdapterResult(evaluation, {
    criteria: result.criteria.map((criterion, index) => index === 0 ? { ...criterion, evidence: '' } : criterion),
  }), /non-empty evidence/);
});

test('adapter process receives the case and returns machine-readable grading', async () => {
  const evaluation = {
    id: 1,
    assertions: ['The output is valid.'],
  };
  const adapter = `let input = '';\nprocess.stdin.on('data', chunk => input += chunk);\nprocess.stdin.on('end', () => {\n  const payload = JSON.parse(input);\n  process.stdout.write(JSON.stringify({ criteria: payload.evaluation.assertions.map(assertion => ({ assertion, passed: true, evidence: 'Fixture evidence.' })) }));\n});`;
  const { stdout } = await runAdapter(process.execPath, ['-e', adapter], { evaluation }, 5000);
  assert.equal(validateAdapterResult(evaluation, JSON.parse(stdout)).status, 'passed');
});