import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildYouTubeWatchUrl,
  formatSecondsAsTimestamp,
  parseYouTubeVideoId,
  shouldSeekToStart,
} from './musicHelpers';

test('parseYouTubeVideoId extracts ID from standard and short URLs', () => {
  assert.equal(
    parseYouTubeVideoId('https://www.youtube.com/watch?v=M-dsSdYJ-cw'),
    'M-dsSdYJ-cw'
  );
  assert.equal(
    parseYouTubeVideoId('https://youtu.be/M-dsSdYJ-cw?t=62'),
    'M-dsSdYJ-cw'
  );
  assert.equal(
    parseYouTubeVideoId('https://www.youtube.com/embed/M-dsSdYJ-cw'),
    'M-dsSdYJ-cw'
  );
  assert.equal(parseYouTubeVideoId('https://example.com/nope'), null);
  assert.equal(parseYouTubeVideoId(''), null);
});

test('formatSecondsAsTimestamp formats 62 seconds as 1:02', () => {
  assert.equal(formatSecondsAsTimestamp(62), '1:02');
  assert.equal(formatSecondsAsTimestamp(0), '0:00');
  assert.equal(formatSecondsAsTimestamp(125), '2:05');
  assert.equal(formatSecondsAsTimestamp(-10), '0:00');
});

test('shouldSeekToStart returns true only when behind target offset', () => {
  assert.equal(shouldSeekToStart(0, 62), true);
  assert.equal(shouldSeekToStart(45, 62), true);
  assert.equal(shouldSeekToStart(61.5, 62), false);
  assert.equal(shouldSeekToStart(95, 62), false);
  assert.equal(shouldSeekToStart(NaN, 62), true);
});

test('buildYouTubeWatchUrl includes exact start offset', () => {
  assert.equal(
    buildYouTubeWatchUrl('M-dsSdYJ-cw', 62),
    'https://www.youtube.com/watch?v=M-dsSdYJ-cw&t=62s'
  );
});
