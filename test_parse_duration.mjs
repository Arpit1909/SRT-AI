// =============================================================================
// SRT-AI  ·  parseDuration test suite
// =============================================================================
// Validates the parseDuration function used for Google Cloud STT durations.
//
// Run:  node test_parse_duration.mjs
// =============================================================================

import { strict as assert } from 'node:assert';
import { parseDuration } from './utils.js';

let passed = 0, failed = 0;
const test = (name, fn) => {
    try {
        fn();
        passed++;
        console.log(`  PASS  ${name}`);
    } catch (e) {
        failed++;
        console.log(`  FAIL  ${name}\n        ${e.message}`);
    }
};

console.log('\n=== parseDuration tests ===');

test('null input returns 0', () => {
    assert.equal(parseDuration(null), 0);
});

test('undefined input returns 0', () => {
    assert.equal(parseDuration(undefined), 0);
});

test('empty object returns 0', () => {
    assert.equal(parseDuration({}), 0);
});

test('seconds as string', () => {
    assert.equal(parseDuration({ seconds: '10' }), 10);
});

test('seconds as number', () => {
    assert.equal(parseDuration({ seconds: 10 }), 10);
});

test('nanos as string', () => {
    assert.equal(parseDuration({ nanos: '500000000' }), 0.5);
});

test('nanos as number', () => {
    assert.equal(parseDuration({ nanos: 500000000 }), 0.5);
});

test('both seconds and nanos (strings)', () => {
    assert.equal(parseDuration({ seconds: '1', nanos: '500000000' }), 1.5);
});

test('both seconds and nanos (numbers)', () => {
    assert.equal(parseDuration({ seconds: 2, nanos: 250000000 }), 2.25);
});

test('large values', () => {
    assert.equal(parseDuration({ seconds: '3600', nanos: '999999999' }), 3600.999999999);
});

console.log('\n' + '='.repeat(60));
console.log(`  RESULTS:  ${passed} passed · ${failed} failed`);
console.log('='.repeat(60));
if (failed > 0) process.exit(1);
