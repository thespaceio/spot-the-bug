// Checks the Game Night day rule (Fridays and Sundays, when restricted), and that play is open every day by default. 6 November 2026 is a Friday; WAT is UTC+1.
import assert from 'node:assert/strict';
import { isGameNight, nextGameNight, nextGameNightLabel } from '../assets/js/gamenight.js';

const at = (iso) => Date.parse(iso);
const isOpenOn = (iso) => isGameNight(at(iso), true);   // the restricted rule
assert.equal(isOpenOn('2026-11-05T22:59:00Z'), false, 'Thursday 23:59 WAT is closed');
assert.equal(isOpenOn('2026-11-05T23:00:00Z'), true, 'Friday 00:00 WAT is open');
assert.equal(isOpenOn('2026-11-06T17:00:00Z'), true, 'Friday 18:00 WAT is open');
assert.equal(isOpenOn('2026-11-06T22:59:00Z'), true, 'Friday 23:59 WAT is open');
assert.equal(isOpenOn('2026-11-06T23:00:00Z'), false, 'Saturday 00:00 WAT is closed');
assert.equal(isOpenOn('2026-11-07T22:59:00Z'), false, 'Saturday 23:59 WAT is closed');
assert.equal(isOpenOn('2026-11-07T23:00:00Z'), true, 'Sunday 00:00 WAT is open');
assert.equal(isOpenOn('2026-11-08T18:00:00Z'), true, 'Sunday 19:00 WAT is open');
assert.equal(isOpenOn('2026-11-08T22:59:00Z'), true, 'Sunday 23:59 WAT is open');
assert.equal(isOpenOn('2026-11-08T23:00:00Z'), false, 'Monday 00:00 WAT is closed');
assert.equal(isOpenOn('2026-11-10T12:00:00Z'), false, 'Tuesday is closed');
assert.equal(isOpenOn('2026-12-31T23:30:00Z'), true, 'Friday 1 January 2027 in WAT is open');
assert.equal(isGameNight(at('2026-11-04T12:00:00Z'), false), true, 'always open when the restriction is off');
assert.equal(isGameNight(at('2026-11-10T12:00:00Z')), true, 'open every day by default (a Tuesday)');
assert.equal(isGameNight(at('2026-11-07T12:00:00Z')), true, 'open every day by default (a Saturday)');
assert.equal(nextGameNight(at('2026-11-04T12:00:00Z')).toISOString(), '2026-11-05T23:00:00.000Z');
assert.equal(nextGameNightLabel(at('2026-11-04T12:00:00Z')), 'Friday 6 November');
assert.equal(nextGameNightLabel(at('2026-11-07T10:00:00Z')), 'Sunday 8 November', 'Saturday points to Sunday');
assert.equal(nextGameNightLabel(at('2026-11-06T10:00:00Z')), 'Friday 6 November', 'a game day counts as today');
assert.equal(nextGameNightLabel(at('2026-11-09T10:00:00Z')), 'Friday 13 November', 'Monday points to Friday');
assert.equal(nextGameNightLabel(at('2026-11-08T23:30:00Z')), 'Friday 13 November', 'Sunday night in UTC is already Monday in WAT');
console.log('Game Night rule: all checks passed');
