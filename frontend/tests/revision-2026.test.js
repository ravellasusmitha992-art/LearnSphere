import test from 'node:test';
import assert from 'node:assert/strict';
import {nextReview} from '../src/utils/revisionSchedule.js';

test('2026-01-01 again repetition 0', () => {
  const actual = nextReview('2026-01-01', 'again', 0);
  assert.equal(actual.date, '2026-01-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-01 again repetition 1', () => {
  const actual = nextReview('2026-01-01', 'again', 1);
  assert.equal(actual.date, '2026-01-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-01 again repetition 3', () => {
  const actual = nextReview('2026-01-01', 'again', 3);
  assert.equal(actual.date, '2026-01-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-01 again repetition 8', () => {
  const actual = nextReview('2026-01-01', 'again', 8);
  assert.equal(actual.date, '2026-01-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-01 hard repetition 0', () => {
  const actual = nextReview('2026-01-01', 'hard', 0);
  assert.equal(actual.date, '2026-01-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-01-01 hard repetition 1', () => {
  const actual = nextReview('2026-01-01', 'hard', 1);
  assert.equal(actual.date, '2026-01-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-01-01 hard repetition 3', () => {
  const actual = nextReview('2026-01-01', 'hard', 3);
  assert.equal(actual.date, '2026-01-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-01-01 hard repetition 8', () => {
  const actual = nextReview('2026-01-01', 'hard', 8);
  assert.equal(actual.date, '2026-06-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-01-01 good repetition 0', () => {
  const actual = nextReview('2026-01-01', 'good', 0);
  assert.equal(actual.date, '2026-01-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-01-01 good repetition 1', () => {
  const actual = nextReview('2026-01-01', 'good', 1);
  assert.equal(actual.date, '2026-01-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-01-01 good repetition 3', () => {
  const actual = nextReview('2026-01-01', 'good', 3);
  assert.equal(actual.date, '2026-02-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-01-01 good repetition 8', () => {
  const actual = nextReview('2026-01-01', 'good', 8);
  assert.equal(actual.date, '2026-06-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-01-01 easy repetition 0', () => {
  const actual = nextReview('2026-01-01', 'easy', 0);
  assert.equal(actual.date, '2026-01-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-01-01 easy repetition 1', () => {
  const actual = nextReview('2026-01-01', 'easy', 1);
  assert.equal(actual.date, '2026-01-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-01-01 easy repetition 3', () => {
  const actual = nextReview('2026-01-01', 'easy', 3);
  assert.equal(actual.date, '2026-02-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-01-01 easy repetition 8', () => {
  const actual = nextReview('2026-01-01', 'easy', 8);
  assert.equal(actual.date, '2026-06-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-01-15 again repetition 0', () => {
  const actual = nextReview('2026-01-15', 'again', 0);
  assert.equal(actual.date, '2026-01-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-15 again repetition 1', () => {
  const actual = nextReview('2026-01-15', 'again', 1);
  assert.equal(actual.date, '2026-01-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-15 again repetition 3', () => {
  const actual = nextReview('2026-01-15', 'again', 3);
  assert.equal(actual.date, '2026-01-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-15 again repetition 8', () => {
  const actual = nextReview('2026-01-15', 'again', 8);
  assert.equal(actual.date, '2026-01-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-15 hard repetition 0', () => {
  const actual = nextReview('2026-01-15', 'hard', 0);
  assert.equal(actual.date, '2026-01-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-01-15 hard repetition 1', () => {
  const actual = nextReview('2026-01-15', 'hard', 1);
  assert.equal(actual.date, '2026-01-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-01-15 hard repetition 3', () => {
  const actual = nextReview('2026-01-15', 'hard', 3);
  assert.equal(actual.date, '2026-01-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-01-15 hard repetition 8', () => {
  const actual = nextReview('2026-01-15', 'hard', 8);
  assert.equal(actual.date, '2026-07-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-01-15 good repetition 0', () => {
  const actual = nextReview('2026-01-15', 'good', 0);
  assert.equal(actual.date, '2026-01-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-01-15 good repetition 1', () => {
  const actual = nextReview('2026-01-15', 'good', 1);
  assert.equal(actual.date, '2026-01-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-01-15 good repetition 3', () => {
  const actual = nextReview('2026-01-15', 'good', 3);
  assert.equal(actual.date, '2026-02-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-01-15 good repetition 8', () => {
  const actual = nextReview('2026-01-15', 'good', 8);
  assert.equal(actual.date, '2026-07-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-01-15 easy repetition 0', () => {
  const actual = nextReview('2026-01-15', 'easy', 0);
  assert.equal(actual.date, '2026-01-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-01-15 easy repetition 1', () => {
  const actual = nextReview('2026-01-15', 'easy', 1);
  assert.equal(actual.date, '2026-01-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-01-15 easy repetition 3', () => {
  const actual = nextReview('2026-01-15', 'easy', 3);
  assert.equal(actual.date, '2026-03-12');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-01-15 easy repetition 8', () => {
  const actual = nextReview('2026-01-15', 'easy', 8);
  assert.equal(actual.date, '2026-07-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-01-28 again repetition 0', () => {
  const actual = nextReview('2026-01-28', 'again', 0);
  assert.equal(actual.date, '2026-01-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-28 again repetition 1', () => {
  const actual = nextReview('2026-01-28', 'again', 1);
  assert.equal(actual.date, '2026-01-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-28 again repetition 3', () => {
  const actual = nextReview('2026-01-28', 'again', 3);
  assert.equal(actual.date, '2026-01-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-28 again repetition 8', () => {
  const actual = nextReview('2026-01-28', 'again', 8);
  assert.equal(actual.date, '2026-01-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-01-28 hard repetition 0', () => {
  const actual = nextReview('2026-01-28', 'hard', 0);
  assert.equal(actual.date, '2026-01-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-01-28 hard repetition 1', () => {
  const actual = nextReview('2026-01-28', 'hard', 1);
  assert.equal(actual.date, '2026-02-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-01-28 hard repetition 3', () => {
  const actual = nextReview('2026-01-28', 'hard', 3);
  assert.equal(actual.date, '2026-02-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-01-28 hard repetition 8', () => {
  const actual = nextReview('2026-01-28', 'hard', 8);
  assert.equal(actual.date, '2026-07-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-01-28 good repetition 0', () => {
  const actual = nextReview('2026-01-28', 'good', 0);
  assert.equal(actual.date, '2026-02-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-01-28 good repetition 1', () => {
  const actual = nextReview('2026-01-28', 'good', 1);
  assert.equal(actual.date, '2026-02-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-01-28 good repetition 3', () => {
  const actual = nextReview('2026-01-28', 'good', 3);
  assert.equal(actual.date, '2026-03-01');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-01-28 good repetition 8', () => {
  const actual = nextReview('2026-01-28', 'good', 8);
  assert.equal(actual.date, '2026-07-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-01-28 easy repetition 0', () => {
  const actual = nextReview('2026-01-28', 'easy', 0);
  assert.equal(actual.date, '2026-02-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-01-28 easy repetition 1', () => {
  const actual = nextReview('2026-01-28', 'easy', 1);
  assert.equal(actual.date, '2026-02-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-01-28 easy repetition 3', () => {
  const actual = nextReview('2026-01-28', 'easy', 3);
  assert.equal(actual.date, '2026-03-25');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-01-28 easy repetition 8', () => {
  const actual = nextReview('2026-01-28', 'easy', 8);
  assert.equal(actual.date, '2026-07-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-02-01 again repetition 0', () => {
  const actual = nextReview('2026-02-01', 'again', 0);
  assert.equal(actual.date, '2026-02-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-01 again repetition 1', () => {
  const actual = nextReview('2026-02-01', 'again', 1);
  assert.equal(actual.date, '2026-02-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-01 again repetition 3', () => {
  const actual = nextReview('2026-02-01', 'again', 3);
  assert.equal(actual.date, '2026-02-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-01 again repetition 8', () => {
  const actual = nextReview('2026-02-01', 'again', 8);
  assert.equal(actual.date, '2026-02-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-01 hard repetition 0', () => {
  const actual = nextReview('2026-02-01', 'hard', 0);
  assert.equal(actual.date, '2026-02-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-02-01 hard repetition 1', () => {
  const actual = nextReview('2026-02-01', 'hard', 1);
  assert.equal(actual.date, '2026-02-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-02-01 hard repetition 3', () => {
  const actual = nextReview('2026-02-01', 'hard', 3);
  assert.equal(actual.date, '2026-02-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-02-01 hard repetition 8', () => {
  const actual = nextReview('2026-02-01', 'hard', 8);
  assert.equal(actual.date, '2026-07-31');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-02-01 good repetition 0', () => {
  const actual = nextReview('2026-02-01', 'good', 0);
  assert.equal(actual.date, '2026-02-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-02-01 good repetition 1', () => {
  const actual = nextReview('2026-02-01', 'good', 1);
  assert.equal(actual.date, '2026-02-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-02-01 good repetition 3', () => {
  const actual = nextReview('2026-02-01', 'good', 3);
  assert.equal(actual.date, '2026-03-05');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-02-01 good repetition 8', () => {
  const actual = nextReview('2026-02-01', 'good', 8);
  assert.equal(actual.date, '2026-07-31');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-02-01 easy repetition 0', () => {
  const actual = nextReview('2026-02-01', 'easy', 0);
  assert.equal(actual.date, '2026-02-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-02-01 easy repetition 1', () => {
  const actual = nextReview('2026-02-01', 'easy', 1);
  assert.equal(actual.date, '2026-02-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-02-01 easy repetition 3', () => {
  const actual = nextReview('2026-02-01', 'easy', 3);
  assert.equal(actual.date, '2026-03-29');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-02-01 easy repetition 8', () => {
  const actual = nextReview('2026-02-01', 'easy', 8);
  assert.equal(actual.date, '2026-07-31');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-02-15 again repetition 0', () => {
  const actual = nextReview('2026-02-15', 'again', 0);
  assert.equal(actual.date, '2026-02-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-15 again repetition 1', () => {
  const actual = nextReview('2026-02-15', 'again', 1);
  assert.equal(actual.date, '2026-02-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-15 again repetition 3', () => {
  const actual = nextReview('2026-02-15', 'again', 3);
  assert.equal(actual.date, '2026-02-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-15 again repetition 8', () => {
  const actual = nextReview('2026-02-15', 'again', 8);
  assert.equal(actual.date, '2026-02-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-15 hard repetition 0', () => {
  const actual = nextReview('2026-02-15', 'hard', 0);
  assert.equal(actual.date, '2026-02-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-02-15 hard repetition 1', () => {
  const actual = nextReview('2026-02-15', 'hard', 1);
  assert.equal(actual.date, '2026-02-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-02-15 hard repetition 3', () => {
  const actual = nextReview('2026-02-15', 'hard', 3);
  assert.equal(actual.date, '2026-03-03');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-02-15 hard repetition 8', () => {
  const actual = nextReview('2026-02-15', 'hard', 8);
  assert.equal(actual.date, '2026-08-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-02-15 good repetition 0', () => {
  const actual = nextReview('2026-02-15', 'good', 0);
  assert.equal(actual.date, '2026-02-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-02-15 good repetition 1', () => {
  const actual = nextReview('2026-02-15', 'good', 1);
  assert.equal(actual.date, '2026-02-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-02-15 good repetition 3', () => {
  const actual = nextReview('2026-02-15', 'good', 3);
  assert.equal(actual.date, '2026-03-19');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-02-15 good repetition 8', () => {
  const actual = nextReview('2026-02-15', 'good', 8);
  assert.equal(actual.date, '2026-08-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-02-15 easy repetition 0', () => {
  const actual = nextReview('2026-02-15', 'easy', 0);
  assert.equal(actual.date, '2026-02-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-02-15 easy repetition 1', () => {
  const actual = nextReview('2026-02-15', 'easy', 1);
  assert.equal(actual.date, '2026-03-01');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-02-15 easy repetition 3', () => {
  const actual = nextReview('2026-02-15', 'easy', 3);
  assert.equal(actual.date, '2026-04-12');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-02-15 easy repetition 8', () => {
  const actual = nextReview('2026-02-15', 'easy', 8);
  assert.equal(actual.date, '2026-08-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-02-28 again repetition 0', () => {
  const actual = nextReview('2026-02-28', 'again', 0);
  assert.equal(actual.date, '2026-03-01');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-28 again repetition 1', () => {
  const actual = nextReview('2026-02-28', 'again', 1);
  assert.equal(actual.date, '2026-03-01');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-28 again repetition 3', () => {
  const actual = nextReview('2026-02-28', 'again', 3);
  assert.equal(actual.date, '2026-03-01');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-28 again repetition 8', () => {
  const actual = nextReview('2026-02-28', 'again', 8);
  assert.equal(actual.date, '2026-03-01');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-02-28 hard repetition 0', () => {
  const actual = nextReview('2026-02-28', 'hard', 0);
  assert.equal(actual.date, '2026-03-02');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-02-28 hard repetition 1', () => {
  const actual = nextReview('2026-02-28', 'hard', 1);
  assert.equal(actual.date, '2026-03-04');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-02-28 hard repetition 3', () => {
  const actual = nextReview('2026-02-28', 'hard', 3);
  assert.equal(actual.date, '2026-03-16');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-02-28 hard repetition 8', () => {
  const actual = nextReview('2026-02-28', 'hard', 8);
  assert.equal(actual.date, '2026-08-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-02-28 good repetition 0', () => {
  const actual = nextReview('2026-02-28', 'good', 0);
  assert.equal(actual.date, '2026-03-04');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-02-28 good repetition 1', () => {
  const actual = nextReview('2026-02-28', 'good', 1);
  assert.equal(actual.date, '2026-03-08');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-02-28 good repetition 3', () => {
  const actual = nextReview('2026-02-28', 'good', 3);
  assert.equal(actual.date, '2026-04-01');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-02-28 good repetition 8', () => {
  const actual = nextReview('2026-02-28', 'good', 8);
  assert.equal(actual.date, '2026-08-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-02-28 easy repetition 0', () => {
  const actual = nextReview('2026-02-28', 'easy', 0);
  assert.equal(actual.date, '2026-03-07');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-02-28 easy repetition 1', () => {
  const actual = nextReview('2026-02-28', 'easy', 1);
  assert.equal(actual.date, '2026-03-14');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-02-28 easy repetition 3', () => {
  const actual = nextReview('2026-02-28', 'easy', 3);
  assert.equal(actual.date, '2026-04-25');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-02-28 easy repetition 8', () => {
  const actual = nextReview('2026-02-28', 'easy', 8);
  assert.equal(actual.date, '2026-08-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-03-01 again repetition 0', () => {
  const actual = nextReview('2026-03-01', 'again', 0);
  assert.equal(actual.date, '2026-03-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-01 again repetition 1', () => {
  const actual = nextReview('2026-03-01', 'again', 1);
  assert.equal(actual.date, '2026-03-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-01 again repetition 3', () => {
  const actual = nextReview('2026-03-01', 'again', 3);
  assert.equal(actual.date, '2026-03-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-01 again repetition 8', () => {
  const actual = nextReview('2026-03-01', 'again', 8);
  assert.equal(actual.date, '2026-03-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-01 hard repetition 0', () => {
  const actual = nextReview('2026-03-01', 'hard', 0);
  assert.equal(actual.date, '2026-03-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-03-01 hard repetition 1', () => {
  const actual = nextReview('2026-03-01', 'hard', 1);
  assert.equal(actual.date, '2026-03-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-03-01 hard repetition 3', () => {
  const actual = nextReview('2026-03-01', 'hard', 3);
  assert.equal(actual.date, '2026-03-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-03-01 hard repetition 8', () => {
  const actual = nextReview('2026-03-01', 'hard', 8);
  assert.equal(actual.date, '2026-08-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-03-01 good repetition 0', () => {
  const actual = nextReview('2026-03-01', 'good', 0);
  assert.equal(actual.date, '2026-03-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-03-01 good repetition 1', () => {
  const actual = nextReview('2026-03-01', 'good', 1);
  assert.equal(actual.date, '2026-03-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-03-01 good repetition 3', () => {
  const actual = nextReview('2026-03-01', 'good', 3);
  assert.equal(actual.date, '2026-04-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-03-01 good repetition 8', () => {
  const actual = nextReview('2026-03-01', 'good', 8);
  assert.equal(actual.date, '2026-08-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-03-01 easy repetition 0', () => {
  const actual = nextReview('2026-03-01', 'easy', 0);
  assert.equal(actual.date, '2026-03-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-03-01 easy repetition 1', () => {
  const actual = nextReview('2026-03-01', 'easy', 1);
  assert.equal(actual.date, '2026-03-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-03-01 easy repetition 3', () => {
  const actual = nextReview('2026-03-01', 'easy', 3);
  assert.equal(actual.date, '2026-04-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-03-01 easy repetition 8', () => {
  const actual = nextReview('2026-03-01', 'easy', 8);
  assert.equal(actual.date, '2026-08-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-03-15 again repetition 0', () => {
  const actual = nextReview('2026-03-15', 'again', 0);
  assert.equal(actual.date, '2026-03-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-15 again repetition 1', () => {
  const actual = nextReview('2026-03-15', 'again', 1);
  assert.equal(actual.date, '2026-03-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-15 again repetition 3', () => {
  const actual = nextReview('2026-03-15', 'again', 3);
  assert.equal(actual.date, '2026-03-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-15 again repetition 8', () => {
  const actual = nextReview('2026-03-15', 'again', 8);
  assert.equal(actual.date, '2026-03-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-15 hard repetition 0', () => {
  const actual = nextReview('2026-03-15', 'hard', 0);
  assert.equal(actual.date, '2026-03-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-03-15 hard repetition 1', () => {
  const actual = nextReview('2026-03-15', 'hard', 1);
  assert.equal(actual.date, '2026-03-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-03-15 hard repetition 3', () => {
  const actual = nextReview('2026-03-15', 'hard', 3);
  assert.equal(actual.date, '2026-03-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-03-15 hard repetition 8', () => {
  const actual = nextReview('2026-03-15', 'hard', 8);
  assert.equal(actual.date, '2026-09-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-03-15 good repetition 0', () => {
  const actual = nextReview('2026-03-15', 'good', 0);
  assert.equal(actual.date, '2026-03-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-03-15 good repetition 1', () => {
  const actual = nextReview('2026-03-15', 'good', 1);
  assert.equal(actual.date, '2026-03-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-03-15 good repetition 3', () => {
  const actual = nextReview('2026-03-15', 'good', 3);
  assert.equal(actual.date, '2026-04-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-03-15 good repetition 8', () => {
  const actual = nextReview('2026-03-15', 'good', 8);
  assert.equal(actual.date, '2026-09-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-03-15 easy repetition 0', () => {
  const actual = nextReview('2026-03-15', 'easy', 0);
  assert.equal(actual.date, '2026-03-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-03-15 easy repetition 1', () => {
  const actual = nextReview('2026-03-15', 'easy', 1);
  assert.equal(actual.date, '2026-03-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-03-15 easy repetition 3', () => {
  const actual = nextReview('2026-03-15', 'easy', 3);
  assert.equal(actual.date, '2026-05-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-03-15 easy repetition 8', () => {
  const actual = nextReview('2026-03-15', 'easy', 8);
  assert.equal(actual.date, '2026-09-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-03-28 again repetition 0', () => {
  const actual = nextReview('2026-03-28', 'again', 0);
  assert.equal(actual.date, '2026-03-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-28 again repetition 1', () => {
  const actual = nextReview('2026-03-28', 'again', 1);
  assert.equal(actual.date, '2026-03-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-28 again repetition 3', () => {
  const actual = nextReview('2026-03-28', 'again', 3);
  assert.equal(actual.date, '2026-03-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-28 again repetition 8', () => {
  const actual = nextReview('2026-03-28', 'again', 8);
  assert.equal(actual.date, '2026-03-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-03-28 hard repetition 0', () => {
  const actual = nextReview('2026-03-28', 'hard', 0);
  assert.equal(actual.date, '2026-03-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-03-28 hard repetition 1', () => {
  const actual = nextReview('2026-03-28', 'hard', 1);
  assert.equal(actual.date, '2026-04-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-03-28 hard repetition 3', () => {
  const actual = nextReview('2026-03-28', 'hard', 3);
  assert.equal(actual.date, '2026-04-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-03-28 hard repetition 8', () => {
  const actual = nextReview('2026-03-28', 'hard', 8);
  assert.equal(actual.date, '2026-09-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-03-28 good repetition 0', () => {
  const actual = nextReview('2026-03-28', 'good', 0);
  assert.equal(actual.date, '2026-04-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-03-28 good repetition 1', () => {
  const actual = nextReview('2026-03-28', 'good', 1);
  assert.equal(actual.date, '2026-04-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-03-28 good repetition 3', () => {
  const actual = nextReview('2026-03-28', 'good', 3);
  assert.equal(actual.date, '2026-04-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-03-28 good repetition 8', () => {
  const actual = nextReview('2026-03-28', 'good', 8);
  assert.equal(actual.date, '2026-09-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-03-28 easy repetition 0', () => {
  const actual = nextReview('2026-03-28', 'easy', 0);
  assert.equal(actual.date, '2026-04-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-03-28 easy repetition 1', () => {
  const actual = nextReview('2026-03-28', 'easy', 1);
  assert.equal(actual.date, '2026-04-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-03-28 easy repetition 3', () => {
  const actual = nextReview('2026-03-28', 'easy', 3);
  assert.equal(actual.date, '2026-05-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-03-28 easy repetition 8', () => {
  const actual = nextReview('2026-03-28', 'easy', 8);
  assert.equal(actual.date, '2026-09-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-04-01 again repetition 0', () => {
  const actual = nextReview('2026-04-01', 'again', 0);
  assert.equal(actual.date, '2026-04-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-01 again repetition 1', () => {
  const actual = nextReview('2026-04-01', 'again', 1);
  assert.equal(actual.date, '2026-04-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-01 again repetition 3', () => {
  const actual = nextReview('2026-04-01', 'again', 3);
  assert.equal(actual.date, '2026-04-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-01 again repetition 8', () => {
  const actual = nextReview('2026-04-01', 'again', 8);
  assert.equal(actual.date, '2026-04-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-01 hard repetition 0', () => {
  const actual = nextReview('2026-04-01', 'hard', 0);
  assert.equal(actual.date, '2026-04-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-04-01 hard repetition 1', () => {
  const actual = nextReview('2026-04-01', 'hard', 1);
  assert.equal(actual.date, '2026-04-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-04-01 hard repetition 3', () => {
  const actual = nextReview('2026-04-01', 'hard', 3);
  assert.equal(actual.date, '2026-04-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-04-01 hard repetition 8', () => {
  const actual = nextReview('2026-04-01', 'hard', 8);
  assert.equal(actual.date, '2026-09-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-04-01 good repetition 0', () => {
  const actual = nextReview('2026-04-01', 'good', 0);
  assert.equal(actual.date, '2026-04-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-04-01 good repetition 1', () => {
  const actual = nextReview('2026-04-01', 'good', 1);
  assert.equal(actual.date, '2026-04-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-04-01 good repetition 3', () => {
  const actual = nextReview('2026-04-01', 'good', 3);
  assert.equal(actual.date, '2026-05-03');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-04-01 good repetition 8', () => {
  const actual = nextReview('2026-04-01', 'good', 8);
  assert.equal(actual.date, '2026-09-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-04-01 easy repetition 0', () => {
  const actual = nextReview('2026-04-01', 'easy', 0);
  assert.equal(actual.date, '2026-04-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-04-01 easy repetition 1', () => {
  const actual = nextReview('2026-04-01', 'easy', 1);
  assert.equal(actual.date, '2026-04-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-04-01 easy repetition 3', () => {
  const actual = nextReview('2026-04-01', 'easy', 3);
  assert.equal(actual.date, '2026-05-27');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-04-01 easy repetition 8', () => {
  const actual = nextReview('2026-04-01', 'easy', 8);
  assert.equal(actual.date, '2026-09-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-04-15 again repetition 0', () => {
  const actual = nextReview('2026-04-15', 'again', 0);
  assert.equal(actual.date, '2026-04-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-15 again repetition 1', () => {
  const actual = nextReview('2026-04-15', 'again', 1);
  assert.equal(actual.date, '2026-04-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-15 again repetition 3', () => {
  const actual = nextReview('2026-04-15', 'again', 3);
  assert.equal(actual.date, '2026-04-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-15 again repetition 8', () => {
  const actual = nextReview('2026-04-15', 'again', 8);
  assert.equal(actual.date, '2026-04-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-15 hard repetition 0', () => {
  const actual = nextReview('2026-04-15', 'hard', 0);
  assert.equal(actual.date, '2026-04-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-04-15 hard repetition 1', () => {
  const actual = nextReview('2026-04-15', 'hard', 1);
  assert.equal(actual.date, '2026-04-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-04-15 hard repetition 3', () => {
  const actual = nextReview('2026-04-15', 'hard', 3);
  assert.equal(actual.date, '2026-05-01');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-04-15 hard repetition 8', () => {
  const actual = nextReview('2026-04-15', 'hard', 8);
  assert.equal(actual.date, '2026-10-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-04-15 good repetition 0', () => {
  const actual = nextReview('2026-04-15', 'good', 0);
  assert.equal(actual.date, '2026-04-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-04-15 good repetition 1', () => {
  const actual = nextReview('2026-04-15', 'good', 1);
  assert.equal(actual.date, '2026-04-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-04-15 good repetition 3', () => {
  const actual = nextReview('2026-04-15', 'good', 3);
  assert.equal(actual.date, '2026-05-17');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-04-15 good repetition 8', () => {
  const actual = nextReview('2026-04-15', 'good', 8);
  assert.equal(actual.date, '2026-10-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-04-15 easy repetition 0', () => {
  const actual = nextReview('2026-04-15', 'easy', 0);
  assert.equal(actual.date, '2026-04-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-04-15 easy repetition 1', () => {
  const actual = nextReview('2026-04-15', 'easy', 1);
  assert.equal(actual.date, '2026-04-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-04-15 easy repetition 3', () => {
  const actual = nextReview('2026-04-15', 'easy', 3);
  assert.equal(actual.date, '2026-06-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-04-15 easy repetition 8', () => {
  const actual = nextReview('2026-04-15', 'easy', 8);
  assert.equal(actual.date, '2026-10-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-04-28 again repetition 0', () => {
  const actual = nextReview('2026-04-28', 'again', 0);
  assert.equal(actual.date, '2026-04-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-28 again repetition 1', () => {
  const actual = nextReview('2026-04-28', 'again', 1);
  assert.equal(actual.date, '2026-04-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-28 again repetition 3', () => {
  const actual = nextReview('2026-04-28', 'again', 3);
  assert.equal(actual.date, '2026-04-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-28 again repetition 8', () => {
  const actual = nextReview('2026-04-28', 'again', 8);
  assert.equal(actual.date, '2026-04-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-04-28 hard repetition 0', () => {
  const actual = nextReview('2026-04-28', 'hard', 0);
  assert.equal(actual.date, '2026-04-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-04-28 hard repetition 1', () => {
  const actual = nextReview('2026-04-28', 'hard', 1);
  assert.equal(actual.date, '2026-05-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-04-28 hard repetition 3', () => {
  const actual = nextReview('2026-04-28', 'hard', 3);
  assert.equal(actual.date, '2026-05-14');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-04-28 hard repetition 8', () => {
  const actual = nextReview('2026-04-28', 'hard', 8);
  assert.equal(actual.date, '2026-10-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-04-28 good repetition 0', () => {
  const actual = nextReview('2026-04-28', 'good', 0);
  assert.equal(actual.date, '2026-05-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-04-28 good repetition 1', () => {
  const actual = nextReview('2026-04-28', 'good', 1);
  assert.equal(actual.date, '2026-05-06');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-04-28 good repetition 3', () => {
  const actual = nextReview('2026-04-28', 'good', 3);
  assert.equal(actual.date, '2026-05-30');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-04-28 good repetition 8', () => {
  const actual = nextReview('2026-04-28', 'good', 8);
  assert.equal(actual.date, '2026-10-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-04-28 easy repetition 0', () => {
  const actual = nextReview('2026-04-28', 'easy', 0);
  assert.equal(actual.date, '2026-05-05');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-04-28 easy repetition 1', () => {
  const actual = nextReview('2026-04-28', 'easy', 1);
  assert.equal(actual.date, '2026-05-12');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-04-28 easy repetition 3', () => {
  const actual = nextReview('2026-04-28', 'easy', 3);
  assert.equal(actual.date, '2026-06-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-04-28 easy repetition 8', () => {
  const actual = nextReview('2026-04-28', 'easy', 8);
  assert.equal(actual.date, '2026-10-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-05-01 again repetition 0', () => {
  const actual = nextReview('2026-05-01', 'again', 0);
  assert.equal(actual.date, '2026-05-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-01 again repetition 1', () => {
  const actual = nextReview('2026-05-01', 'again', 1);
  assert.equal(actual.date, '2026-05-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-01 again repetition 3', () => {
  const actual = nextReview('2026-05-01', 'again', 3);
  assert.equal(actual.date, '2026-05-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-01 again repetition 8', () => {
  const actual = nextReview('2026-05-01', 'again', 8);
  assert.equal(actual.date, '2026-05-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-01 hard repetition 0', () => {
  const actual = nextReview('2026-05-01', 'hard', 0);
  assert.equal(actual.date, '2026-05-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-05-01 hard repetition 1', () => {
  const actual = nextReview('2026-05-01', 'hard', 1);
  assert.equal(actual.date, '2026-05-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-05-01 hard repetition 3', () => {
  const actual = nextReview('2026-05-01', 'hard', 3);
  assert.equal(actual.date, '2026-05-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-05-01 hard repetition 8', () => {
  const actual = nextReview('2026-05-01', 'hard', 8);
  assert.equal(actual.date, '2026-10-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-05-01 good repetition 0', () => {
  const actual = nextReview('2026-05-01', 'good', 0);
  assert.equal(actual.date, '2026-05-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-05-01 good repetition 1', () => {
  const actual = nextReview('2026-05-01', 'good', 1);
  assert.equal(actual.date, '2026-05-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-05-01 good repetition 3', () => {
  const actual = nextReview('2026-05-01', 'good', 3);
  assert.equal(actual.date, '2026-06-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-05-01 good repetition 8', () => {
  const actual = nextReview('2026-05-01', 'good', 8);
  assert.equal(actual.date, '2026-10-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-05-01 easy repetition 0', () => {
  const actual = nextReview('2026-05-01', 'easy', 0);
  assert.equal(actual.date, '2026-05-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-05-01 easy repetition 1', () => {
  const actual = nextReview('2026-05-01', 'easy', 1);
  assert.equal(actual.date, '2026-05-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-05-01 easy repetition 3', () => {
  const actual = nextReview('2026-05-01', 'easy', 3);
  assert.equal(actual.date, '2026-06-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-05-01 easy repetition 8', () => {
  const actual = nextReview('2026-05-01', 'easy', 8);
  assert.equal(actual.date, '2026-10-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-05-15 again repetition 0', () => {
  const actual = nextReview('2026-05-15', 'again', 0);
  assert.equal(actual.date, '2026-05-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-15 again repetition 1', () => {
  const actual = nextReview('2026-05-15', 'again', 1);
  assert.equal(actual.date, '2026-05-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-15 again repetition 3', () => {
  const actual = nextReview('2026-05-15', 'again', 3);
  assert.equal(actual.date, '2026-05-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-15 again repetition 8', () => {
  const actual = nextReview('2026-05-15', 'again', 8);
  assert.equal(actual.date, '2026-05-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-15 hard repetition 0', () => {
  const actual = nextReview('2026-05-15', 'hard', 0);
  assert.equal(actual.date, '2026-05-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-05-15 hard repetition 1', () => {
  const actual = nextReview('2026-05-15', 'hard', 1);
  assert.equal(actual.date, '2026-05-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-05-15 hard repetition 3', () => {
  const actual = nextReview('2026-05-15', 'hard', 3);
  assert.equal(actual.date, '2026-05-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-05-15 hard repetition 8', () => {
  const actual = nextReview('2026-05-15', 'hard', 8);
  assert.equal(actual.date, '2026-11-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-05-15 good repetition 0', () => {
  const actual = nextReview('2026-05-15', 'good', 0);
  assert.equal(actual.date, '2026-05-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-05-15 good repetition 1', () => {
  const actual = nextReview('2026-05-15', 'good', 1);
  assert.equal(actual.date, '2026-05-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-05-15 good repetition 3', () => {
  const actual = nextReview('2026-05-15', 'good', 3);
  assert.equal(actual.date, '2026-06-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-05-15 good repetition 8', () => {
  const actual = nextReview('2026-05-15', 'good', 8);
  assert.equal(actual.date, '2026-11-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-05-15 easy repetition 0', () => {
  const actual = nextReview('2026-05-15', 'easy', 0);
  assert.equal(actual.date, '2026-05-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-05-15 easy repetition 1', () => {
  const actual = nextReview('2026-05-15', 'easy', 1);
  assert.equal(actual.date, '2026-05-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-05-15 easy repetition 3', () => {
  const actual = nextReview('2026-05-15', 'easy', 3);
  assert.equal(actual.date, '2026-07-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-05-15 easy repetition 8', () => {
  const actual = nextReview('2026-05-15', 'easy', 8);
  assert.equal(actual.date, '2026-11-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-05-28 again repetition 0', () => {
  const actual = nextReview('2026-05-28', 'again', 0);
  assert.equal(actual.date, '2026-05-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-28 again repetition 1', () => {
  const actual = nextReview('2026-05-28', 'again', 1);
  assert.equal(actual.date, '2026-05-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-28 again repetition 3', () => {
  const actual = nextReview('2026-05-28', 'again', 3);
  assert.equal(actual.date, '2026-05-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-28 again repetition 8', () => {
  const actual = nextReview('2026-05-28', 'again', 8);
  assert.equal(actual.date, '2026-05-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-05-28 hard repetition 0', () => {
  const actual = nextReview('2026-05-28', 'hard', 0);
  assert.equal(actual.date, '2026-05-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-05-28 hard repetition 1', () => {
  const actual = nextReview('2026-05-28', 'hard', 1);
  assert.equal(actual.date, '2026-06-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-05-28 hard repetition 3', () => {
  const actual = nextReview('2026-05-28', 'hard', 3);
  assert.equal(actual.date, '2026-06-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-05-28 hard repetition 8', () => {
  const actual = nextReview('2026-05-28', 'hard', 8);
  assert.equal(actual.date, '2026-11-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-05-28 good repetition 0', () => {
  const actual = nextReview('2026-05-28', 'good', 0);
  assert.equal(actual.date, '2026-06-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-05-28 good repetition 1', () => {
  const actual = nextReview('2026-05-28', 'good', 1);
  assert.equal(actual.date, '2026-06-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-05-28 good repetition 3', () => {
  const actual = nextReview('2026-05-28', 'good', 3);
  assert.equal(actual.date, '2026-06-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-05-28 good repetition 8', () => {
  const actual = nextReview('2026-05-28', 'good', 8);
  assert.equal(actual.date, '2026-11-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-05-28 easy repetition 0', () => {
  const actual = nextReview('2026-05-28', 'easy', 0);
  assert.equal(actual.date, '2026-06-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-05-28 easy repetition 1', () => {
  const actual = nextReview('2026-05-28', 'easy', 1);
  assert.equal(actual.date, '2026-06-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-05-28 easy repetition 3', () => {
  const actual = nextReview('2026-05-28', 'easy', 3);
  assert.equal(actual.date, '2026-07-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-05-28 easy repetition 8', () => {
  const actual = nextReview('2026-05-28', 'easy', 8);
  assert.equal(actual.date, '2026-11-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-06-01 again repetition 0', () => {
  const actual = nextReview('2026-06-01', 'again', 0);
  assert.equal(actual.date, '2026-06-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-01 again repetition 1', () => {
  const actual = nextReview('2026-06-01', 'again', 1);
  assert.equal(actual.date, '2026-06-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-01 again repetition 3', () => {
  const actual = nextReview('2026-06-01', 'again', 3);
  assert.equal(actual.date, '2026-06-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-01 again repetition 8', () => {
  const actual = nextReview('2026-06-01', 'again', 8);
  assert.equal(actual.date, '2026-06-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-01 hard repetition 0', () => {
  const actual = nextReview('2026-06-01', 'hard', 0);
  assert.equal(actual.date, '2026-06-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-06-01 hard repetition 1', () => {
  const actual = nextReview('2026-06-01', 'hard', 1);
  assert.equal(actual.date, '2026-06-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-06-01 hard repetition 3', () => {
  const actual = nextReview('2026-06-01', 'hard', 3);
  assert.equal(actual.date, '2026-06-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-06-01 hard repetition 8', () => {
  const actual = nextReview('2026-06-01', 'hard', 8);
  assert.equal(actual.date, '2026-11-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-06-01 good repetition 0', () => {
  const actual = nextReview('2026-06-01', 'good', 0);
  assert.equal(actual.date, '2026-06-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-06-01 good repetition 1', () => {
  const actual = nextReview('2026-06-01', 'good', 1);
  assert.equal(actual.date, '2026-06-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-06-01 good repetition 3', () => {
  const actual = nextReview('2026-06-01', 'good', 3);
  assert.equal(actual.date, '2026-07-03');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-06-01 good repetition 8', () => {
  const actual = nextReview('2026-06-01', 'good', 8);
  assert.equal(actual.date, '2026-11-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-06-01 easy repetition 0', () => {
  const actual = nextReview('2026-06-01', 'easy', 0);
  assert.equal(actual.date, '2026-06-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-06-01 easy repetition 1', () => {
  const actual = nextReview('2026-06-01', 'easy', 1);
  assert.equal(actual.date, '2026-06-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-06-01 easy repetition 3', () => {
  const actual = nextReview('2026-06-01', 'easy', 3);
  assert.equal(actual.date, '2026-07-27');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-06-01 easy repetition 8', () => {
  const actual = nextReview('2026-06-01', 'easy', 8);
  assert.equal(actual.date, '2026-11-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-06-15 again repetition 0', () => {
  const actual = nextReview('2026-06-15', 'again', 0);
  assert.equal(actual.date, '2026-06-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-15 again repetition 1', () => {
  const actual = nextReview('2026-06-15', 'again', 1);
  assert.equal(actual.date, '2026-06-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-15 again repetition 3', () => {
  const actual = nextReview('2026-06-15', 'again', 3);
  assert.equal(actual.date, '2026-06-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-15 again repetition 8', () => {
  const actual = nextReview('2026-06-15', 'again', 8);
  assert.equal(actual.date, '2026-06-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-15 hard repetition 0', () => {
  const actual = nextReview('2026-06-15', 'hard', 0);
  assert.equal(actual.date, '2026-06-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-06-15 hard repetition 1', () => {
  const actual = nextReview('2026-06-15', 'hard', 1);
  assert.equal(actual.date, '2026-06-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-06-15 hard repetition 3', () => {
  const actual = nextReview('2026-06-15', 'hard', 3);
  assert.equal(actual.date, '2026-07-01');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-06-15 hard repetition 8', () => {
  const actual = nextReview('2026-06-15', 'hard', 8);
  assert.equal(actual.date, '2026-12-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-06-15 good repetition 0', () => {
  const actual = nextReview('2026-06-15', 'good', 0);
  assert.equal(actual.date, '2026-06-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-06-15 good repetition 1', () => {
  const actual = nextReview('2026-06-15', 'good', 1);
  assert.equal(actual.date, '2026-06-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-06-15 good repetition 3', () => {
  const actual = nextReview('2026-06-15', 'good', 3);
  assert.equal(actual.date, '2026-07-17');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-06-15 good repetition 8', () => {
  const actual = nextReview('2026-06-15', 'good', 8);
  assert.equal(actual.date, '2026-12-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-06-15 easy repetition 0', () => {
  const actual = nextReview('2026-06-15', 'easy', 0);
  assert.equal(actual.date, '2026-06-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-06-15 easy repetition 1', () => {
  const actual = nextReview('2026-06-15', 'easy', 1);
  assert.equal(actual.date, '2026-06-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-06-15 easy repetition 3', () => {
  const actual = nextReview('2026-06-15', 'easy', 3);
  assert.equal(actual.date, '2026-08-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-06-15 easy repetition 8', () => {
  const actual = nextReview('2026-06-15', 'easy', 8);
  assert.equal(actual.date, '2026-12-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-06-28 again repetition 0', () => {
  const actual = nextReview('2026-06-28', 'again', 0);
  assert.equal(actual.date, '2026-06-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-28 again repetition 1', () => {
  const actual = nextReview('2026-06-28', 'again', 1);
  assert.equal(actual.date, '2026-06-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-28 again repetition 3', () => {
  const actual = nextReview('2026-06-28', 'again', 3);
  assert.equal(actual.date, '2026-06-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-28 again repetition 8', () => {
  const actual = nextReview('2026-06-28', 'again', 8);
  assert.equal(actual.date, '2026-06-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-06-28 hard repetition 0', () => {
  const actual = nextReview('2026-06-28', 'hard', 0);
  assert.equal(actual.date, '2026-06-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-06-28 hard repetition 1', () => {
  const actual = nextReview('2026-06-28', 'hard', 1);
  assert.equal(actual.date, '2026-07-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-06-28 hard repetition 3', () => {
  const actual = nextReview('2026-06-28', 'hard', 3);
  assert.equal(actual.date, '2026-07-14');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-06-28 hard repetition 8', () => {
  const actual = nextReview('2026-06-28', 'hard', 8);
  assert.equal(actual.date, '2026-12-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-06-28 good repetition 0', () => {
  const actual = nextReview('2026-06-28', 'good', 0);
  assert.equal(actual.date, '2026-07-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-06-28 good repetition 1', () => {
  const actual = nextReview('2026-06-28', 'good', 1);
  assert.equal(actual.date, '2026-07-06');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-06-28 good repetition 3', () => {
  const actual = nextReview('2026-06-28', 'good', 3);
  assert.equal(actual.date, '2026-07-30');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-06-28 good repetition 8', () => {
  const actual = nextReview('2026-06-28', 'good', 8);
  assert.equal(actual.date, '2026-12-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-06-28 easy repetition 0', () => {
  const actual = nextReview('2026-06-28', 'easy', 0);
  assert.equal(actual.date, '2026-07-05');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-06-28 easy repetition 1', () => {
  const actual = nextReview('2026-06-28', 'easy', 1);
  assert.equal(actual.date, '2026-07-12');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-06-28 easy repetition 3', () => {
  const actual = nextReview('2026-06-28', 'easy', 3);
  assert.equal(actual.date, '2026-08-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-06-28 easy repetition 8', () => {
  const actual = nextReview('2026-06-28', 'easy', 8);
  assert.equal(actual.date, '2026-12-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-07-01 again repetition 0', () => {
  const actual = nextReview('2026-07-01', 'again', 0);
  assert.equal(actual.date, '2026-07-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-01 again repetition 1', () => {
  const actual = nextReview('2026-07-01', 'again', 1);
  assert.equal(actual.date, '2026-07-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-01 again repetition 3', () => {
  const actual = nextReview('2026-07-01', 'again', 3);
  assert.equal(actual.date, '2026-07-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-01 again repetition 8', () => {
  const actual = nextReview('2026-07-01', 'again', 8);
  assert.equal(actual.date, '2026-07-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-01 hard repetition 0', () => {
  const actual = nextReview('2026-07-01', 'hard', 0);
  assert.equal(actual.date, '2026-07-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-07-01 hard repetition 1', () => {
  const actual = nextReview('2026-07-01', 'hard', 1);
  assert.equal(actual.date, '2026-07-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-07-01 hard repetition 3', () => {
  const actual = nextReview('2026-07-01', 'hard', 3);
  assert.equal(actual.date, '2026-07-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-07-01 hard repetition 8', () => {
  const actual = nextReview('2026-07-01', 'hard', 8);
  assert.equal(actual.date, '2026-12-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-07-01 good repetition 0', () => {
  const actual = nextReview('2026-07-01', 'good', 0);
  assert.equal(actual.date, '2026-07-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-07-01 good repetition 1', () => {
  const actual = nextReview('2026-07-01', 'good', 1);
  assert.equal(actual.date, '2026-07-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-07-01 good repetition 3', () => {
  const actual = nextReview('2026-07-01', 'good', 3);
  assert.equal(actual.date, '2026-08-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-07-01 good repetition 8', () => {
  const actual = nextReview('2026-07-01', 'good', 8);
  assert.equal(actual.date, '2026-12-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-07-01 easy repetition 0', () => {
  const actual = nextReview('2026-07-01', 'easy', 0);
  assert.equal(actual.date, '2026-07-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-07-01 easy repetition 1', () => {
  const actual = nextReview('2026-07-01', 'easy', 1);
  assert.equal(actual.date, '2026-07-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-07-01 easy repetition 3', () => {
  const actual = nextReview('2026-07-01', 'easy', 3);
  assert.equal(actual.date, '2026-08-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-07-01 easy repetition 8', () => {
  const actual = nextReview('2026-07-01', 'easy', 8);
  assert.equal(actual.date, '2026-12-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-07-15 again repetition 0', () => {
  const actual = nextReview('2026-07-15', 'again', 0);
  assert.equal(actual.date, '2026-07-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-15 again repetition 1', () => {
  const actual = nextReview('2026-07-15', 'again', 1);
  assert.equal(actual.date, '2026-07-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-15 again repetition 3', () => {
  const actual = nextReview('2026-07-15', 'again', 3);
  assert.equal(actual.date, '2026-07-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-15 again repetition 8', () => {
  const actual = nextReview('2026-07-15', 'again', 8);
  assert.equal(actual.date, '2026-07-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-15 hard repetition 0', () => {
  const actual = nextReview('2026-07-15', 'hard', 0);
  assert.equal(actual.date, '2026-07-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-07-15 hard repetition 1', () => {
  const actual = nextReview('2026-07-15', 'hard', 1);
  assert.equal(actual.date, '2026-07-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-07-15 hard repetition 3', () => {
  const actual = nextReview('2026-07-15', 'hard', 3);
  assert.equal(actual.date, '2026-07-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-07-15 hard repetition 8', () => {
  const actual = nextReview('2026-07-15', 'hard', 8);
  assert.equal(actual.date, '2027-01-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-07-15 good repetition 0', () => {
  const actual = nextReview('2026-07-15', 'good', 0);
  assert.equal(actual.date, '2026-07-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-07-15 good repetition 1', () => {
  const actual = nextReview('2026-07-15', 'good', 1);
  assert.equal(actual.date, '2026-07-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-07-15 good repetition 3', () => {
  const actual = nextReview('2026-07-15', 'good', 3);
  assert.equal(actual.date, '2026-08-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-07-15 good repetition 8', () => {
  const actual = nextReview('2026-07-15', 'good', 8);
  assert.equal(actual.date, '2027-01-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-07-15 easy repetition 0', () => {
  const actual = nextReview('2026-07-15', 'easy', 0);
  assert.equal(actual.date, '2026-07-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-07-15 easy repetition 1', () => {
  const actual = nextReview('2026-07-15', 'easy', 1);
  assert.equal(actual.date, '2026-07-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-07-15 easy repetition 3', () => {
  const actual = nextReview('2026-07-15', 'easy', 3);
  assert.equal(actual.date, '2026-09-09');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-07-15 easy repetition 8', () => {
  const actual = nextReview('2026-07-15', 'easy', 8);
  assert.equal(actual.date, '2027-01-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-07-28 again repetition 0', () => {
  const actual = nextReview('2026-07-28', 'again', 0);
  assert.equal(actual.date, '2026-07-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-28 again repetition 1', () => {
  const actual = nextReview('2026-07-28', 'again', 1);
  assert.equal(actual.date, '2026-07-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-28 again repetition 3', () => {
  const actual = nextReview('2026-07-28', 'again', 3);
  assert.equal(actual.date, '2026-07-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-28 again repetition 8', () => {
  const actual = nextReview('2026-07-28', 'again', 8);
  assert.equal(actual.date, '2026-07-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-07-28 hard repetition 0', () => {
  const actual = nextReview('2026-07-28', 'hard', 0);
  assert.equal(actual.date, '2026-07-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-07-28 hard repetition 1', () => {
  const actual = nextReview('2026-07-28', 'hard', 1);
  assert.equal(actual.date, '2026-08-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-07-28 hard repetition 3', () => {
  const actual = nextReview('2026-07-28', 'hard', 3);
  assert.equal(actual.date, '2026-08-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-07-28 hard repetition 8', () => {
  const actual = nextReview('2026-07-28', 'hard', 8);
  assert.equal(actual.date, '2027-01-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-07-28 good repetition 0', () => {
  const actual = nextReview('2026-07-28', 'good', 0);
  assert.equal(actual.date, '2026-08-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-07-28 good repetition 1', () => {
  const actual = nextReview('2026-07-28', 'good', 1);
  assert.equal(actual.date, '2026-08-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-07-28 good repetition 3', () => {
  const actual = nextReview('2026-07-28', 'good', 3);
  assert.equal(actual.date, '2026-08-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-07-28 good repetition 8', () => {
  const actual = nextReview('2026-07-28', 'good', 8);
  assert.equal(actual.date, '2027-01-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-07-28 easy repetition 0', () => {
  const actual = nextReview('2026-07-28', 'easy', 0);
  assert.equal(actual.date, '2026-08-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-07-28 easy repetition 1', () => {
  const actual = nextReview('2026-07-28', 'easy', 1);
  assert.equal(actual.date, '2026-08-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-07-28 easy repetition 3', () => {
  const actual = nextReview('2026-07-28', 'easy', 3);
  assert.equal(actual.date, '2026-09-22');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-07-28 easy repetition 8', () => {
  const actual = nextReview('2026-07-28', 'easy', 8);
  assert.equal(actual.date, '2027-01-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-08-01 again repetition 0', () => {
  const actual = nextReview('2026-08-01', 'again', 0);
  assert.equal(actual.date, '2026-08-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-01 again repetition 1', () => {
  const actual = nextReview('2026-08-01', 'again', 1);
  assert.equal(actual.date, '2026-08-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-01 again repetition 3', () => {
  const actual = nextReview('2026-08-01', 'again', 3);
  assert.equal(actual.date, '2026-08-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-01 again repetition 8', () => {
  const actual = nextReview('2026-08-01', 'again', 8);
  assert.equal(actual.date, '2026-08-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-01 hard repetition 0', () => {
  const actual = nextReview('2026-08-01', 'hard', 0);
  assert.equal(actual.date, '2026-08-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-08-01 hard repetition 1', () => {
  const actual = nextReview('2026-08-01', 'hard', 1);
  assert.equal(actual.date, '2026-08-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-08-01 hard repetition 3', () => {
  const actual = nextReview('2026-08-01', 'hard', 3);
  assert.equal(actual.date, '2026-08-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-08-01 hard repetition 8', () => {
  const actual = nextReview('2026-08-01', 'hard', 8);
  assert.equal(actual.date, '2027-01-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-08-01 good repetition 0', () => {
  const actual = nextReview('2026-08-01', 'good', 0);
  assert.equal(actual.date, '2026-08-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-08-01 good repetition 1', () => {
  const actual = nextReview('2026-08-01', 'good', 1);
  assert.equal(actual.date, '2026-08-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-08-01 good repetition 3', () => {
  const actual = nextReview('2026-08-01', 'good', 3);
  assert.equal(actual.date, '2026-09-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-08-01 good repetition 8', () => {
  const actual = nextReview('2026-08-01', 'good', 8);
  assert.equal(actual.date, '2027-01-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-08-01 easy repetition 0', () => {
  const actual = nextReview('2026-08-01', 'easy', 0);
  assert.equal(actual.date, '2026-08-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-08-01 easy repetition 1', () => {
  const actual = nextReview('2026-08-01', 'easy', 1);
  assert.equal(actual.date, '2026-08-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-08-01 easy repetition 3', () => {
  const actual = nextReview('2026-08-01', 'easy', 3);
  assert.equal(actual.date, '2026-09-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-08-01 easy repetition 8', () => {
  const actual = nextReview('2026-08-01', 'easy', 8);
  assert.equal(actual.date, '2027-01-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-08-15 again repetition 0', () => {
  const actual = nextReview('2026-08-15', 'again', 0);
  assert.equal(actual.date, '2026-08-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-15 again repetition 1', () => {
  const actual = nextReview('2026-08-15', 'again', 1);
  assert.equal(actual.date, '2026-08-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-15 again repetition 3', () => {
  const actual = nextReview('2026-08-15', 'again', 3);
  assert.equal(actual.date, '2026-08-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-15 again repetition 8', () => {
  const actual = nextReview('2026-08-15', 'again', 8);
  assert.equal(actual.date, '2026-08-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-15 hard repetition 0', () => {
  const actual = nextReview('2026-08-15', 'hard', 0);
  assert.equal(actual.date, '2026-08-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-08-15 hard repetition 1', () => {
  const actual = nextReview('2026-08-15', 'hard', 1);
  assert.equal(actual.date, '2026-08-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-08-15 hard repetition 3', () => {
  const actual = nextReview('2026-08-15', 'hard', 3);
  assert.equal(actual.date, '2026-08-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-08-15 hard repetition 8', () => {
  const actual = nextReview('2026-08-15', 'hard', 8);
  assert.equal(actual.date, '2027-02-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-08-15 good repetition 0', () => {
  const actual = nextReview('2026-08-15', 'good', 0);
  assert.equal(actual.date, '2026-08-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-08-15 good repetition 1', () => {
  const actual = nextReview('2026-08-15', 'good', 1);
  assert.equal(actual.date, '2026-08-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-08-15 good repetition 3', () => {
  const actual = nextReview('2026-08-15', 'good', 3);
  assert.equal(actual.date, '2026-09-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-08-15 good repetition 8', () => {
  const actual = nextReview('2026-08-15', 'good', 8);
  assert.equal(actual.date, '2027-02-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-08-15 easy repetition 0', () => {
  const actual = nextReview('2026-08-15', 'easy', 0);
  assert.equal(actual.date, '2026-08-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-08-15 easy repetition 1', () => {
  const actual = nextReview('2026-08-15', 'easy', 1);
  assert.equal(actual.date, '2026-08-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-08-15 easy repetition 3', () => {
  const actual = nextReview('2026-08-15', 'easy', 3);
  assert.equal(actual.date, '2026-10-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-08-15 easy repetition 8', () => {
  const actual = nextReview('2026-08-15', 'easy', 8);
  assert.equal(actual.date, '2027-02-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-08-28 again repetition 0', () => {
  const actual = nextReview('2026-08-28', 'again', 0);
  assert.equal(actual.date, '2026-08-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-28 again repetition 1', () => {
  const actual = nextReview('2026-08-28', 'again', 1);
  assert.equal(actual.date, '2026-08-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-28 again repetition 3', () => {
  const actual = nextReview('2026-08-28', 'again', 3);
  assert.equal(actual.date, '2026-08-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-28 again repetition 8', () => {
  const actual = nextReview('2026-08-28', 'again', 8);
  assert.equal(actual.date, '2026-08-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-08-28 hard repetition 0', () => {
  const actual = nextReview('2026-08-28', 'hard', 0);
  assert.equal(actual.date, '2026-08-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-08-28 hard repetition 1', () => {
  const actual = nextReview('2026-08-28', 'hard', 1);
  assert.equal(actual.date, '2026-09-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-08-28 hard repetition 3', () => {
  const actual = nextReview('2026-08-28', 'hard', 3);
  assert.equal(actual.date, '2026-09-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-08-28 hard repetition 8', () => {
  const actual = nextReview('2026-08-28', 'hard', 8);
  assert.equal(actual.date, '2027-02-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-08-28 good repetition 0', () => {
  const actual = nextReview('2026-08-28', 'good', 0);
  assert.equal(actual.date, '2026-09-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-08-28 good repetition 1', () => {
  const actual = nextReview('2026-08-28', 'good', 1);
  assert.equal(actual.date, '2026-09-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-08-28 good repetition 3', () => {
  const actual = nextReview('2026-08-28', 'good', 3);
  assert.equal(actual.date, '2026-09-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-08-28 good repetition 8', () => {
  const actual = nextReview('2026-08-28', 'good', 8);
  assert.equal(actual.date, '2027-02-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-08-28 easy repetition 0', () => {
  const actual = nextReview('2026-08-28', 'easy', 0);
  assert.equal(actual.date, '2026-09-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-08-28 easy repetition 1', () => {
  const actual = nextReview('2026-08-28', 'easy', 1);
  assert.equal(actual.date, '2026-09-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-08-28 easy repetition 3', () => {
  const actual = nextReview('2026-08-28', 'easy', 3);
  assert.equal(actual.date, '2026-10-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-08-28 easy repetition 8', () => {
  const actual = nextReview('2026-08-28', 'easy', 8);
  assert.equal(actual.date, '2027-02-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-09-01 again repetition 0', () => {
  const actual = nextReview('2026-09-01', 'again', 0);
  assert.equal(actual.date, '2026-09-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-01 again repetition 1', () => {
  const actual = nextReview('2026-09-01', 'again', 1);
  assert.equal(actual.date, '2026-09-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-01 again repetition 3', () => {
  const actual = nextReview('2026-09-01', 'again', 3);
  assert.equal(actual.date, '2026-09-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-01 again repetition 8', () => {
  const actual = nextReview('2026-09-01', 'again', 8);
  assert.equal(actual.date, '2026-09-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-01 hard repetition 0', () => {
  const actual = nextReview('2026-09-01', 'hard', 0);
  assert.equal(actual.date, '2026-09-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-09-01 hard repetition 1', () => {
  const actual = nextReview('2026-09-01', 'hard', 1);
  assert.equal(actual.date, '2026-09-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-09-01 hard repetition 3', () => {
  const actual = nextReview('2026-09-01', 'hard', 3);
  assert.equal(actual.date, '2026-09-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-09-01 hard repetition 8', () => {
  const actual = nextReview('2026-09-01', 'hard', 8);
  assert.equal(actual.date, '2027-02-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-09-01 good repetition 0', () => {
  const actual = nextReview('2026-09-01', 'good', 0);
  assert.equal(actual.date, '2026-09-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-09-01 good repetition 1', () => {
  const actual = nextReview('2026-09-01', 'good', 1);
  assert.equal(actual.date, '2026-09-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-09-01 good repetition 3', () => {
  const actual = nextReview('2026-09-01', 'good', 3);
  assert.equal(actual.date, '2026-10-03');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-09-01 good repetition 8', () => {
  const actual = nextReview('2026-09-01', 'good', 8);
  assert.equal(actual.date, '2027-02-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-09-01 easy repetition 0', () => {
  const actual = nextReview('2026-09-01', 'easy', 0);
  assert.equal(actual.date, '2026-09-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-09-01 easy repetition 1', () => {
  const actual = nextReview('2026-09-01', 'easy', 1);
  assert.equal(actual.date, '2026-09-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-09-01 easy repetition 3', () => {
  const actual = nextReview('2026-09-01', 'easy', 3);
  assert.equal(actual.date, '2026-10-27');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-09-01 easy repetition 8', () => {
  const actual = nextReview('2026-09-01', 'easy', 8);
  assert.equal(actual.date, '2027-02-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-09-15 again repetition 0', () => {
  const actual = nextReview('2026-09-15', 'again', 0);
  assert.equal(actual.date, '2026-09-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-15 again repetition 1', () => {
  const actual = nextReview('2026-09-15', 'again', 1);
  assert.equal(actual.date, '2026-09-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-15 again repetition 3', () => {
  const actual = nextReview('2026-09-15', 'again', 3);
  assert.equal(actual.date, '2026-09-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-15 again repetition 8', () => {
  const actual = nextReview('2026-09-15', 'again', 8);
  assert.equal(actual.date, '2026-09-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-15 hard repetition 0', () => {
  const actual = nextReview('2026-09-15', 'hard', 0);
  assert.equal(actual.date, '2026-09-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-09-15 hard repetition 1', () => {
  const actual = nextReview('2026-09-15', 'hard', 1);
  assert.equal(actual.date, '2026-09-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-09-15 hard repetition 3', () => {
  const actual = nextReview('2026-09-15', 'hard', 3);
  assert.equal(actual.date, '2026-10-01');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-09-15 hard repetition 8', () => {
  const actual = nextReview('2026-09-15', 'hard', 8);
  assert.equal(actual.date, '2027-03-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-09-15 good repetition 0', () => {
  const actual = nextReview('2026-09-15', 'good', 0);
  assert.equal(actual.date, '2026-09-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-09-15 good repetition 1', () => {
  const actual = nextReview('2026-09-15', 'good', 1);
  assert.equal(actual.date, '2026-09-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-09-15 good repetition 3', () => {
  const actual = nextReview('2026-09-15', 'good', 3);
  assert.equal(actual.date, '2026-10-17');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-09-15 good repetition 8', () => {
  const actual = nextReview('2026-09-15', 'good', 8);
  assert.equal(actual.date, '2027-03-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-09-15 easy repetition 0', () => {
  const actual = nextReview('2026-09-15', 'easy', 0);
  assert.equal(actual.date, '2026-09-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-09-15 easy repetition 1', () => {
  const actual = nextReview('2026-09-15', 'easy', 1);
  assert.equal(actual.date, '2026-09-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-09-15 easy repetition 3', () => {
  const actual = nextReview('2026-09-15', 'easy', 3);
  assert.equal(actual.date, '2026-11-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-09-15 easy repetition 8', () => {
  const actual = nextReview('2026-09-15', 'easy', 8);
  assert.equal(actual.date, '2027-03-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-09-28 again repetition 0', () => {
  const actual = nextReview('2026-09-28', 'again', 0);
  assert.equal(actual.date, '2026-09-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-28 again repetition 1', () => {
  const actual = nextReview('2026-09-28', 'again', 1);
  assert.equal(actual.date, '2026-09-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-28 again repetition 3', () => {
  const actual = nextReview('2026-09-28', 'again', 3);
  assert.equal(actual.date, '2026-09-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-28 again repetition 8', () => {
  const actual = nextReview('2026-09-28', 'again', 8);
  assert.equal(actual.date, '2026-09-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-09-28 hard repetition 0', () => {
  const actual = nextReview('2026-09-28', 'hard', 0);
  assert.equal(actual.date, '2026-09-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-09-28 hard repetition 1', () => {
  const actual = nextReview('2026-09-28', 'hard', 1);
  assert.equal(actual.date, '2026-10-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-09-28 hard repetition 3', () => {
  const actual = nextReview('2026-09-28', 'hard', 3);
  assert.equal(actual.date, '2026-10-14');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-09-28 hard repetition 8', () => {
  const actual = nextReview('2026-09-28', 'hard', 8);
  assert.equal(actual.date, '2027-03-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-09-28 good repetition 0', () => {
  const actual = nextReview('2026-09-28', 'good', 0);
  assert.equal(actual.date, '2026-10-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-09-28 good repetition 1', () => {
  const actual = nextReview('2026-09-28', 'good', 1);
  assert.equal(actual.date, '2026-10-06');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-09-28 good repetition 3', () => {
  const actual = nextReview('2026-09-28', 'good', 3);
  assert.equal(actual.date, '2026-10-30');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-09-28 good repetition 8', () => {
  const actual = nextReview('2026-09-28', 'good', 8);
  assert.equal(actual.date, '2027-03-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-09-28 easy repetition 0', () => {
  const actual = nextReview('2026-09-28', 'easy', 0);
  assert.equal(actual.date, '2026-10-05');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-09-28 easy repetition 1', () => {
  const actual = nextReview('2026-09-28', 'easy', 1);
  assert.equal(actual.date, '2026-10-12');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-09-28 easy repetition 3', () => {
  const actual = nextReview('2026-09-28', 'easy', 3);
  assert.equal(actual.date, '2026-11-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-09-28 easy repetition 8', () => {
  const actual = nextReview('2026-09-28', 'easy', 8);
  assert.equal(actual.date, '2027-03-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-10-01 again repetition 0', () => {
  const actual = nextReview('2026-10-01', 'again', 0);
  assert.equal(actual.date, '2026-10-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-01 again repetition 1', () => {
  const actual = nextReview('2026-10-01', 'again', 1);
  assert.equal(actual.date, '2026-10-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-01 again repetition 3', () => {
  const actual = nextReview('2026-10-01', 'again', 3);
  assert.equal(actual.date, '2026-10-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-01 again repetition 8', () => {
  const actual = nextReview('2026-10-01', 'again', 8);
  assert.equal(actual.date, '2026-10-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-01 hard repetition 0', () => {
  const actual = nextReview('2026-10-01', 'hard', 0);
  assert.equal(actual.date, '2026-10-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-10-01 hard repetition 1', () => {
  const actual = nextReview('2026-10-01', 'hard', 1);
  assert.equal(actual.date, '2026-10-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-10-01 hard repetition 3', () => {
  const actual = nextReview('2026-10-01', 'hard', 3);
  assert.equal(actual.date, '2026-10-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-10-01 hard repetition 8', () => {
  const actual = nextReview('2026-10-01', 'hard', 8);
  assert.equal(actual.date, '2027-03-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-10-01 good repetition 0', () => {
  const actual = nextReview('2026-10-01', 'good', 0);
  assert.equal(actual.date, '2026-10-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-10-01 good repetition 1', () => {
  const actual = nextReview('2026-10-01', 'good', 1);
  assert.equal(actual.date, '2026-10-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-10-01 good repetition 3', () => {
  const actual = nextReview('2026-10-01', 'good', 3);
  assert.equal(actual.date, '2026-11-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-10-01 good repetition 8', () => {
  const actual = nextReview('2026-10-01', 'good', 8);
  assert.equal(actual.date, '2027-03-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-10-01 easy repetition 0', () => {
  const actual = nextReview('2026-10-01', 'easy', 0);
  assert.equal(actual.date, '2026-10-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-10-01 easy repetition 1', () => {
  const actual = nextReview('2026-10-01', 'easy', 1);
  assert.equal(actual.date, '2026-10-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-10-01 easy repetition 3', () => {
  const actual = nextReview('2026-10-01', 'easy', 3);
  assert.equal(actual.date, '2026-11-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-10-01 easy repetition 8', () => {
  const actual = nextReview('2026-10-01', 'easy', 8);
  assert.equal(actual.date, '2027-03-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-10-15 again repetition 0', () => {
  const actual = nextReview('2026-10-15', 'again', 0);
  assert.equal(actual.date, '2026-10-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-15 again repetition 1', () => {
  const actual = nextReview('2026-10-15', 'again', 1);
  assert.equal(actual.date, '2026-10-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-15 again repetition 3', () => {
  const actual = nextReview('2026-10-15', 'again', 3);
  assert.equal(actual.date, '2026-10-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-15 again repetition 8', () => {
  const actual = nextReview('2026-10-15', 'again', 8);
  assert.equal(actual.date, '2026-10-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-15 hard repetition 0', () => {
  const actual = nextReview('2026-10-15', 'hard', 0);
  assert.equal(actual.date, '2026-10-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-10-15 hard repetition 1', () => {
  const actual = nextReview('2026-10-15', 'hard', 1);
  assert.equal(actual.date, '2026-10-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-10-15 hard repetition 3', () => {
  const actual = nextReview('2026-10-15', 'hard', 3);
  assert.equal(actual.date, '2026-10-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-10-15 hard repetition 8', () => {
  const actual = nextReview('2026-10-15', 'hard', 8);
  assert.equal(actual.date, '2027-04-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-10-15 good repetition 0', () => {
  const actual = nextReview('2026-10-15', 'good', 0);
  assert.equal(actual.date, '2026-10-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-10-15 good repetition 1', () => {
  const actual = nextReview('2026-10-15', 'good', 1);
  assert.equal(actual.date, '2026-10-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-10-15 good repetition 3', () => {
  const actual = nextReview('2026-10-15', 'good', 3);
  assert.equal(actual.date, '2026-11-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-10-15 good repetition 8', () => {
  const actual = nextReview('2026-10-15', 'good', 8);
  assert.equal(actual.date, '2027-04-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-10-15 easy repetition 0', () => {
  const actual = nextReview('2026-10-15', 'easy', 0);
  assert.equal(actual.date, '2026-10-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-10-15 easy repetition 1', () => {
  const actual = nextReview('2026-10-15', 'easy', 1);
  assert.equal(actual.date, '2026-10-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-10-15 easy repetition 3', () => {
  const actual = nextReview('2026-10-15', 'easy', 3);
  assert.equal(actual.date, '2026-12-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-10-15 easy repetition 8', () => {
  const actual = nextReview('2026-10-15', 'easy', 8);
  assert.equal(actual.date, '2027-04-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-10-28 again repetition 0', () => {
  const actual = nextReview('2026-10-28', 'again', 0);
  assert.equal(actual.date, '2026-10-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-28 again repetition 1', () => {
  const actual = nextReview('2026-10-28', 'again', 1);
  assert.equal(actual.date, '2026-10-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-28 again repetition 3', () => {
  const actual = nextReview('2026-10-28', 'again', 3);
  assert.equal(actual.date, '2026-10-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-28 again repetition 8', () => {
  const actual = nextReview('2026-10-28', 'again', 8);
  assert.equal(actual.date, '2026-10-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-10-28 hard repetition 0', () => {
  const actual = nextReview('2026-10-28', 'hard', 0);
  assert.equal(actual.date, '2026-10-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-10-28 hard repetition 1', () => {
  const actual = nextReview('2026-10-28', 'hard', 1);
  assert.equal(actual.date, '2026-11-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-10-28 hard repetition 3', () => {
  const actual = nextReview('2026-10-28', 'hard', 3);
  assert.equal(actual.date, '2026-11-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-10-28 hard repetition 8', () => {
  const actual = nextReview('2026-10-28', 'hard', 8);
  assert.equal(actual.date, '2027-04-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-10-28 good repetition 0', () => {
  const actual = nextReview('2026-10-28', 'good', 0);
  assert.equal(actual.date, '2026-11-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-10-28 good repetition 1', () => {
  const actual = nextReview('2026-10-28', 'good', 1);
  assert.equal(actual.date, '2026-11-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-10-28 good repetition 3', () => {
  const actual = nextReview('2026-10-28', 'good', 3);
  assert.equal(actual.date, '2026-11-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-10-28 good repetition 8', () => {
  const actual = nextReview('2026-10-28', 'good', 8);
  assert.equal(actual.date, '2027-04-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-10-28 easy repetition 0', () => {
  const actual = nextReview('2026-10-28', 'easy', 0);
  assert.equal(actual.date, '2026-11-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-10-28 easy repetition 1', () => {
  const actual = nextReview('2026-10-28', 'easy', 1);
  assert.equal(actual.date, '2026-11-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-10-28 easy repetition 3', () => {
  const actual = nextReview('2026-10-28', 'easy', 3);
  assert.equal(actual.date, '2026-12-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-10-28 easy repetition 8', () => {
  const actual = nextReview('2026-10-28', 'easy', 8);
  assert.equal(actual.date, '2027-04-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-11-01 again repetition 0', () => {
  const actual = nextReview('2026-11-01', 'again', 0);
  assert.equal(actual.date, '2026-11-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-01 again repetition 1', () => {
  const actual = nextReview('2026-11-01', 'again', 1);
  assert.equal(actual.date, '2026-11-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-01 again repetition 3', () => {
  const actual = nextReview('2026-11-01', 'again', 3);
  assert.equal(actual.date, '2026-11-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-01 again repetition 8', () => {
  const actual = nextReview('2026-11-01', 'again', 8);
  assert.equal(actual.date, '2026-11-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-01 hard repetition 0', () => {
  const actual = nextReview('2026-11-01', 'hard', 0);
  assert.equal(actual.date, '2026-11-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-11-01 hard repetition 1', () => {
  const actual = nextReview('2026-11-01', 'hard', 1);
  assert.equal(actual.date, '2026-11-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-11-01 hard repetition 3', () => {
  const actual = nextReview('2026-11-01', 'hard', 3);
  assert.equal(actual.date, '2026-11-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-11-01 hard repetition 8', () => {
  const actual = nextReview('2026-11-01', 'hard', 8);
  assert.equal(actual.date, '2027-04-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-11-01 good repetition 0', () => {
  const actual = nextReview('2026-11-01', 'good', 0);
  assert.equal(actual.date, '2026-11-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-11-01 good repetition 1', () => {
  const actual = nextReview('2026-11-01', 'good', 1);
  assert.equal(actual.date, '2026-11-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-11-01 good repetition 3', () => {
  const actual = nextReview('2026-11-01', 'good', 3);
  assert.equal(actual.date, '2026-12-03');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-11-01 good repetition 8', () => {
  const actual = nextReview('2026-11-01', 'good', 8);
  assert.equal(actual.date, '2027-04-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-11-01 easy repetition 0', () => {
  const actual = nextReview('2026-11-01', 'easy', 0);
  assert.equal(actual.date, '2026-11-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-11-01 easy repetition 1', () => {
  const actual = nextReview('2026-11-01', 'easy', 1);
  assert.equal(actual.date, '2026-11-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-11-01 easy repetition 3', () => {
  const actual = nextReview('2026-11-01', 'easy', 3);
  assert.equal(actual.date, '2026-12-27');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-11-01 easy repetition 8', () => {
  const actual = nextReview('2026-11-01', 'easy', 8);
  assert.equal(actual.date, '2027-04-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-11-15 again repetition 0', () => {
  const actual = nextReview('2026-11-15', 'again', 0);
  assert.equal(actual.date, '2026-11-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-15 again repetition 1', () => {
  const actual = nextReview('2026-11-15', 'again', 1);
  assert.equal(actual.date, '2026-11-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-15 again repetition 3', () => {
  const actual = nextReview('2026-11-15', 'again', 3);
  assert.equal(actual.date, '2026-11-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-15 again repetition 8', () => {
  const actual = nextReview('2026-11-15', 'again', 8);
  assert.equal(actual.date, '2026-11-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-15 hard repetition 0', () => {
  const actual = nextReview('2026-11-15', 'hard', 0);
  assert.equal(actual.date, '2026-11-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-11-15 hard repetition 1', () => {
  const actual = nextReview('2026-11-15', 'hard', 1);
  assert.equal(actual.date, '2026-11-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-11-15 hard repetition 3', () => {
  const actual = nextReview('2026-11-15', 'hard', 3);
  assert.equal(actual.date, '2026-12-01');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-11-15 hard repetition 8', () => {
  const actual = nextReview('2026-11-15', 'hard', 8);
  assert.equal(actual.date, '2027-05-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-11-15 good repetition 0', () => {
  const actual = nextReview('2026-11-15', 'good', 0);
  assert.equal(actual.date, '2026-11-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-11-15 good repetition 1', () => {
  const actual = nextReview('2026-11-15', 'good', 1);
  assert.equal(actual.date, '2026-11-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-11-15 good repetition 3', () => {
  const actual = nextReview('2026-11-15', 'good', 3);
  assert.equal(actual.date, '2026-12-17');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-11-15 good repetition 8', () => {
  const actual = nextReview('2026-11-15', 'good', 8);
  assert.equal(actual.date, '2027-05-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-11-15 easy repetition 0', () => {
  const actual = nextReview('2026-11-15', 'easy', 0);
  assert.equal(actual.date, '2026-11-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-11-15 easy repetition 1', () => {
  const actual = nextReview('2026-11-15', 'easy', 1);
  assert.equal(actual.date, '2026-11-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-11-15 easy repetition 3', () => {
  const actual = nextReview('2026-11-15', 'easy', 3);
  assert.equal(actual.date, '2027-01-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-11-15 easy repetition 8', () => {
  const actual = nextReview('2026-11-15', 'easy', 8);
  assert.equal(actual.date, '2027-05-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-11-28 again repetition 0', () => {
  const actual = nextReview('2026-11-28', 'again', 0);
  assert.equal(actual.date, '2026-11-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-28 again repetition 1', () => {
  const actual = nextReview('2026-11-28', 'again', 1);
  assert.equal(actual.date, '2026-11-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-28 again repetition 3', () => {
  const actual = nextReview('2026-11-28', 'again', 3);
  assert.equal(actual.date, '2026-11-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-28 again repetition 8', () => {
  const actual = nextReview('2026-11-28', 'again', 8);
  assert.equal(actual.date, '2026-11-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-11-28 hard repetition 0', () => {
  const actual = nextReview('2026-11-28', 'hard', 0);
  assert.equal(actual.date, '2026-11-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-11-28 hard repetition 1', () => {
  const actual = nextReview('2026-11-28', 'hard', 1);
  assert.equal(actual.date, '2026-12-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-11-28 hard repetition 3', () => {
  const actual = nextReview('2026-11-28', 'hard', 3);
  assert.equal(actual.date, '2026-12-14');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-11-28 hard repetition 8', () => {
  const actual = nextReview('2026-11-28', 'hard', 8);
  assert.equal(actual.date, '2027-05-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-11-28 good repetition 0', () => {
  const actual = nextReview('2026-11-28', 'good', 0);
  assert.equal(actual.date, '2026-12-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-11-28 good repetition 1', () => {
  const actual = nextReview('2026-11-28', 'good', 1);
  assert.equal(actual.date, '2026-12-06');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-11-28 good repetition 3', () => {
  const actual = nextReview('2026-11-28', 'good', 3);
  assert.equal(actual.date, '2026-12-30');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-11-28 good repetition 8', () => {
  const actual = nextReview('2026-11-28', 'good', 8);
  assert.equal(actual.date, '2027-05-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-11-28 easy repetition 0', () => {
  const actual = nextReview('2026-11-28', 'easy', 0);
  assert.equal(actual.date, '2026-12-05');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-11-28 easy repetition 1', () => {
  const actual = nextReview('2026-11-28', 'easy', 1);
  assert.equal(actual.date, '2026-12-12');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-11-28 easy repetition 3', () => {
  const actual = nextReview('2026-11-28', 'easy', 3);
  assert.equal(actual.date, '2027-01-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-11-28 easy repetition 8', () => {
  const actual = nextReview('2026-11-28', 'easy', 8);
  assert.equal(actual.date, '2027-05-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-12-01 again repetition 0', () => {
  const actual = nextReview('2026-12-01', 'again', 0);
  assert.equal(actual.date, '2026-12-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-01 again repetition 1', () => {
  const actual = nextReview('2026-12-01', 'again', 1);
  assert.equal(actual.date, '2026-12-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-01 again repetition 3', () => {
  const actual = nextReview('2026-12-01', 'again', 3);
  assert.equal(actual.date, '2026-12-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-01 again repetition 8', () => {
  const actual = nextReview('2026-12-01', 'again', 8);
  assert.equal(actual.date, '2026-12-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-01 hard repetition 0', () => {
  const actual = nextReview('2026-12-01', 'hard', 0);
  assert.equal(actual.date, '2026-12-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-12-01 hard repetition 1', () => {
  const actual = nextReview('2026-12-01', 'hard', 1);
  assert.equal(actual.date, '2026-12-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-12-01 hard repetition 3', () => {
  const actual = nextReview('2026-12-01', 'hard', 3);
  assert.equal(actual.date, '2026-12-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-12-01 hard repetition 8', () => {
  const actual = nextReview('2026-12-01', 'hard', 8);
  assert.equal(actual.date, '2027-05-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-12-01 good repetition 0', () => {
  const actual = nextReview('2026-12-01', 'good', 0);
  assert.equal(actual.date, '2026-12-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-12-01 good repetition 1', () => {
  const actual = nextReview('2026-12-01', 'good', 1);
  assert.equal(actual.date, '2026-12-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-12-01 good repetition 3', () => {
  const actual = nextReview('2026-12-01', 'good', 3);
  assert.equal(actual.date, '2027-01-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-12-01 good repetition 8', () => {
  const actual = nextReview('2026-12-01', 'good', 8);
  assert.equal(actual.date, '2027-05-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-12-01 easy repetition 0', () => {
  const actual = nextReview('2026-12-01', 'easy', 0);
  assert.equal(actual.date, '2026-12-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-12-01 easy repetition 1', () => {
  const actual = nextReview('2026-12-01', 'easy', 1);
  assert.equal(actual.date, '2026-12-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-12-01 easy repetition 3', () => {
  const actual = nextReview('2026-12-01', 'easy', 3);
  assert.equal(actual.date, '2027-01-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-12-01 easy repetition 8', () => {
  const actual = nextReview('2026-12-01', 'easy', 8);
  assert.equal(actual.date, '2027-05-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-12-15 again repetition 0', () => {
  const actual = nextReview('2026-12-15', 'again', 0);
  assert.equal(actual.date, '2026-12-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-15 again repetition 1', () => {
  const actual = nextReview('2026-12-15', 'again', 1);
  assert.equal(actual.date, '2026-12-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-15 again repetition 3', () => {
  const actual = nextReview('2026-12-15', 'again', 3);
  assert.equal(actual.date, '2026-12-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-15 again repetition 8', () => {
  const actual = nextReview('2026-12-15', 'again', 8);
  assert.equal(actual.date, '2026-12-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-15 hard repetition 0', () => {
  const actual = nextReview('2026-12-15', 'hard', 0);
  assert.equal(actual.date, '2026-12-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-12-15 hard repetition 1', () => {
  const actual = nextReview('2026-12-15', 'hard', 1);
  assert.equal(actual.date, '2026-12-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-12-15 hard repetition 3', () => {
  const actual = nextReview('2026-12-15', 'hard', 3);
  assert.equal(actual.date, '2026-12-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-12-15 hard repetition 8', () => {
  const actual = nextReview('2026-12-15', 'hard', 8);
  assert.equal(actual.date, '2027-06-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-12-15 good repetition 0', () => {
  const actual = nextReview('2026-12-15', 'good', 0);
  assert.equal(actual.date, '2026-12-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-12-15 good repetition 1', () => {
  const actual = nextReview('2026-12-15', 'good', 1);
  assert.equal(actual.date, '2026-12-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-12-15 good repetition 3', () => {
  const actual = nextReview('2026-12-15', 'good', 3);
  assert.equal(actual.date, '2027-01-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-12-15 good repetition 8', () => {
  const actual = nextReview('2026-12-15', 'good', 8);
  assert.equal(actual.date, '2027-06-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-12-15 easy repetition 0', () => {
  const actual = nextReview('2026-12-15', 'easy', 0);
  assert.equal(actual.date, '2026-12-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-12-15 easy repetition 1', () => {
  const actual = nextReview('2026-12-15', 'easy', 1);
  assert.equal(actual.date, '2026-12-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-12-15 easy repetition 3', () => {
  const actual = nextReview('2026-12-15', 'easy', 3);
  assert.equal(actual.date, '2027-02-09');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-12-15 easy repetition 8', () => {
  const actual = nextReview('2026-12-15', 'easy', 8);
  assert.equal(actual.date, '2027-06-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-12-28 again repetition 0', () => {
  const actual = nextReview('2026-12-28', 'again', 0);
  assert.equal(actual.date, '2026-12-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-28 again repetition 1', () => {
  const actual = nextReview('2026-12-28', 'again', 1);
  assert.equal(actual.date, '2026-12-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-28 again repetition 3', () => {
  const actual = nextReview('2026-12-28', 'again', 3);
  assert.equal(actual.date, '2026-12-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-28 again repetition 8', () => {
  const actual = nextReview('2026-12-28', 'again', 8);
  assert.equal(actual.date, '2026-12-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2026-12-28 hard repetition 0', () => {
  const actual = nextReview('2026-12-28', 'hard', 0);
  assert.equal(actual.date, '2026-12-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2026-12-28 hard repetition 1', () => {
  const actual = nextReview('2026-12-28', 'hard', 1);
  assert.equal(actual.date, '2027-01-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2026-12-28 hard repetition 3', () => {
  const actual = nextReview('2026-12-28', 'hard', 3);
  assert.equal(actual.date, '2027-01-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2026-12-28 hard repetition 8', () => {
  const actual = nextReview('2026-12-28', 'hard', 8);
  assert.equal(actual.date, '2027-06-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-12-28 good repetition 0', () => {
  const actual = nextReview('2026-12-28', 'good', 0);
  assert.equal(actual.date, '2027-01-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2026-12-28 good repetition 1', () => {
  const actual = nextReview('2026-12-28', 'good', 1);
  assert.equal(actual.date, '2027-01-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2026-12-28 good repetition 3', () => {
  const actual = nextReview('2026-12-28', 'good', 3);
  assert.equal(actual.date, '2027-01-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2026-12-28 good repetition 8', () => {
  const actual = nextReview('2026-12-28', 'good', 8);
  assert.equal(actual.date, '2027-06-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2026-12-28 easy repetition 0', () => {
  const actual = nextReview('2026-12-28', 'easy', 0);
  assert.equal(actual.date, '2027-01-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2026-12-28 easy repetition 1', () => {
  const actual = nextReview('2026-12-28', 'easy', 1);
  assert.equal(actual.date, '2027-01-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2026-12-28 easy repetition 3', () => {
  const actual = nextReview('2026-12-28', 'easy', 3);
  assert.equal(actual.date, '2027-02-22');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2026-12-28 easy repetition 8', () => {
  const actual = nextReview('2026-12-28', 'easy', 8);
  assert.equal(actual.date, '2027-06-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});
