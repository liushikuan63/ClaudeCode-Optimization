'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const noWrap = require('../payload/skills/browser-e2e/scripts/assert-no-wrap.cjs');
const columnAlign = require('../payload/skills/browser-e2e/scripts/assert-column-align.cjs');
const { SCHEMA_VERSION, validateCoverageContract } = require('../payload/skills/browser-e2e/scripts/measurement-contract.cjs');

const checklistPath = path.join(__dirname, '../payload/skills/browser-e2e/references/table-layout-checklist.md');

function collectorScrollHelpers() {
  const checklist = fs.readFileSync(checklistPath, 'utf8').replaceAll('\r\n', '\n');
  const selectorStart = checklist.indexOf('    const bodyWrap = ');
  const selectorEnd = checklist.indexOf('    const direction = getComputedStyle(element).direction;', selectorStart);
  const helperStart = checklist.indexOf('const waitForLayout = () =>');
  const helperEnd = checklist.indexOf('\n\nreturn await (async () => {', helperStart);
  assert.ok(selectorStart >= 0 && selectorEnd > selectorStart, 'collector viewport selector must exist');
  assert.ok(helperStart >= 0 && helperEnd > helperStart, 'collector scroll helper must exist');

  const selectViewport = new Function('element', `${checklist.slice(selectorStart, selectorEnd)}\nreturn bodyWrap;`);
  const makeReachLogicalEdge = new Function('requestAnimationFrame',
    `${checklist.slice(helperStart, helperEnd)}\nreturn reachLogicalEdge;`);
  return { selectViewport, makeReachLogicalEdge };
}

function scrollingElement(ranges) {
  let layoutIndex = 0;
  let frame = 0;
  let scrollLeft = 0;
  return {
    get clientWidth() { return 100; },
    get scrollWidth() { return 100 + ranges[Math.min(layoutIndex, ranges.length - 1)]; },
    get scrollLeft() { return scrollLeft; },
    set scrollLeft(value) {
      const range = ranges[Math.min(layoutIndex, ranges.length - 1)];
      scrollLeft = Math.max(0, Math.min(value, range));
    },
    requestAnimationFrame(callback) {
      setImmediate(() => {
        frame += 1;
        if (frame % 2 === 0) layoutIndex += 1;
        callback();
      });
    }
  };
}

function fixedColumnMeasurement(scrollEvidence) {
  const measurement = columnAlign.fixturePass();
  Object.assign(measurement.tables[0], {
    hasFixedColumns: true,
    fixedColumnDetected: true,
    fixedSidesExpected: { left: false, right: true },
    fixedSidesDetected: { left: false, right: true },
    fixedChecks: [{ physicalSide: 'right', logicalEdge: 'end', reachedLogicalEdge: scrollEvidence.reached,
      scrollEvidence,
      scrollModel: 'ltr', fixedEdge: 1200, contentEdge: 1199,
      geometryBasis: 'rendered-content', rowsMeasured: 3 }]
  });
  return measurement;
}

function completeCoverage() {
  return noWrap.fixtureCoverage();
}

test('external coverage manifest makes valid no-wrap and column measurements PASS', () => {
  const noWrapResult = noWrap.assertMeasure(noWrap.fixturePass(), { coverage: completeCoverage() });
  assert.equal(noWrapResult.status, 'PASS');

  const columnCoverage = columnAlign.fixtureCoverage();
  const columnResult = columnAlign.assertTables(columnAlign.fixturePass(), { coverage: columnCoverage });
  assert.equal(columnResult.status, 'PASS');
});

test('coverage is INCONCLUSIVE when omitted or supplied only inline by measurement', () => {
  const measurement = noWrap.fixturePass();
  measurement.coverage = completeCoverage();
  assert.equal(noWrap.assertMeasure(measurement).status, 'INCONCLUSIVE');
  assert.equal(noWrap.assertMeasure(noWrap.fixturePass()).status, 'INCONCLUSIVE');
  assert.equal(columnAlign.assertTables(columnAlign.fixturePass()).status, 'INCONCLUSIVE');
});

