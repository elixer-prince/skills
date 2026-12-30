import { spawn } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const evaluationsPath = path.join(repositoryRoot, 'personal/learning-engine/evals/evals.json');
const skillPath = path.join(repositoryRoot, 'personal/learning-engine/SKILL.md');
const maxOutputBytes = 10 * 1024 * 1024;

function usage() {
  return `Usage:
  npm run eval -- --list
  npm run eval -- --validate
  npm run eval -- --adapter <executable> [--adapter-arg <arg> ...] [options]

Options:
  --case <id>          Run a specific case; repeat to select multiple cases (default: all)
  --timeout-ms <ms>    Per-case adapter timeout (default: 300000)
  --report <path>      Write the complete results as JSON
  --help               Show this help

The adapter receives one JSON payload on stdin per case and must return a JSON
object containing one pass/fail result and evidence string per assertion.`;
}

function parseArguments(args) {
  const options = { adapterArgs: [], caseIds: [] };

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === '--help') options.help = true;
    else if (arg === '--list') options.list = true;
    else if (arg === '--validate') options.validate = true;
    else if (arg === '--adapter') options.adapter = args[++index];
    else if (arg === '--adapter-arg') options.adapterArgs.push(args[++index]);
    else if (arg === '--case') options.caseIds.push(Number(args[++index]));
    else if (arg === '--timeout-ms') options.timeoutMs = Number(args[++index]);
    else if (arg === '--report') options.report = args[++index];
    else throw new Error(`Unknown option: ${arg}`);

    if (['--adapter', '--adapter-arg', '--case', '--timeout-ms', '--report'].includes(arg)
      && (args[index] === undefined || args[index].startsWith('--'))) {
      throw new Error(`Missing value for ${arg}`);
    }
  }

  if (options.caseIds.some((id) => !Number.isInteger(id) || id < 1)) {
    throw new Error('Case IDs must be positive integers.');
  }
  if (options.timeoutMs !== undefined && (!Number.isInteger(options.timeoutMs) || options.timeoutMs < 1)) {
    throw new Error('--timeout-ms must be a positive integer.');
  }
  if ([options.help, options.list, options.validate].filter(Boolean).length > 1) {
    throw new Error('--help, --list, and --validate cannot be combined.');
  }

  return options;
}

export function validateEvaluations(document) {
  if (!document || typeof document !== 'object' || !Array.isArray(document.evals) || document.evals.length === 0) {
    throw new Error('Evaluation file must contain a non-empty evals array.');
  }

  const ids = new Set();
  const names = new Set();
  for (const [index, evaluation] of document.evals.entries()) {
    const label = `Evaluation at index ${index}`;
    if (!evaluation || typeof evaluation !== 'object') throw new Error(`${label} must be an object.`);
    if (!Number.isInteger(evaluation.id) || evaluation.id < 1) throw new Error(`${label} needs a positive integer id.`);
    if (ids.has(evaluation.id)) throw new Error(`Duplicate evaluation id: ${evaluation.id}.`);
    ids.add(evaluation.id);
    if (typeof evaluation.name !== 'string' || !evaluation.name.trim()) throw new Error(`${label} needs a name.`);
    if (names.has(evaluation.name)) throw new Error(`Duplicate evaluation name: ${evaluation.name}.`);
    names.add(evaluation.name);
    for (const field of ['branch', 'prompt', 'expected_output']) {
      if (typeof evaluation[field] !== 'string' || !evaluation[field].trim()) {
        throw new Error(`${label} needs a non-empty ${field}.`);
      }
    }
    if (!Array.isArray(evaluation.assertions) || evaluation.assertions.length === 0
      || evaluation.assertions.some((assertion) => typeof assertion !== 'string' || !assertion.trim())) {
      throw new Error(`${label} needs a non-empty array of assertion strings.`);
    }
    if (evaluation.files !== undefined && !Array.isArray(evaluation.files)) {
      throw new Error(`${label} files must be an array when provided.`);
    }
  }

  return document.evals;
}

export function validateAdapterResult(evaluation, result) {
  if (!result || typeof result !== 'object' || !Array.isArray(result.criteria)) {
    throw new Error('Adapter result must contain a criteria array.');
  }
  if (result.criteria.length !== evaluation.assertions.length) {
    throw new Error(`Expected ${evaluation.assertions.length} criterion results, received ${result.criteria.length}.`);
  }

  const criteria = result.criteria.map((criterion, index) => {
    if (!criterion || criterion.assertion !== evaluation.assertions[index]) {
      throw new Error(`Criterion result ${index + 1} does not match the corresponding assertion.`);
    }
    if (typeof criterion.passed !== 'boolean') {
      throw new Error(`Criterion result ${index + 1} must set passed to true or false.`);
    }
    if (typeof criterion.evidence !== 'string' || !criterion.evidence.trim()) {
      throw new Error(`Criterion result ${index + 1} must include non-empty evidence.`);
    }
    return {
      assertion: criterion.assertion,
      passed: criterion.passed,
      evidence: criterion.evidence,
    };
  });

  return {
    status: criteria.every(({ passed }) => passed) ? 'passed' : 'failed',
    criteria,
  };
}

