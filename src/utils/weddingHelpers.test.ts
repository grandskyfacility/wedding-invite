import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildIcsContent,
  formatPad,
  getCountdown,
  getScratchCoverage,
  shouldAutoOpen,
} from './weddingHelpers';

test('formatPad pads single digits and clamps negatives', () => {
  assert.equal(formatPad(0), '00');
  assert.equal(formatPad(7), '07');
  assert.equal(formatPad(42), '42');
  assert.equal(formatPad(-3), '00');
});

test('getCountdown computes exact remaining time before wedding', () => {
  const target = '2027-02-02T17:00:00+05:30';
  const targetMs = new Date(target).getTime();
  const deltaMs = ((2 * 24 + 5) * 3600 + 18 * 60 + 43) * 1000;
  const result = getCountdown(target, targetMs - deltaMs);

  assert.equal(result.isPast, false);
  assert.equal(result.days, 2);
  assert.equal(result.hours, 5);
  assert.equal(result.minutes, 18);
  assert.equal(result.seconds, 43);
});

test('getCountdown marks past or invalid targets as past with zeros', () => {
  const target = '2027-02-02T17:00:00+05:30';
  const afterMs = new Date(target).getTime() + 60_000;
  assert.deepEqual(getCountdown(target, afterMs), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: true,
  });

  assert.deepEqual(getCountdown('not-a-date', afterMs), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: true,
  });
});

test('buildIcsContent creates valid escaped calendar invite', () => {
  const ics = buildIcsContent(
    {
      id: 'wedding',
      title: 'Shrestha & Harsh Wedding',
      description: 'Ceremony at 5 PM, Ethnic Traditional',
      location: 'Mangalam Palace, Kaimganj, UP',
      startIso: '2027-02-02T17:00:00+05:30',
      endIso: '2027-02-02T23:00:00+05:30',
    },
    '2026-12-26T12:00:00Z'
  );

  assert.ok(ics.includes('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.includes('DTSTART:20270202T113000Z\r\n'));
  assert.ok(ics.includes('DTEND:20270202T173000Z\r\n'));
  assert.ok(ics.includes('SUMMARY:Shrestha & Harsh Wedding\r\n'));
  assert.ok(ics.includes('LOCATION:Mangalam Palace\\, Kaimganj\\, UP\r\n'));
  assert.ok(ics.includes('END:VCALENDAR\r\n'));
});

test('getScratchCoverage calculates cleared alpha ratio', () => {
  const pixels = new Uint8ClampedArray([
    0, 0, 0, 0,
    0, 0, 0, 255,
    0, 0, 0, 64,
    0, 0, 0, 255,
  ]);
  assert.equal(getScratchCoverage(pixels), 0.5);
  assert.equal(getScratchCoverage(new Uint8ClampedArray([])), 0);
});

test('shouldAutoOpen respects autostart=1 query param', () => {
  assert.equal(shouldAutoOpen('?autostart=1'), true);
  assert.equal(shouldAutoOpen('?foo=bar&autostart=1'), true);
  assert.equal(shouldAutoOpen('?autostart=0'), false);
  assert.equal(shouldAutoOpen(''), false);
});