test('schema v2 measurements and malformed external coverage fail closed', () => {
  const oldMeasurement = noWrap.fixturePass();
  oldMeasurement.schemaVersion = 2;
  const noWrapOldMeasurement = noWrap.assertMeasure(oldMeasurement, { coverage: completeCoverage() });
  assert.equal(noWrapOldMeasurement.status, 'FAIL');
  assert.match(noWrapOldMeasurement.failures.join('\n'), /schemaVersion=3/);

  const oldColumnMeasurement = columnAlign.fixturePass();
  oldColumnMeasurement.schemaVersion = 2;
  const columnOldMeasurement = columnAlign.assertTables(oldColumnMeasurement, {
    coverage: columnAlign.fixtureCoverage()
  });
  assert.equal(columnOldMeasurement.status, 'FAIL');
  assert.match(columnOldMeasurement.failures.join('\n'), /schemaVersion=3/);

  const oldCoverage = completeCoverage();
  oldCoverage.schemaVersion = 2;
  const failures = [];
  const notes = [];
  const result = validateCoverageContract(oldCoverage, failures, notes);
  assert.equal(result.state, 'invalid');
  assert.match(failures.join('\n'), /schemaVersion=3/);

  const noWrapOldCoverage = noWrap.assertMeasure(noWrap.fixturePass(), { coverage: oldCoverage });
  assert.equal(noWrapOldCoverage.status, 'FAIL');
  const columnOldCoverage = columnAlign.assertTables(columnAlign.fixturePass(), { coverage: oldCoverage });
  assert.equal(columnOldCoverage.status, 'FAIL');

  const inconclusiveWithoutReason = { ...completeCoverage(), status: 'inconclusive' };
  const inconclusiveFailures = [];
  validateCoverageContract(inconclusiveWithoutReason, inconclusiveFailures, []);
  assert.match(inconclusiveFailures.join('\n'), /必须记录 reason/);
});

test('coverage row and column expectations are independently checked', () => {
  const rowMismatch = completeCoverage();
  rowMismatch.expectedTables[0].expectedRowIndexes = [99];
  const noWrapResult = noWrap.assertMeasure(noWrap.fixturePass(), { coverage: rowMismatch });
  assert.equal(noWrapResult.status, 'FAIL');
  assert.match(noWrapResult.failures.join('\n'), /行覆盖与 expectedRowIndexes 不一致/);

  const columnMismatch = columnAlign.fixtureCoverage();
  columnMismatch.expectedTables[0].expectedColumnIndexes = [0, 1];
  const columnResult = columnAlign.assertTables(columnAlign.fixturePass(), { coverage: columnMismatch });
  assert.equal(columnResult.status, 'FAIL');
  assert.match(columnResult.failures.join('\n'), /列覆盖与 expectedColumnIndexes 不一致/);
});

test('observed row and column structures, indexes, and heights reject malformed measurements', () => {
  const noWrapRowObject = noWrap.fixturePass();
  noWrapRowObject.tables[0].rows[0] = null;
  const noWrapRowResult = noWrap.assertMeasure(noWrapRowObject, { coverage: completeCoverage() });
  assert.equal(noWrapRowResult.status, 'FAIL');
  assert.match(noWrapRowResult.failures.join('\n'), /量测项必须是对象/);

  const noWrapRowIndex = noWrap.fixturePass();
  noWrapRowIndex.tables[0].rows[0].rowIndex = -1;
  const noWrapIndexResult = noWrap.assertMeasure(noWrapRowIndex, { coverage: completeCoverage() });
  assert.equal(noWrapIndexResult.status, 'FAIL');
  assert.match(noWrapIndexResult.failures.join('\n'), /rowIndex 缺失或无效/);

  const columnRowHeight = columnAlign.fixturePass();
  columnRowHeight.tables[0].rows[0].height = 0;
  const heightResult = columnAlign.assertTables(columnRowHeight, { coverage: columnAlign.fixtureCoverage() });
  assert.equal(heightResult.status, 'FAIL');
  assert.match(heightResult.failures.join('\n'), /行高缺失或无效/);

  const columnObject = columnAlign.fixturePass();
  columnObject.tables[0].columns[0] = null;
  const columnObjectResult = columnAlign.assertTables(columnObject, { coverage: columnAlign.fixtureCoverage() });
  assert.equal(columnObjectResult.status, 'FAIL');
  assert.match(columnObjectResult.failures.join('\n'), /columns 含非对象项/);

  const columnIndex = columnAlign.fixturePass();
  columnIndex.tables[0].columns[0].index = -1;
  const columnIndexResult = columnAlign.assertTables(columnIndex, { coverage: columnAlign.fixtureCoverage() });
  assert.equal(columnIndexResult.status, 'FAIL');
  assert.match(columnIndexResult.failures.join('\n'), /index 缺失或无效/);
});

test('no-action measurements reject a free-form reason instead of treating it as coverage', () => {
  const measurement = noWrap.fixturePass();
  const cell = measurement.tables[0].rows[0].operationCell;
  cell.groups = [];
  cell.noActionsReason = 'selector-missed';

  const result = noWrap.assertMeasure(measurement, { coverage: completeCoverage() });
  assert.equal(result.status, 'FAIL');
  assert.match(result.failures.join('\n'), /noActionsReason 必须使用受控枚举/);
});