export function runAdapter(command, args, payload, timeoutMs) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd: repositoryRoot, stdio: ['pipe', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    let outputTooLarge = false;
    const timer = setTimeout(() => child.kill('SIGKILL'), timeoutMs);

    child.stdout.on('data', (chunk) => {
      stdout += chunk;
      if (Buffer.byteLength(stdout) > maxOutputBytes) {
        outputTooLarge = true;
        child.kill('SIGKILL');
      }
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
      if (Buffer.byteLength(stderr) > maxOutputBytes) child.kill('SIGKILL');
    });
    child.on('error', (error) => {
      clearTimeout(timer);
      reject(error);
    });
    child.on('close', (code, signal) => {
      clearTimeout(timer);
      if (outputTooLarge) return reject(new Error('Adapter output exceeded 10 MiB.'));
      if (signal === 'SIGKILL') return reject(new Error(`Adapter exceeded the ${timeoutMs} ms timeout or output limit.`));
      if (code !== 0) return reject(new Error(`Adapter exited with code ${code}${stderr.trim() ? `: ${stderr.trim()}` : '.'}`));
      resolve({ stdout, stderr });
    });
    child.stdin.on('error', () => {});
    child.stdin.end(JSON.stringify(payload));
  });
}

async function evaluateOne(evaluation, options) {
  const payload = {
    protocol_version: 1,
    repository_root: repositoryRoot,
    skill_path: skillPath,
    evaluation,
  };

  try {
    const { stdout } = await runAdapter(options.adapter, options.adapterArgs, payload, options.timeoutMs);
    let adapterResult;
    try {
      adapterResult = JSON.parse(stdout);
    } catch {
      throw new Error('Adapter stdout must contain a single JSON result object.');
    }
    return { id: evaluation.id, name: evaluation.name, ...validateAdapterResult(evaluation, adapterResult) };
  } catch (error) {
    return { id: evaluation.id, name: evaluation.name, status: 'error', error: error.message, criteria: [] };
  }
}

function printResults(results) {
  for (const result of results) {
    const passed = result.criteria.filter(({ passed: didPass }) => didPass).length;
    const total = result.criteria.length;
    console.log(`${result.status.toUpperCase()} ${result.id} ${result.name}${total ? ` (${passed}/${total})` : ''}`);
    if (result.status === 'error') console.log(`  ${result.error}`);
    for (const criterion of result.criteria.filter(({ passed: didPass }) => !didPass)) {
      console.log(`  FAIL: ${criterion.assertion}\n    Evidence: ${criterion.evidence}`);
    }
  }
  const passed = results.filter(({ status }) => status === 'passed').length;
  console.log(`\n${passed}/${results.length} evaluations passed; ${results.length - passed} failed or errored.`);
}

async function main() {
  let options;
  try {
    options = parseArguments(process.argv.slice(2));
  } catch (error) {
    console.error(`${error.message}\n\n${usage()}`);
    process.exitCode = 2;
    return;
  }

  if (options.help) {
    console.log(usage());
    return;
  }

  let evaluations;
  try {
    const document = JSON.parse(await readFile(evaluationsPath, 'utf8'));
    evaluations = validateEvaluations(document);
  } catch (error) {
    console.error(`Could not load evaluations: ${error.message}`);
    process.exitCode = 2;
    return;
  }

  if (options.list) {
    for (const evaluation of evaluations) console.log(`${evaluation.id}\t${evaluation.name}\t${evaluation.branch}`);
    return;
  }
  if (options.validate) {
    console.log(`Valid: ${evaluations.length} evaluations in ${path.relative(repositoryRoot, evaluationsPath)}.`);
    return;
  }
  if (typeof options.adapter !== 'string' || !options.adapter.trim()) {
    console.error(`--adapter is required to run evaluations.\n\n${usage()}`);
    process.exitCode = 2;
    return;
  }

  let selected;
  if (options.caseIds.length) {
    const selectedIds = new Set(options.caseIds);
    selected = evaluations.filter(({ id }) => selectedIds.has(id));
    const unknownIds = [...selectedIds].filter((id) => !evaluations.some((evaluation) => evaluation.id === id));
    if (unknownIds.length) {
      console.error(`Unknown evaluation id(s): ${unknownIds.join(', ')}.`);
      process.exitCode = 2;
      return;
    }
  } else {
    selected = evaluations;
  }

  options.timeoutMs ??= 300000;
  const results = [];
  for (const evaluation of selected) results.push(await evaluateOne(evaluation, options));
  printResults(results);

  if (options.report) {
    const reportPath = path.resolve(repositoryRoot, options.report);
    const report = {
      protocol_version: 1,
      generated_at: new Date().toISOString(),
      results,
    };
    try {
      await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`);
      console.log(`Report written to ${path.relative(repositoryRoot, reportPath) || '.'}.`);
    } catch (error) {
      console.error(`Could not write report: ${error.message}`);
      process.exitCode = 2;
      return;
    }
  }

  if (results.some(({ status }) => status !== 'passed')) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await main();
}