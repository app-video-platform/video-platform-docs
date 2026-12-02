import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const catalog = readFileSync(new URL('../test-cases-current-state-29-09-26.md', import.meta.url), 'utf8');
const ids = [...catalog.matchAll(/^### ([A-Z]+-\d+) — /gm)].map(([, id]) => id);
const families = [
  'NAV AUTH SEC PROF',
  'PROD PAPI CONTENT LEG QUIZ',
  'FILE MEDIA',
  'CONS CAL MEM',
  'ACCESS CART PAY',
  'DISC STORE LAND',
  'ADMIN SALES CUSTOM ANALYTICS',
  'MKT LOCAL UX',
  'ENV JOURNEY',
];
const batchByFamily = new Map(
  families.flatMap((list, index) => list.split(' ').map((family) => [family, `B${index + 1}`])),
);
const mapPath = new URL('./coverage.json', import.meta.url);
const batchOf = (id) => batchByFamily.get(id.split('-')[0]);

if (process.argv.includes('--initialize')) {
  if (existsSync(mapPath)) throw new Error('Coverage map already exists');
  const entries = ids.map((id) => ({ id, batch: batchOf(id), disposition: 'pending', checks: [] }));
  writeFileSync(mapPath, JSON.stringify(entries, null, 2) + '\n', { flag: 'wx' });
}

const entries = JSON.parse(readFileSync(mapPath, 'utf8'));
if (ids.length !== 493 || new Set(ids).size !== 493 || entries.length !== 493) {
  throw new Error('Expected 493 unique catalog IDs and 493 map rows');
}
const allowed = new Set(['pending', 'partial', 'mapped']);
const byId = new Map();
const checkCount = new Map();
const docs = resolve(import.meta.dirname, '../..');
const evidenceByPath = new Map();
const outcomes = new Map([['pass', 'PASS'], ['known-fail', 'KNOWN_FAIL']]);

function discoverBrowserTests() {
  const frontend = resolve(docs, '../video-platform-ui');
  const playwright = 'e2e/node_modules/@playwright/test/cli.js';
  if (!existsSync(resolve(frontend, playwright))) {
    throw new Error('Install frontend regression dependencies before running qa:check -- --discover');
  }
  const artifacts = mkdtempSync(join(tmpdir(), 'video-platform-qa-discovery-'));
  const discovered = new Set();
  const visit = (suite) => {
    for (const spec of suite.specs ?? []) discovered.add('e2e/specs/' + spec.file + '\n' + spec.title);
    for (const nested of suite.suites ?? []) visit(nested);
  };
  try {
    for (const [mode, mocks, googleMissing] of [
      ['production', '0', '0'], ['development', '0', '0'], ['production', '1', '0'], ['production', '0', '1'],
    ]) {
      const report = JSON.parse(execFileSync(process.execPath,
        [playwright, 'test', '--config=e2e/playwright.config.ts', '--list', '--reporter=json'], {
          cwd: frontend, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024,
          env: { ...process.env, QA_ORIGIN: 'https://127.0.0.1:1', QA_TEST_OUTPUT_DIRECTORY: artifacts,
            QA_WEBPACK_MODE: mode, QA_UI_MOCKS: mocks, QA_GOOGLE_CLIENT_MISSING: googleMissing },
        }));
      if (report.errors.length || !report.suites.length) throw new Error('No tests discovered for ' + mode + ' with mocks=' + mocks);
      for (const suite of report.suites) visit(suite);
    }
    return discovered;
  } finally {
    rmSync(artifacts, { recursive: true, force: true });
  }
}

function relativePath(path) {
  return typeof path === 'string' && path.length > 0
    && !path.startsWith('/') && !path.split('/').includes('..') && !path.includes('\\');
}

function verifyEvidence(id, check) {
  const { evidence, environment, variation, path, result, issue } = check;
  if (result === 'known-fail') {
    const known = /^(BUG|QA)-\d{3}$/.exec(issue ?? '');
    const archive = known?.[1] === 'BUG' ? 'qa/runs/2026-09-30-01/issues' : 'qa/regression/issues';
    if (!known || !existsSync(resolve(docs, archive, issue + '.md'))) {
      throw new Error(`Missing issue reproduction for ${id} ${variation}`);
    }
  } else if (issue !== undefined) {
    throw new Error(`Issue exception requires a known failure for ${id} ${variation}`);
  }
  if (!relativePath(evidence) || !evidence.endsWith('.json') || !existsSync(resolve(docs, evidence))) {
    throw new Error(`Missing structured evidence for ${id} ${variation}`);
  }
  if (!path.startsWith('e2e/specs/')) {
    const expectedTool = check.repo === 'video-platform-ui' ? 'Jest' : 'Maven Surefire';
    if (!evidenceByPath.has(evidence)) {
      const { tool, results } = JSON.parse(readFileSync(resolve(docs, evidence), 'utf8'));
      if (tool !== expectedTool || !Array.isArray(results)) {
        throw new Error(`Invalid ${expectedTool} evidence in ${evidence}`);
      }
      evidenceByPath.set(evidence, results);
    }
    if (result !== 'pass'
      || !evidenceByPath.get(evidence).some((row) => row.path === path
        && row.name === check.name && row.outcome === 'passed'
        && (row.environment ?? 'local-frontend-simulation') === environment)) {
      throw new Error(`No matching ${expectedTool} result for ${id} ${variation} in ${evidence}`);
    }
    return;
  }
  if (!evidenceByPath.has(evidence)) {
    const { runs } = JSON.parse(readFileSync(resolve(docs, evidence), 'utf8'));
    if (!Array.isArray(runs)) throw new Error(`Invalid run evidence in ${evidence}`);
    evidenceByPath.set(evidence, runs.flatMap((run) => run.results));
  }
  const latest = evidenceByPath.get(evidence).findLast((row) =>
    (row.caseId === (check.evidenceCase ?? id) || /^F[0-2]$/.test(row.caseId))
      && check.name === `${row.caseId} ${row.variation}` && row.variation === variation
      && row.path === path && row.environment === environment);
  if (!outcomes.has(result) || latest?.outcome !== outcomes.get(result) || latest.issue !== issue) {
    throw new Error(`Latest browser runner result does not match ${id} ${variation} in ${evidence}`);
  }
}

for (const entry of entries) {
  const { id, batch, disposition, checks } = entry;
  if (byId.has(id) || !ids.includes(id) || !batch || batch !== batchOf(id) || !allowed.has(disposition)) {
    throw new Error(`Invalid or duplicate map row for ${id}`);
  }
  if (!Array.isArray(checks) || (disposition === 'pending') !== (checks.length === 0)) {
    throw new Error(`Coverage checks do not match the disposition for ${id}`);
  }
  const remaining = entry.remaining ?? [];
  if (!Array.isArray(remaining) || remaining.some(item => typeof item !== 'string' || !item.trim())) {
    throw new Error(`Invalid remaining work for ${id}`);
  }
  const open = checks.some(check => check.kind === 'blocker' || (check.kind === 'manual' && check.result !== 'pass'));
  if ((disposition === 'mapped' && (open || remaining.length))
      || (disposition === 'partial' && !open && !remaining.length)) {
    throw new Error(`Coverage disposition contradicts outstanding work for ${id}`);
  }
  const variations = new Set();
  for (const check of checks) {
    if (!check.variation || variations.has(check.variation)) throw new Error(`Invalid variation for ${id}`);
    if (check.evidenceCase !== undefined
      && (check.kind !== 'automated' || check.evidenceCase === id || !ids.includes(check.evidenceCase))) {
      throw new Error(`Invalid evidence source case for ${id} ${check.variation}`);
    }
    variations.add(check.variation);
    if (check.kind === 'blocker') {
      if (!check.prerequisite || !check.assertion) throw new Error(`Missing blocker detail for ${id}`);
      continue;
    }
    if (!['automated', 'manual'].includes(check.kind) || !check.environment || !check.assertion
      || !check.name || !['video-platform', 'video-platform-ui', 'video-platform-UI-docs'].includes(check.repo)
      || !relativePath(check.path)) {
      throw new Error(`Invalid check reference for ${id}`);
    }
    const path = resolve(import.meta.dirname, '../../..', check.repo, check.path);
    if (!existsSync(path)) throw new Error(`Missing check file for ${id}: ${check.repo}/${check.path}`);
    if (check.kind === 'automated') verifyEvidence(id, check);
    if (check.kind === 'manual') {
      if (!readFileSync(path, 'utf8').includes('### ' + check.name + '\n')) {
        throw new Error(`Missing manual procedure for ${id} ${check.variation}`);
      }
      if (check.result === 'pass' && (!relativePath(check.evidence) || !existsSync(resolve(docs, check.evidence)))) {
        throw new Error(`Missing verified manual result for ${id} ${check.variation}`);
      }
    }
  }
  byId.set(id, entry);
  checkCount.set(disposition, (checkCount.get(disposition) ?? 0) + 1);
}
if (process.argv.includes('--discover')) {
  const discovered = discoverBrowserTests();
  const missing = entries.flatMap(({ id, checks }) => checks
    .filter(check => check.kind === 'automated' && check.path.startsWith('e2e/specs/')
      && !discovered.has(check.path + '\n' + check.name))
    .map(check => id + ' ' + check.name + ' in ' + check.path));
  if (missing.length) throw new Error(missing.length + ' mapped browser references are absent from current discovery:\n' + missing.join('\n'));
  console.log('Browser discovery found ' + discovered.size + ' test names across development, production and mock builds');
}
if (process.argv.includes('--historical')) {
  const previous = new URL('../runs/2026-09-30-01/', import.meta.url);
  const historical = JSON.parse(readFileSync(new URL('coverage.json', previous), 'utf8'));
  const priorById = new Map(historical.map(row => [row.id, row]));
  if (historical.length !== ids.length || priorById.size !== ids.length || ids.some(id => !priorById.has(id))) {
    throw new Error('Historical coverage does not match the original catalog');
  }
  const attempts = readFileSync(new URL('results.jsonl', previous), 'utf8').trim().split('\n').map(line => JSON.parse(line));
  const historicalOutcomes = new Set(['Pass', 'Fail', 'Needs clarification', 'Blocked', 'Not run']);
  const recorded = new Set();
  const latest = new Map();
  for (const { case_id: id, variation_id: variation, attempt, status } of attempts) {
    const key = JSON.stringify([id, variation]);
    const attemptKey = JSON.stringify([id, variation, attempt]);
    if (!priorById.has(id) || !variation || !historicalOutcomes.has(status)
        || !Number.isInteger(attempt) || attempt < 1 || recorded.has(attemptKey)) {
      throw new Error('Invalid or duplicate historical attempt for ' + key);
    }
    recorded.add(attemptKey);
    if (!latest.has(key) || latest.get(key).attempt < attempt) latest.set(key, { id, attempt, status });
  }
  const outcomeCounts = new Map();
  const latestById = new Map();
  for (const { id, status } of latest.values()) {
    outcomeCounts.set(status, (outcomeCounts.get(status) ?? 0) + 1);
    latestById.set(id, (latestById.get(id) ?? 0) + 1);
  }
  const incomplete = historical.filter(row => ['Partially assessed', 'Not run'].includes(row.coverage));
  const clarification = historical.filter(row => row.coverage === 'Needs clarification');
  const retainedAudit = historical.filter(row => !incomplete.includes(row) && row.remaining_execution_audit);
  if (incomplete.length !== 48 || clarification.length !== 33 || retainedAudit.length !== 1 || retainedAudit[0].id !== 'PROD-033') {
    throw new Error('Historical checkpoint counts changed');
  }
  for (const [label, cases] of [['Incomplete', incomplete], ['Needs clarification', clarification], ['Additional audit', retainedAudit]]) {
    console.log('\n' + label + ' (' + cases.length + ')');
    for (const row of cases) {
      const current = byId.get(row.id);
      const gap = row.remaining_execution_audit?.pending_step;
      console.log([row.id, row.coverage, latestById.get(row.id) ?? 0, current.batch, current.disposition, gap]
        .filter(value => value !== undefined).join(' | '));
    }
  }
  const placeholders = outcomeCounts.get('Not run') ?? 0;
  console.log('\n' + attempts.length + ' attempts, ' + (latest.size - placeholders)
    + ' latest results and ' + placeholders + ' unrun placeholders');
  console.log([...outcomeCounts].sort(([a], [b]) => a.localeCompare(b)).map(([status, count]) => status + ' ' + count).join(', '));
}
if (process.argv.includes('--open')) {
  for (const { id, batch, disposition, checks, remaining = [] } of entries) {
    if (disposition === 'mapped') continue;
    const verified = checks.filter(check => check.kind === 'automated' && check.result === 'pass').length;
    const reproduced = checks.filter(check => check.kind === 'automated' && check.result === 'known-fail').length;
    console.log(`\n${id} | ${batch} | ${disposition} | ${verified} passing checks | ${reproduced} reproduced failures`);
    for (const check of checks) {
      if (check.kind === 'blocker') console.log(`  ${check.assertion} Prerequisite. ${check.prerequisite}`);
      if (check.kind === 'manual' && check.result !== 'pass') {
        console.log(`  ${check.name} | ${check.environment} | ${check.result} | ${check.path}`);
      }
    }
    for (const item of remaining) console.log('  ' + item);
  }
}
console.log(`Catalog coverage: ${byId.size} IDs (${[...checkCount].map(([key, value]) => `${value} ${key}`).join(', ')})`);