test('no-operation tables are NOT_APPLICABLE without claiming button-row coverage', () => {
  const measurement = noWrap.fixturePass();
  measurement.tables[0].hasOperationColumn = false;
  measurement.tables[0].rows = [];

  const result = noWrap.assertMeasure(measurement, { coverage: completeCoverage() });
  assert.equal(result.status, 'NOT_APPLICABLE');

  measurement.tables[0].columnIndexes = [1];
  const wrongColumns = noWrap.assertMeasure(measurement, { coverage: completeCoverage() });
  assert.equal(wrongColumns.status, 'FAIL');
  assert.match(wrongColumns.failures.join('\n'), /列覆盖与 expectedColumnIndexes 不一致/);
});

test('inconclusive external manifest propagates INCONCLUSIVE after a valid reason', () => {
  const coverage = completeCoverage();
  coverage.status = 'inconclusive';
  coverage.reason = 'route inventory was unavailable';
  assert.equal(noWrap.assertMeasure(noWrap.fixturePass(), { coverage }).status, 'INCONCLUSIVE');

  const columnCoverage = columnAlign.fixtureCoverage();
  columnCoverage.status = 'inconclusive';
  columnCoverage.reason = 'virtual-scroll end state was not observed';
  assert.equal(columnAlign.assertTables(columnAlign.fixturePass(), { coverage: columnCoverage }).status, 'INCONCLUSIVE');
});

test('CLI requires a separate coverage manifest path', () => {
  const noWrapArgs = noWrap.parseArgs(['measure.json', '--coverage-file', 'coverage.json', '--expect-pass']);
  assert.equal(noWrapArgs.coverageFile, 'coverage.json');
  assert.throws(() => noWrap.parseArgs(['measure.json', '--coverage-file']), /requires one path/);
  assert.throws(() => noWrap.parseArgs(['measure.json', '--coverage-file', 'measure.json']), /separate files/);

  const columnArgs = columnAlign.parseArgs(['measure.json', '--coverage-file', 'coverage.json', '--expect-pass']);
  assert.equal(columnArgs.coverageFile, 'coverage.json');
  assert.throws(() => columnAlign.parseArgs(['measure.json', '--coverage-file', 'measure.json']), /separate files/);
  assert.equal(SCHEMA_VERSION, 3);
});

test('documented table examples use a stable page key that can match the manifest', () => {
  const checklist = fs.readFileSync(path.join(__dirname, '../payload/skills/browser-e2e/references/table-layout-checklist.md'), 'utf8');
  const examples = [...checklist.matchAll(/```js\r?\n([\s\S]*?)```/g)]
    .map(match => match[1])
    .filter(source => source.includes('schemaVersion: 3'));

  assert.equal(examples.length, 2);
  for (const source of examples) {
    assert.match(source, /const page = location\.pathname \+ location\.search;/);
    assert.doesNotMatch(source, /page:\s*location\.href/);
  }
  assert.match(checklist, /"page": "\/records"/);
});

test('collector selects the moving inner viewport when the outer wrapper is stationary', async () => {
  const { selectViewport, makeReachLogicalEdge } = collectorScrollHelpers();
  const outer = scrollingElement([0]);
  const inner = scrollingElement([400, 400, 400]);
  const table = {
    querySelector(selector) {
      if (selector === '.el-table__body-wrapper .el-scrollbar__wrap') return inner;
      if (selector === '.el-table__body-wrapper') return outer;
      return null;
    }
  };
  const viewport = selectViewport(table);
  const evidence = await makeReachLogicalEdge(viewport.requestAnimationFrame.bind(viewport))(
    viewport, 'end', 'ltr', {}
  );
  const result = columnAlign.assertTables(fixedColumnMeasurement(evidence), {
    coverage: columnAlign.fixtureCoverage()
  });

  assert.equal(viewport, inner);
  assert.deepEqual(evidence, {
    reached: true, status: 'verified', reason: 'scroll range and edge position are stable'
  });
  assert.equal(result.status, 'PASS');
  assert.equal(inner.scrollLeft, 400);
  assert.equal(outer.scrollLeft, 0);
});

test('collector cannot pass a fixed-edge check when the only viewport has no scroll range', async () => {
  const { selectViewport, makeReachLogicalEdge } = collectorScrollHelpers();
  const outer = scrollingElement([0]);
  const table = {
    querySelector(selector) {
      if (selector === '.el-table__body-wrapper .el-scrollbar__wrap') return null;
      if (selector === '.el-table__body-wrapper') return outer;
      return null;
    }
  };
  const viewport = selectViewport(table);
  const evidence = await makeReachLogicalEdge(viewport.requestAnimationFrame.bind(viewport))(
    viewport, 'end', 'ltr', {}
  );
  const result = columnAlign.assertTables(fixedColumnMeasurement(evidence), {
    coverage: columnAlign.fixtureCoverage()
  });

  assert.deepEqual(evidence, {
    reached: false, status: 'inconclusive', reason: 'scroll range is missing, zero, or invalid'
  });
  assert.equal(result.status, 'FAIL');
  assert.match(result.failures.join('\n'), /必须实测到对应逻辑边界/);
});

test('collector repositions against the expanded range after layout growth', async () => {
  const { makeReachLogicalEdge } = collectorScrollHelpers();
  const viewport = scrollingElement([200, 500, 500]);
  const evidence = await makeReachLogicalEdge(viewport.requestAnimationFrame.bind(viewport))(
    viewport, 'end', 'ltr', {}
  );
  const result = columnAlign.assertTables(fixedColumnMeasurement(evidence), {
    coverage: columnAlign.fixtureCoverage()
  });

  assert.equal(evidence.status, 'verified');
  assert.equal(result.status, 'PASS');
  assert.equal(viewport.scrollLeft, 500);
});

test('RTL adapter confirmation also requires a positive and stable range', async () => {
  const { makeReachLogicalEdge } = collectorScrollHelpers();
  const positions = [];
  const config = {
    reachLogicalEdge(viewport) {
      viewport.scrollLeft = viewport.scrollWidth - viewport.clientWidth;
      positions.push(viewport.scrollLeft);
    },
    isAtLogicalEdge(viewport) {
      return viewport.scrollLeft === viewport.scrollWidth - viewport.clientWidth;
    },
  };
  const outer = scrollingElement([0]);
  const missing = await makeReachLogicalEdge(outer.requestAnimationFrame)(outer, 'end', 'rtl', config);
  assert.equal(missing.status, 'inconclusive');
  assert.equal(missing.reached, false);
  const inner = scrollingElement([200, 500, 500]);
  const settled = await makeReachLogicalEdge(inner.requestAnimationFrame)(inner, 'end', 'rtl', config);
  assert.equal(settled.reached, true);
  assert.deepEqual(positions, [200, 500]);
});

test('an explicit RTL adapter failure takes precedence over a stale edge confirmation', async () => {
  const { makeReachLogicalEdge } = collectorScrollHelpers();
  const viewport = scrollingElement([200]);
  const reach = makeReachLogicalEdge(viewport.requestAnimationFrame);
  let confirmations = 0;
  const config = {
    async reachLogicalEdge() { return false; },
    isAtLogicalEdge() { confirmations += 1; return true; }
  };
  const evidence = await reach(viewport, 'end', 'rtl', config);
  assert.equal(evidence.status, 'inconclusive');
  assert.equal(evidence.reached, false);
  assert.equal(confirmations, 0);
  assert.equal((await reach(viewport, 'end', 'unknown', {})).status, 'inconclusive');
});

test('collector reports an unstable range as inconclusive within a bounded retry count', async () => {
  const { makeReachLogicalEdge } = collectorScrollHelpers();
  const viewport = scrollingElement([100, 200, 300]);
  let frameCount = 0;
  const requestAnimationFrame = callback => {
    frameCount += 1;
    viewport.requestAnimationFrame(callback);
  };
  const evidence = await makeReachLogicalEdge(requestAnimationFrame)(viewport, 'end', 'ltr', {});
  const result = columnAlign.assertTables(fixedColumnMeasurement(evidence), {
    coverage: columnAlign.fixtureCoverage()
  });

  assert.deepEqual(evidence, {
    reached: false, status: 'inconclusive', reason: 'scroll range or edge position did not stabilize within two attempts'
  });
  assert.equal(result.status, 'FAIL');
  assert.equal(frameCount, 4);
});

test('a stationary one-pixel range cannot satisfy the opposite LTR edge', async () => {
  const { makeReachLogicalEdge } = collectorScrollHelpers();
  const viewport = scrollingElement([1]);
  Object.defineProperty(viewport, 'scrollLeft', { get: () => 0, set() {} });
  const evidence = await makeReachLogicalEdge(viewport.requestAnimationFrame)(viewport, 'end', 'ltr', {});
  assert.equal(evidence.status, 'inconclusive');
  assert.equal(evidence.reached, false);
});
