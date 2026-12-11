import test from 'node:test';
import assert from 'node:assert/strict';
import {nextReview} from '../src/utils/revisionSchedule.js';

test('2024-01-01 again repetition 0', () => {
  const actual = nextReview('2024-01-01', 'again', 0);
  assert.equal(actual.date, '2024-01-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-01 again repetition 1', () => {
  const actual = nextReview('2024-01-01', 'again', 1);
  assert.equal(actual.date, '2024-01-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-01 again repetition 3', () => {
  const actual = nextReview('2024-01-01', 'again', 3);
  assert.equal(actual.date, '2024-01-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-01 again repetition 8', () => {
  const actual = nextReview('2024-01-01', 'again', 8);
  assert.equal(actual.date, '2024-01-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-01 hard repetition 0', () => {
  const actual = nextReview('2024-01-01', 'hard', 0);
  assert.equal(actual.date, '2024-01-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-01-01 hard repetition 1', () => {
  const actual = nextReview('2024-01-01', 'hard', 1);
  assert.equal(actual.date, '2024-01-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-01-01 hard repetition 3', () => {
  const actual = nextReview('2024-01-01', 'hard', 3);
  assert.equal(actual.date, '2024-01-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-01-01 hard repetition 8', () => {
  const actual = nextReview('2024-01-01', 'hard', 8);
  assert.equal(actual.date, '2024-06-29');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-01-01 good repetition 0', () => {
  const actual = nextReview('2024-01-01', 'good', 0);
  assert.equal(actual.date, '2024-01-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-01-01 good repetition 1', () => {
  const actual = nextReview('2024-01-01', 'good', 1);
  assert.equal(actual.date, '2024-01-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-01-01 good repetition 3', () => {
  const actual = nextReview('2024-01-01', 'good', 3);
  assert.equal(actual.date, '2024-02-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-01-01 good repetition 8', () => {
  const actual = nextReview('2024-01-01', 'good', 8);
  assert.equal(actual.date, '2024-06-29');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-01-01 easy repetition 0', () => {
  const actual = nextReview('2024-01-01', 'easy', 0);
  assert.equal(actual.date, '2024-01-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-01-01 easy repetition 1', () => {
  const actual = nextReview('2024-01-01', 'easy', 1);
  assert.equal(actual.date, '2024-01-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-01-01 easy repetition 3', () => {
  const actual = nextReview('2024-01-01', 'easy', 3);
  assert.equal(actual.date, '2024-02-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-01-01 easy repetition 8', () => {
  const actual = nextReview('2024-01-01', 'easy', 8);
  assert.equal(actual.date, '2024-06-29');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-01-15 again repetition 0', () => {
  const actual = nextReview('2024-01-15', 'again', 0);
  assert.equal(actual.date, '2024-01-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-15 again repetition 1', () => {
  const actual = nextReview('2024-01-15', 'again', 1);
  assert.equal(actual.date, '2024-01-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-15 again repetition 3', () => {
  const actual = nextReview('2024-01-15', 'again', 3);
  assert.equal(actual.date, '2024-01-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-15 again repetition 8', () => {
  const actual = nextReview('2024-01-15', 'again', 8);
  assert.equal(actual.date, '2024-01-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-15 hard repetition 0', () => {
  const actual = nextReview('2024-01-15', 'hard', 0);
  assert.equal(actual.date, '2024-01-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-01-15 hard repetition 1', () => {
  const actual = nextReview('2024-01-15', 'hard', 1);
  assert.equal(actual.date, '2024-01-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-01-15 hard repetition 3', () => {
  const actual = nextReview('2024-01-15', 'hard', 3);
  assert.equal(actual.date, '2024-01-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-01-15 hard repetition 8', () => {
  const actual = nextReview('2024-01-15', 'hard', 8);
  assert.equal(actual.date, '2024-07-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-01-15 good repetition 0', () => {
  const actual = nextReview('2024-01-15', 'good', 0);
  assert.equal(actual.date, '2024-01-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-01-15 good repetition 1', () => {
  const actual = nextReview('2024-01-15', 'good', 1);
  assert.equal(actual.date, '2024-01-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-01-15 good repetition 3', () => {
  const actual = nextReview('2024-01-15', 'good', 3);
  assert.equal(actual.date, '2024-02-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-01-15 good repetition 8', () => {
  const actual = nextReview('2024-01-15', 'good', 8);
  assert.equal(actual.date, '2024-07-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-01-15 easy repetition 0', () => {
  const actual = nextReview('2024-01-15', 'easy', 0);
  assert.equal(actual.date, '2024-01-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-01-15 easy repetition 1', () => {
  const actual = nextReview('2024-01-15', 'easy', 1);
  assert.equal(actual.date, '2024-01-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-01-15 easy repetition 3', () => {
  const actual = nextReview('2024-01-15', 'easy', 3);
  assert.equal(actual.date, '2024-03-11');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-01-15 easy repetition 8', () => {
  const actual = nextReview('2024-01-15', 'easy', 8);
  assert.equal(actual.date, '2024-07-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-01-28 again repetition 0', () => {
  const actual = nextReview('2024-01-28', 'again', 0);
  assert.equal(actual.date, '2024-01-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-28 again repetition 1', () => {
  const actual = nextReview('2024-01-28', 'again', 1);
  assert.equal(actual.date, '2024-01-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-28 again repetition 3', () => {
  const actual = nextReview('2024-01-28', 'again', 3);
  assert.equal(actual.date, '2024-01-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-28 again repetition 8', () => {
  const actual = nextReview('2024-01-28', 'again', 8);
  assert.equal(actual.date, '2024-01-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-01-28 hard repetition 0', () => {
  const actual = nextReview('2024-01-28', 'hard', 0);
  assert.equal(actual.date, '2024-01-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-01-28 hard repetition 1', () => {
  const actual = nextReview('2024-01-28', 'hard', 1);
  assert.equal(actual.date, '2024-02-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-01-28 hard repetition 3', () => {
  const actual = nextReview('2024-01-28', 'hard', 3);
  assert.equal(actual.date, '2024-02-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-01-28 hard repetition 8', () => {
  const actual = nextReview('2024-01-28', 'hard', 8);
  assert.equal(actual.date, '2024-07-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-01-28 good repetition 0', () => {
  const actual = nextReview('2024-01-28', 'good', 0);
  assert.equal(actual.date, '2024-02-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-01-28 good repetition 1', () => {
  const actual = nextReview('2024-01-28', 'good', 1);
  assert.equal(actual.date, '2024-02-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-01-28 good repetition 3', () => {
  const actual = nextReview('2024-01-28', 'good', 3);
  assert.equal(actual.date, '2024-02-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-01-28 good repetition 8', () => {
  const actual = nextReview('2024-01-28', 'good', 8);
  assert.equal(actual.date, '2024-07-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-01-28 easy repetition 0', () => {
  const actual = nextReview('2024-01-28', 'easy', 0);
  assert.equal(actual.date, '2024-02-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-01-28 easy repetition 1', () => {
  const actual = nextReview('2024-01-28', 'easy', 1);
  assert.equal(actual.date, '2024-02-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-01-28 easy repetition 3', () => {
  const actual = nextReview('2024-01-28', 'easy', 3);
  assert.equal(actual.date, '2024-03-24');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-01-28 easy repetition 8', () => {
  const actual = nextReview('2024-01-28', 'easy', 8);
  assert.equal(actual.date, '2024-07-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-02-01 again repetition 0', () => {
  const actual = nextReview('2024-02-01', 'again', 0);
  assert.equal(actual.date, '2024-02-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-01 again repetition 1', () => {
  const actual = nextReview('2024-02-01', 'again', 1);
  assert.equal(actual.date, '2024-02-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-01 again repetition 3', () => {
  const actual = nextReview('2024-02-01', 'again', 3);
  assert.equal(actual.date, '2024-02-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-01 again repetition 8', () => {
  const actual = nextReview('2024-02-01', 'again', 8);
  assert.equal(actual.date, '2024-02-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-01 hard repetition 0', () => {
  const actual = nextReview('2024-02-01', 'hard', 0);
  assert.equal(actual.date, '2024-02-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-02-01 hard repetition 1', () => {
  const actual = nextReview('2024-02-01', 'hard', 1);
  assert.equal(actual.date, '2024-02-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-02-01 hard repetition 3', () => {
  const actual = nextReview('2024-02-01', 'hard', 3);
  assert.equal(actual.date, '2024-02-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-02-01 hard repetition 8', () => {
  const actual = nextReview('2024-02-01', 'hard', 8);
  assert.equal(actual.date, '2024-07-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-02-01 good repetition 0', () => {
  const actual = nextReview('2024-02-01', 'good', 0);
  assert.equal(actual.date, '2024-02-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-02-01 good repetition 1', () => {
  const actual = nextReview('2024-02-01', 'good', 1);
  assert.equal(actual.date, '2024-02-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-02-01 good repetition 3', () => {
  const actual = nextReview('2024-02-01', 'good', 3);
  assert.equal(actual.date, '2024-03-04');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-02-01 good repetition 8', () => {
  const actual = nextReview('2024-02-01', 'good', 8);
  assert.equal(actual.date, '2024-07-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-02-01 easy repetition 0', () => {
  const actual = nextReview('2024-02-01', 'easy', 0);
  assert.equal(actual.date, '2024-02-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-02-01 easy repetition 1', () => {
  const actual = nextReview('2024-02-01', 'easy', 1);
  assert.equal(actual.date, '2024-02-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-02-01 easy repetition 3', () => {
  const actual = nextReview('2024-02-01', 'easy', 3);
  assert.equal(actual.date, '2024-03-28');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-02-01 easy repetition 8', () => {
  const actual = nextReview('2024-02-01', 'easy', 8);
  assert.equal(actual.date, '2024-07-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-02-15 again repetition 0', () => {
  const actual = nextReview('2024-02-15', 'again', 0);
  assert.equal(actual.date, '2024-02-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-15 again repetition 1', () => {
  const actual = nextReview('2024-02-15', 'again', 1);
  assert.equal(actual.date, '2024-02-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-15 again repetition 3', () => {
  const actual = nextReview('2024-02-15', 'again', 3);
  assert.equal(actual.date, '2024-02-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-15 again repetition 8', () => {
  const actual = nextReview('2024-02-15', 'again', 8);
  assert.equal(actual.date, '2024-02-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-15 hard repetition 0', () => {
  const actual = nextReview('2024-02-15', 'hard', 0);
  assert.equal(actual.date, '2024-02-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-02-15 hard repetition 1', () => {
  const actual = nextReview('2024-02-15', 'hard', 1);
  assert.equal(actual.date, '2024-02-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-02-15 hard repetition 3', () => {
  const actual = nextReview('2024-02-15', 'hard', 3);
  assert.equal(actual.date, '2024-03-02');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-02-15 hard repetition 8', () => {
  const actual = nextReview('2024-02-15', 'hard', 8);
  assert.equal(actual.date, '2024-08-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-02-15 good repetition 0', () => {
  const actual = nextReview('2024-02-15', 'good', 0);
  assert.equal(actual.date, '2024-02-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-02-15 good repetition 1', () => {
  const actual = nextReview('2024-02-15', 'good', 1);
  assert.equal(actual.date, '2024-02-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-02-15 good repetition 3', () => {
  const actual = nextReview('2024-02-15', 'good', 3);
  assert.equal(actual.date, '2024-03-18');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-02-15 good repetition 8', () => {
  const actual = nextReview('2024-02-15', 'good', 8);
  assert.equal(actual.date, '2024-08-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-02-15 easy repetition 0', () => {
  const actual = nextReview('2024-02-15', 'easy', 0);
  assert.equal(actual.date, '2024-02-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-02-15 easy repetition 1', () => {
  const actual = nextReview('2024-02-15', 'easy', 1);
  assert.equal(actual.date, '2024-02-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-02-15 easy repetition 3', () => {
  const actual = nextReview('2024-02-15', 'easy', 3);
  assert.equal(actual.date, '2024-04-11');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-02-15 easy repetition 8', () => {
  const actual = nextReview('2024-02-15', 'easy', 8);
  assert.equal(actual.date, '2024-08-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-02-28 again repetition 0', () => {
  const actual = nextReview('2024-02-28', 'again', 0);
  assert.equal(actual.date, '2024-02-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-28 again repetition 1', () => {
  const actual = nextReview('2024-02-28', 'again', 1);
  assert.equal(actual.date, '2024-02-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-28 again repetition 3', () => {
  const actual = nextReview('2024-02-28', 'again', 3);
  assert.equal(actual.date, '2024-02-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-28 again repetition 8', () => {
  const actual = nextReview('2024-02-28', 'again', 8);
  assert.equal(actual.date, '2024-02-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-02-28 hard repetition 0', () => {
  const actual = nextReview('2024-02-28', 'hard', 0);
  assert.equal(actual.date, '2024-03-01');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-02-28 hard repetition 1', () => {
  const actual = nextReview('2024-02-28', 'hard', 1);
  assert.equal(actual.date, '2024-03-03');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-02-28 hard repetition 3', () => {
  const actual = nextReview('2024-02-28', 'hard', 3);
  assert.equal(actual.date, '2024-03-15');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-02-28 hard repetition 8', () => {
  const actual = nextReview('2024-02-28', 'hard', 8);
  assert.equal(actual.date, '2024-08-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-02-28 good repetition 0', () => {
  const actual = nextReview('2024-02-28', 'good', 0);
  assert.equal(actual.date, '2024-03-03');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-02-28 good repetition 1', () => {
  const actual = nextReview('2024-02-28', 'good', 1);
  assert.equal(actual.date, '2024-03-07');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-02-28 good repetition 3', () => {
  const actual = nextReview('2024-02-28', 'good', 3);
  assert.equal(actual.date, '2024-03-31');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-02-28 good repetition 8', () => {
  const actual = nextReview('2024-02-28', 'good', 8);
  assert.equal(actual.date, '2024-08-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-02-28 easy repetition 0', () => {
  const actual = nextReview('2024-02-28', 'easy', 0);
  assert.equal(actual.date, '2024-03-06');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-02-28 easy repetition 1', () => {
  const actual = nextReview('2024-02-28', 'easy', 1);
  assert.equal(actual.date, '2024-03-13');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-02-28 easy repetition 3', () => {
  const actual = nextReview('2024-02-28', 'easy', 3);
  assert.equal(actual.date, '2024-04-24');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-02-28 easy repetition 8', () => {
  const actual = nextReview('2024-02-28', 'easy', 8);
  assert.equal(actual.date, '2024-08-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-03-01 again repetition 0', () => {
  const actual = nextReview('2024-03-01', 'again', 0);
  assert.equal(actual.date, '2024-03-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-01 again repetition 1', () => {
  const actual = nextReview('2024-03-01', 'again', 1);
  assert.equal(actual.date, '2024-03-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-01 again repetition 3', () => {
  const actual = nextReview('2024-03-01', 'again', 3);
  assert.equal(actual.date, '2024-03-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-01 again repetition 8', () => {
  const actual = nextReview('2024-03-01', 'again', 8);
  assert.equal(actual.date, '2024-03-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-01 hard repetition 0', () => {
  const actual = nextReview('2024-03-01', 'hard', 0);
  assert.equal(actual.date, '2024-03-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-03-01 hard repetition 1', () => {
  const actual = nextReview('2024-03-01', 'hard', 1);
  assert.equal(actual.date, '2024-03-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-03-01 hard repetition 3', () => {
  const actual = nextReview('2024-03-01', 'hard', 3);
  assert.equal(actual.date, '2024-03-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-03-01 hard repetition 8', () => {
  const actual = nextReview('2024-03-01', 'hard', 8);
  assert.equal(actual.date, '2024-08-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-03-01 good repetition 0', () => {
  const actual = nextReview('2024-03-01', 'good', 0);
  assert.equal(actual.date, '2024-03-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-03-01 good repetition 1', () => {
  const actual = nextReview('2024-03-01', 'good', 1);
  assert.equal(actual.date, '2024-03-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-03-01 good repetition 3', () => {
  const actual = nextReview('2024-03-01', 'good', 3);
  assert.equal(actual.date, '2024-04-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-03-01 good repetition 8', () => {
  const actual = nextReview('2024-03-01', 'good', 8);
  assert.equal(actual.date, '2024-08-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-03-01 easy repetition 0', () => {
  const actual = nextReview('2024-03-01', 'easy', 0);
  assert.equal(actual.date, '2024-03-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-03-01 easy repetition 1', () => {
  const actual = nextReview('2024-03-01', 'easy', 1);
  assert.equal(actual.date, '2024-03-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-03-01 easy repetition 3', () => {
  const actual = nextReview('2024-03-01', 'easy', 3);
  assert.equal(actual.date, '2024-04-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-03-01 easy repetition 8', () => {
  const actual = nextReview('2024-03-01', 'easy', 8);
  assert.equal(actual.date, '2024-08-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-03-15 again repetition 0', () => {
  const actual = nextReview('2024-03-15', 'again', 0);
  assert.equal(actual.date, '2024-03-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-15 again repetition 1', () => {
  const actual = nextReview('2024-03-15', 'again', 1);
  assert.equal(actual.date, '2024-03-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-15 again repetition 3', () => {
  const actual = nextReview('2024-03-15', 'again', 3);
  assert.equal(actual.date, '2024-03-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-15 again repetition 8', () => {
  const actual = nextReview('2024-03-15', 'again', 8);
  assert.equal(actual.date, '2024-03-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-15 hard repetition 0', () => {
  const actual = nextReview('2024-03-15', 'hard', 0);
  assert.equal(actual.date, '2024-03-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-03-15 hard repetition 1', () => {
  const actual = nextReview('2024-03-15', 'hard', 1);
  assert.equal(actual.date, '2024-03-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-03-15 hard repetition 3', () => {
  const actual = nextReview('2024-03-15', 'hard', 3);
  assert.equal(actual.date, '2024-03-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-03-15 hard repetition 8', () => {
  const actual = nextReview('2024-03-15', 'hard', 8);
  assert.equal(actual.date, '2024-09-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-03-15 good repetition 0', () => {
  const actual = nextReview('2024-03-15', 'good', 0);
  assert.equal(actual.date, '2024-03-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-03-15 good repetition 1', () => {
  const actual = nextReview('2024-03-15', 'good', 1);
  assert.equal(actual.date, '2024-03-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-03-15 good repetition 3', () => {
  const actual = nextReview('2024-03-15', 'good', 3);
  assert.equal(actual.date, '2024-04-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-03-15 good repetition 8', () => {
  const actual = nextReview('2024-03-15', 'good', 8);
  assert.equal(actual.date, '2024-09-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-03-15 easy repetition 0', () => {
  const actual = nextReview('2024-03-15', 'easy', 0);
  assert.equal(actual.date, '2024-03-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-03-15 easy repetition 1', () => {
  const actual = nextReview('2024-03-15', 'easy', 1);
  assert.equal(actual.date, '2024-03-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-03-15 easy repetition 3', () => {
  const actual = nextReview('2024-03-15', 'easy', 3);
  assert.equal(actual.date, '2024-05-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-03-15 easy repetition 8', () => {
  const actual = nextReview('2024-03-15', 'easy', 8);
  assert.equal(actual.date, '2024-09-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-03-28 again repetition 0', () => {
  const actual = nextReview('2024-03-28', 'again', 0);
  assert.equal(actual.date, '2024-03-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-28 again repetition 1', () => {
  const actual = nextReview('2024-03-28', 'again', 1);
  assert.equal(actual.date, '2024-03-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-28 again repetition 3', () => {
  const actual = nextReview('2024-03-28', 'again', 3);
  assert.equal(actual.date, '2024-03-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-28 again repetition 8', () => {
  const actual = nextReview('2024-03-28', 'again', 8);
  assert.equal(actual.date, '2024-03-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-03-28 hard repetition 0', () => {
  const actual = nextReview('2024-03-28', 'hard', 0);
  assert.equal(actual.date, '2024-03-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-03-28 hard repetition 1', () => {
  const actual = nextReview('2024-03-28', 'hard', 1);
  assert.equal(actual.date, '2024-04-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-03-28 hard repetition 3', () => {
  const actual = nextReview('2024-03-28', 'hard', 3);
  assert.equal(actual.date, '2024-04-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-03-28 hard repetition 8', () => {
  const actual = nextReview('2024-03-28', 'hard', 8);
  assert.equal(actual.date, '2024-09-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-03-28 good repetition 0', () => {
  const actual = nextReview('2024-03-28', 'good', 0);
  assert.equal(actual.date, '2024-04-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-03-28 good repetition 1', () => {
  const actual = nextReview('2024-03-28', 'good', 1);
  assert.equal(actual.date, '2024-04-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-03-28 good repetition 3', () => {
  const actual = nextReview('2024-03-28', 'good', 3);
  assert.equal(actual.date, '2024-04-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-03-28 good repetition 8', () => {
  const actual = nextReview('2024-03-28', 'good', 8);
  assert.equal(actual.date, '2024-09-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-03-28 easy repetition 0', () => {
  const actual = nextReview('2024-03-28', 'easy', 0);
  assert.equal(actual.date, '2024-04-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-03-28 easy repetition 1', () => {
  const actual = nextReview('2024-03-28', 'easy', 1);
  assert.equal(actual.date, '2024-04-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-03-28 easy repetition 3', () => {
  const actual = nextReview('2024-03-28', 'easy', 3);
  assert.equal(actual.date, '2024-05-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-03-28 easy repetition 8', () => {
  const actual = nextReview('2024-03-28', 'easy', 8);
  assert.equal(actual.date, '2024-09-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-04-01 again repetition 0', () => {
  const actual = nextReview('2024-04-01', 'again', 0);
  assert.equal(actual.date, '2024-04-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-01 again repetition 1', () => {
  const actual = nextReview('2024-04-01', 'again', 1);
  assert.equal(actual.date, '2024-04-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-01 again repetition 3', () => {
  const actual = nextReview('2024-04-01', 'again', 3);
  assert.equal(actual.date, '2024-04-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-01 again repetition 8', () => {
  const actual = nextReview('2024-04-01', 'again', 8);
  assert.equal(actual.date, '2024-04-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-01 hard repetition 0', () => {
  const actual = nextReview('2024-04-01', 'hard', 0);
  assert.equal(actual.date, '2024-04-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-04-01 hard repetition 1', () => {
  const actual = nextReview('2024-04-01', 'hard', 1);
  assert.equal(actual.date, '2024-04-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-04-01 hard repetition 3', () => {
  const actual = nextReview('2024-04-01', 'hard', 3);
  assert.equal(actual.date, '2024-04-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-04-01 hard repetition 8', () => {
  const actual = nextReview('2024-04-01', 'hard', 8);
  assert.equal(actual.date, '2024-09-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-04-01 good repetition 0', () => {
  const actual = nextReview('2024-04-01', 'good', 0);
  assert.equal(actual.date, '2024-04-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-04-01 good repetition 1', () => {
  const actual = nextReview('2024-04-01', 'good', 1);
  assert.equal(actual.date, '2024-04-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-04-01 good repetition 3', () => {
  const actual = nextReview('2024-04-01', 'good', 3);
  assert.equal(actual.date, '2024-05-03');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-04-01 good repetition 8', () => {
  const actual = nextReview('2024-04-01', 'good', 8);
  assert.equal(actual.date, '2024-09-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-04-01 easy repetition 0', () => {
  const actual = nextReview('2024-04-01', 'easy', 0);
  assert.equal(actual.date, '2024-04-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-04-01 easy repetition 1', () => {
  const actual = nextReview('2024-04-01', 'easy', 1);
  assert.equal(actual.date, '2024-04-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-04-01 easy repetition 3', () => {
  const actual = nextReview('2024-04-01', 'easy', 3);
  assert.equal(actual.date, '2024-05-27');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-04-01 easy repetition 8', () => {
  const actual = nextReview('2024-04-01', 'easy', 8);
  assert.equal(actual.date, '2024-09-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-04-15 again repetition 0', () => {
  const actual = nextReview('2024-04-15', 'again', 0);
  assert.equal(actual.date, '2024-04-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-15 again repetition 1', () => {
  const actual = nextReview('2024-04-15', 'again', 1);
  assert.equal(actual.date, '2024-04-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-15 again repetition 3', () => {
  const actual = nextReview('2024-04-15', 'again', 3);
  assert.equal(actual.date, '2024-04-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-15 again repetition 8', () => {
  const actual = nextReview('2024-04-15', 'again', 8);
  assert.equal(actual.date, '2024-04-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-15 hard repetition 0', () => {
  const actual = nextReview('2024-04-15', 'hard', 0);
  assert.equal(actual.date, '2024-04-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-04-15 hard repetition 1', () => {
  const actual = nextReview('2024-04-15', 'hard', 1);
  assert.equal(actual.date, '2024-04-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-04-15 hard repetition 3', () => {
  const actual = nextReview('2024-04-15', 'hard', 3);
  assert.equal(actual.date, '2024-05-01');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-04-15 hard repetition 8', () => {
  const actual = nextReview('2024-04-15', 'hard', 8);
  assert.equal(actual.date, '2024-10-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-04-15 good repetition 0', () => {
  const actual = nextReview('2024-04-15', 'good', 0);
  assert.equal(actual.date, '2024-04-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-04-15 good repetition 1', () => {
  const actual = nextReview('2024-04-15', 'good', 1);
  assert.equal(actual.date, '2024-04-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-04-15 good repetition 3', () => {
  const actual = nextReview('2024-04-15', 'good', 3);
  assert.equal(actual.date, '2024-05-17');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-04-15 good repetition 8', () => {
  const actual = nextReview('2024-04-15', 'good', 8);
  assert.equal(actual.date, '2024-10-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-04-15 easy repetition 0', () => {
  const actual = nextReview('2024-04-15', 'easy', 0);
  assert.equal(actual.date, '2024-04-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-04-15 easy repetition 1', () => {
  const actual = nextReview('2024-04-15', 'easy', 1);
  assert.equal(actual.date, '2024-04-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-04-15 easy repetition 3', () => {
  const actual = nextReview('2024-04-15', 'easy', 3);
  assert.equal(actual.date, '2024-06-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-04-15 easy repetition 8', () => {
  const actual = nextReview('2024-04-15', 'easy', 8);
  assert.equal(actual.date, '2024-10-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-04-28 again repetition 0', () => {
  const actual = nextReview('2024-04-28', 'again', 0);
  assert.equal(actual.date, '2024-04-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-28 again repetition 1', () => {
  const actual = nextReview('2024-04-28', 'again', 1);
  assert.equal(actual.date, '2024-04-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-28 again repetition 3', () => {
  const actual = nextReview('2024-04-28', 'again', 3);
  assert.equal(actual.date, '2024-04-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-28 again repetition 8', () => {
  const actual = nextReview('2024-04-28', 'again', 8);
  assert.equal(actual.date, '2024-04-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-04-28 hard repetition 0', () => {
  const actual = nextReview('2024-04-28', 'hard', 0);
  assert.equal(actual.date, '2024-04-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-04-28 hard repetition 1', () => {
  const actual = nextReview('2024-04-28', 'hard', 1);
  assert.equal(actual.date, '2024-05-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-04-28 hard repetition 3', () => {
  const actual = nextReview('2024-04-28', 'hard', 3);
  assert.equal(actual.date, '2024-05-14');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-04-28 hard repetition 8', () => {
  const actual = nextReview('2024-04-28', 'hard', 8);
  assert.equal(actual.date, '2024-10-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-04-28 good repetition 0', () => {
  const actual = nextReview('2024-04-28', 'good', 0);
  assert.equal(actual.date, '2024-05-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-04-28 good repetition 1', () => {
  const actual = nextReview('2024-04-28', 'good', 1);
  assert.equal(actual.date, '2024-05-06');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-04-28 good repetition 3', () => {
  const actual = nextReview('2024-04-28', 'good', 3);
  assert.equal(actual.date, '2024-05-30');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-04-28 good repetition 8', () => {
  const actual = nextReview('2024-04-28', 'good', 8);
  assert.equal(actual.date, '2024-10-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-04-28 easy repetition 0', () => {
  const actual = nextReview('2024-04-28', 'easy', 0);
  assert.equal(actual.date, '2024-05-05');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-04-28 easy repetition 1', () => {
  const actual = nextReview('2024-04-28', 'easy', 1);
  assert.equal(actual.date, '2024-05-12');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-04-28 easy repetition 3', () => {
  const actual = nextReview('2024-04-28', 'easy', 3);
  assert.equal(actual.date, '2024-06-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-04-28 easy repetition 8', () => {
  const actual = nextReview('2024-04-28', 'easy', 8);
  assert.equal(actual.date, '2024-10-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-05-01 again repetition 0', () => {
  const actual = nextReview('2024-05-01', 'again', 0);
  assert.equal(actual.date, '2024-05-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-01 again repetition 1', () => {
  const actual = nextReview('2024-05-01', 'again', 1);
  assert.equal(actual.date, '2024-05-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-01 again repetition 3', () => {
  const actual = nextReview('2024-05-01', 'again', 3);
  assert.equal(actual.date, '2024-05-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-01 again repetition 8', () => {
  const actual = nextReview('2024-05-01', 'again', 8);
  assert.equal(actual.date, '2024-05-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-01 hard repetition 0', () => {
  const actual = nextReview('2024-05-01', 'hard', 0);
  assert.equal(actual.date, '2024-05-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-05-01 hard repetition 1', () => {
  const actual = nextReview('2024-05-01', 'hard', 1);
  assert.equal(actual.date, '2024-05-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-05-01 hard repetition 3', () => {
  const actual = nextReview('2024-05-01', 'hard', 3);
  assert.equal(actual.date, '2024-05-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-05-01 hard repetition 8', () => {
  const actual = nextReview('2024-05-01', 'hard', 8);
  assert.equal(actual.date, '2024-10-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-05-01 good repetition 0', () => {
  const actual = nextReview('2024-05-01', 'good', 0);
  assert.equal(actual.date, '2024-05-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-05-01 good repetition 1', () => {
  const actual = nextReview('2024-05-01', 'good', 1);
  assert.equal(actual.date, '2024-05-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-05-01 good repetition 3', () => {
  const actual = nextReview('2024-05-01', 'good', 3);
  assert.equal(actual.date, '2024-06-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-05-01 good repetition 8', () => {
  const actual = nextReview('2024-05-01', 'good', 8);
  assert.equal(actual.date, '2024-10-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-05-01 easy repetition 0', () => {
  const actual = nextReview('2024-05-01', 'easy', 0);
  assert.equal(actual.date, '2024-05-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-05-01 easy repetition 1', () => {
  const actual = nextReview('2024-05-01', 'easy', 1);
  assert.equal(actual.date, '2024-05-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-05-01 easy repetition 3', () => {
  const actual = nextReview('2024-05-01', 'easy', 3);
  assert.equal(actual.date, '2024-06-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-05-01 easy repetition 8', () => {
  const actual = nextReview('2024-05-01', 'easy', 8);
  assert.equal(actual.date, '2024-10-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-05-15 again repetition 0', () => {
  const actual = nextReview('2024-05-15', 'again', 0);
  assert.equal(actual.date, '2024-05-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-15 again repetition 1', () => {
  const actual = nextReview('2024-05-15', 'again', 1);
  assert.equal(actual.date, '2024-05-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-15 again repetition 3', () => {
  const actual = nextReview('2024-05-15', 'again', 3);
  assert.equal(actual.date, '2024-05-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-15 again repetition 8', () => {
  const actual = nextReview('2024-05-15', 'again', 8);
  assert.equal(actual.date, '2024-05-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-15 hard repetition 0', () => {
  const actual = nextReview('2024-05-15', 'hard', 0);
  assert.equal(actual.date, '2024-05-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-05-15 hard repetition 1', () => {
  const actual = nextReview('2024-05-15', 'hard', 1);
  assert.equal(actual.date, '2024-05-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-05-15 hard repetition 3', () => {
  const actual = nextReview('2024-05-15', 'hard', 3);
  assert.equal(actual.date, '2024-05-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-05-15 hard repetition 8', () => {
  const actual = nextReview('2024-05-15', 'hard', 8);
  assert.equal(actual.date, '2024-11-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-05-15 good repetition 0', () => {
  const actual = nextReview('2024-05-15', 'good', 0);
  assert.equal(actual.date, '2024-05-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-05-15 good repetition 1', () => {
  const actual = nextReview('2024-05-15', 'good', 1);
  assert.equal(actual.date, '2024-05-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-05-15 good repetition 3', () => {
  const actual = nextReview('2024-05-15', 'good', 3);
  assert.equal(actual.date, '2024-06-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-05-15 good repetition 8', () => {
  const actual = nextReview('2024-05-15', 'good', 8);
  assert.equal(actual.date, '2024-11-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-05-15 easy repetition 0', () => {
  const actual = nextReview('2024-05-15', 'easy', 0);
  assert.equal(actual.date, '2024-05-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-05-15 easy repetition 1', () => {
  const actual = nextReview('2024-05-15', 'easy', 1);
  assert.equal(actual.date, '2024-05-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-05-15 easy repetition 3', () => {
  const actual = nextReview('2024-05-15', 'easy', 3);
  assert.equal(actual.date, '2024-07-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-05-15 easy repetition 8', () => {
  const actual = nextReview('2024-05-15', 'easy', 8);
  assert.equal(actual.date, '2024-11-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-05-28 again repetition 0', () => {
  const actual = nextReview('2024-05-28', 'again', 0);
  assert.equal(actual.date, '2024-05-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-28 again repetition 1', () => {
  const actual = nextReview('2024-05-28', 'again', 1);
  assert.equal(actual.date, '2024-05-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-28 again repetition 3', () => {
  const actual = nextReview('2024-05-28', 'again', 3);
  assert.equal(actual.date, '2024-05-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-28 again repetition 8', () => {
  const actual = nextReview('2024-05-28', 'again', 8);
  assert.equal(actual.date, '2024-05-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-05-28 hard repetition 0', () => {
  const actual = nextReview('2024-05-28', 'hard', 0);
  assert.equal(actual.date, '2024-05-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-05-28 hard repetition 1', () => {
  const actual = nextReview('2024-05-28', 'hard', 1);
  assert.equal(actual.date, '2024-06-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-05-28 hard repetition 3', () => {
  const actual = nextReview('2024-05-28', 'hard', 3);
  assert.equal(actual.date, '2024-06-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-05-28 hard repetition 8', () => {
  const actual = nextReview('2024-05-28', 'hard', 8);
  assert.equal(actual.date, '2024-11-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-05-28 good repetition 0', () => {
  const actual = nextReview('2024-05-28', 'good', 0);
  assert.equal(actual.date, '2024-06-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-05-28 good repetition 1', () => {
  const actual = nextReview('2024-05-28', 'good', 1);
  assert.equal(actual.date, '2024-06-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-05-28 good repetition 3', () => {
  const actual = nextReview('2024-05-28', 'good', 3);
  assert.equal(actual.date, '2024-06-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-05-28 good repetition 8', () => {
  const actual = nextReview('2024-05-28', 'good', 8);
  assert.equal(actual.date, '2024-11-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-05-28 easy repetition 0', () => {
  const actual = nextReview('2024-05-28', 'easy', 0);
  assert.equal(actual.date, '2024-06-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-05-28 easy repetition 1', () => {
  const actual = nextReview('2024-05-28', 'easy', 1);
  assert.equal(actual.date, '2024-06-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-05-28 easy repetition 3', () => {
  const actual = nextReview('2024-05-28', 'easy', 3);
  assert.equal(actual.date, '2024-07-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-05-28 easy repetition 8', () => {
  const actual = nextReview('2024-05-28', 'easy', 8);
  assert.equal(actual.date, '2024-11-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-06-01 again repetition 0', () => {
  const actual = nextReview('2024-06-01', 'again', 0);
  assert.equal(actual.date, '2024-06-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-01 again repetition 1', () => {
  const actual = nextReview('2024-06-01', 'again', 1);
  assert.equal(actual.date, '2024-06-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-01 again repetition 3', () => {
  const actual = nextReview('2024-06-01', 'again', 3);
  assert.equal(actual.date, '2024-06-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-01 again repetition 8', () => {
  const actual = nextReview('2024-06-01', 'again', 8);
  assert.equal(actual.date, '2024-06-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-01 hard repetition 0', () => {
  const actual = nextReview('2024-06-01', 'hard', 0);
  assert.equal(actual.date, '2024-06-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-06-01 hard repetition 1', () => {
  const actual = nextReview('2024-06-01', 'hard', 1);
  assert.equal(actual.date, '2024-06-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-06-01 hard repetition 3', () => {
  const actual = nextReview('2024-06-01', 'hard', 3);
  assert.equal(actual.date, '2024-06-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-06-01 hard repetition 8', () => {
  const actual = nextReview('2024-06-01', 'hard', 8);
  assert.equal(actual.date, '2024-11-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-06-01 good repetition 0', () => {
  const actual = nextReview('2024-06-01', 'good', 0);
  assert.equal(actual.date, '2024-06-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-06-01 good repetition 1', () => {
  const actual = nextReview('2024-06-01', 'good', 1);
  assert.equal(actual.date, '2024-06-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-06-01 good repetition 3', () => {
  const actual = nextReview('2024-06-01', 'good', 3);
  assert.equal(actual.date, '2024-07-03');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-06-01 good repetition 8', () => {
  const actual = nextReview('2024-06-01', 'good', 8);
  assert.equal(actual.date, '2024-11-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-06-01 easy repetition 0', () => {
  const actual = nextReview('2024-06-01', 'easy', 0);
  assert.equal(actual.date, '2024-06-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-06-01 easy repetition 1', () => {
  const actual = nextReview('2024-06-01', 'easy', 1);
  assert.equal(actual.date, '2024-06-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-06-01 easy repetition 3', () => {
  const actual = nextReview('2024-06-01', 'easy', 3);
  assert.equal(actual.date, '2024-07-27');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-06-01 easy repetition 8', () => {
  const actual = nextReview('2024-06-01', 'easy', 8);
  assert.equal(actual.date, '2024-11-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-06-15 again repetition 0', () => {
  const actual = nextReview('2024-06-15', 'again', 0);
  assert.equal(actual.date, '2024-06-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-15 again repetition 1', () => {
  const actual = nextReview('2024-06-15', 'again', 1);
  assert.equal(actual.date, '2024-06-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-15 again repetition 3', () => {
  const actual = nextReview('2024-06-15', 'again', 3);
  assert.equal(actual.date, '2024-06-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-15 again repetition 8', () => {
  const actual = nextReview('2024-06-15', 'again', 8);
  assert.equal(actual.date, '2024-06-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-15 hard repetition 0', () => {
  const actual = nextReview('2024-06-15', 'hard', 0);
  assert.equal(actual.date, '2024-06-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-06-15 hard repetition 1', () => {
  const actual = nextReview('2024-06-15', 'hard', 1);
  assert.equal(actual.date, '2024-06-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-06-15 hard repetition 3', () => {
  const actual = nextReview('2024-06-15', 'hard', 3);
  assert.equal(actual.date, '2024-07-01');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-06-15 hard repetition 8', () => {
  const actual = nextReview('2024-06-15', 'hard', 8);
  assert.equal(actual.date, '2024-12-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-06-15 good repetition 0', () => {
  const actual = nextReview('2024-06-15', 'good', 0);
  assert.equal(actual.date, '2024-06-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-06-15 good repetition 1', () => {
  const actual = nextReview('2024-06-15', 'good', 1);
  assert.equal(actual.date, '2024-06-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-06-15 good repetition 3', () => {
  const actual = nextReview('2024-06-15', 'good', 3);
  assert.equal(actual.date, '2024-07-17');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-06-15 good repetition 8', () => {
  const actual = nextReview('2024-06-15', 'good', 8);
  assert.equal(actual.date, '2024-12-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-06-15 easy repetition 0', () => {
  const actual = nextReview('2024-06-15', 'easy', 0);
  assert.equal(actual.date, '2024-06-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-06-15 easy repetition 1', () => {
  const actual = nextReview('2024-06-15', 'easy', 1);
  assert.equal(actual.date, '2024-06-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-06-15 easy repetition 3', () => {
  const actual = nextReview('2024-06-15', 'easy', 3);
  assert.equal(actual.date, '2024-08-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-06-15 easy repetition 8', () => {
  const actual = nextReview('2024-06-15', 'easy', 8);
  assert.equal(actual.date, '2024-12-12');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-06-28 again repetition 0', () => {
  const actual = nextReview('2024-06-28', 'again', 0);
  assert.equal(actual.date, '2024-06-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-28 again repetition 1', () => {
  const actual = nextReview('2024-06-28', 'again', 1);
  assert.equal(actual.date, '2024-06-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-28 again repetition 3', () => {
  const actual = nextReview('2024-06-28', 'again', 3);
  assert.equal(actual.date, '2024-06-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-28 again repetition 8', () => {
  const actual = nextReview('2024-06-28', 'again', 8);
  assert.equal(actual.date, '2024-06-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-06-28 hard repetition 0', () => {
  const actual = nextReview('2024-06-28', 'hard', 0);
  assert.equal(actual.date, '2024-06-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-06-28 hard repetition 1', () => {
  const actual = nextReview('2024-06-28', 'hard', 1);
  assert.equal(actual.date, '2024-07-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-06-28 hard repetition 3', () => {
  const actual = nextReview('2024-06-28', 'hard', 3);
  assert.equal(actual.date, '2024-07-14');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-06-28 hard repetition 8', () => {
  const actual = nextReview('2024-06-28', 'hard', 8);
  assert.equal(actual.date, '2024-12-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-06-28 good repetition 0', () => {
  const actual = nextReview('2024-06-28', 'good', 0);
  assert.equal(actual.date, '2024-07-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-06-28 good repetition 1', () => {
  const actual = nextReview('2024-06-28', 'good', 1);
  assert.equal(actual.date, '2024-07-06');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-06-28 good repetition 3', () => {
  const actual = nextReview('2024-06-28', 'good', 3);
  assert.equal(actual.date, '2024-07-30');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-06-28 good repetition 8', () => {
  const actual = nextReview('2024-06-28', 'good', 8);
  assert.equal(actual.date, '2024-12-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-06-28 easy repetition 0', () => {
  const actual = nextReview('2024-06-28', 'easy', 0);
  assert.equal(actual.date, '2024-07-05');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-06-28 easy repetition 1', () => {
  const actual = nextReview('2024-06-28', 'easy', 1);
  assert.equal(actual.date, '2024-07-12');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-06-28 easy repetition 3', () => {
  const actual = nextReview('2024-06-28', 'easy', 3);
  assert.equal(actual.date, '2024-08-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-06-28 easy repetition 8', () => {
  const actual = nextReview('2024-06-28', 'easy', 8);
  assert.equal(actual.date, '2024-12-25');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-07-01 again repetition 0', () => {
  const actual = nextReview('2024-07-01', 'again', 0);
  assert.equal(actual.date, '2024-07-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-01 again repetition 1', () => {
  const actual = nextReview('2024-07-01', 'again', 1);
  assert.equal(actual.date, '2024-07-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-01 again repetition 3', () => {
  const actual = nextReview('2024-07-01', 'again', 3);
  assert.equal(actual.date, '2024-07-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-01 again repetition 8', () => {
  const actual = nextReview('2024-07-01', 'again', 8);
  assert.equal(actual.date, '2024-07-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-01 hard repetition 0', () => {
  const actual = nextReview('2024-07-01', 'hard', 0);
  assert.equal(actual.date, '2024-07-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-07-01 hard repetition 1', () => {
  const actual = nextReview('2024-07-01', 'hard', 1);
  assert.equal(actual.date, '2024-07-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-07-01 hard repetition 3', () => {
  const actual = nextReview('2024-07-01', 'hard', 3);
  assert.equal(actual.date, '2024-07-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-07-01 hard repetition 8', () => {
  const actual = nextReview('2024-07-01', 'hard', 8);
  assert.equal(actual.date, '2024-12-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-07-01 good repetition 0', () => {
  const actual = nextReview('2024-07-01', 'good', 0);
  assert.equal(actual.date, '2024-07-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-07-01 good repetition 1', () => {
  const actual = nextReview('2024-07-01', 'good', 1);
  assert.equal(actual.date, '2024-07-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-07-01 good repetition 3', () => {
  const actual = nextReview('2024-07-01', 'good', 3);
  assert.equal(actual.date, '2024-08-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-07-01 good repetition 8', () => {
  const actual = nextReview('2024-07-01', 'good', 8);
  assert.equal(actual.date, '2024-12-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-07-01 easy repetition 0', () => {
  const actual = nextReview('2024-07-01', 'easy', 0);
  assert.equal(actual.date, '2024-07-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-07-01 easy repetition 1', () => {
  const actual = nextReview('2024-07-01', 'easy', 1);
  assert.equal(actual.date, '2024-07-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-07-01 easy repetition 3', () => {
  const actual = nextReview('2024-07-01', 'easy', 3);
  assert.equal(actual.date, '2024-08-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-07-01 easy repetition 8', () => {
  const actual = nextReview('2024-07-01', 'easy', 8);
  assert.equal(actual.date, '2024-12-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-07-15 again repetition 0', () => {
  const actual = nextReview('2024-07-15', 'again', 0);
  assert.equal(actual.date, '2024-07-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-15 again repetition 1', () => {
  const actual = nextReview('2024-07-15', 'again', 1);
  assert.equal(actual.date, '2024-07-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-15 again repetition 3', () => {
  const actual = nextReview('2024-07-15', 'again', 3);
  assert.equal(actual.date, '2024-07-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-15 again repetition 8', () => {
  const actual = nextReview('2024-07-15', 'again', 8);
  assert.equal(actual.date, '2024-07-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-15 hard repetition 0', () => {
  const actual = nextReview('2024-07-15', 'hard', 0);
  assert.equal(actual.date, '2024-07-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-07-15 hard repetition 1', () => {
  const actual = nextReview('2024-07-15', 'hard', 1);
  assert.equal(actual.date, '2024-07-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-07-15 hard repetition 3', () => {
  const actual = nextReview('2024-07-15', 'hard', 3);
  assert.equal(actual.date, '2024-07-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-07-15 hard repetition 8', () => {
  const actual = nextReview('2024-07-15', 'hard', 8);
  assert.equal(actual.date, '2025-01-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-07-15 good repetition 0', () => {
  const actual = nextReview('2024-07-15', 'good', 0);
  assert.equal(actual.date, '2024-07-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-07-15 good repetition 1', () => {
  const actual = nextReview('2024-07-15', 'good', 1);
  assert.equal(actual.date, '2024-07-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-07-15 good repetition 3', () => {
  const actual = nextReview('2024-07-15', 'good', 3);
  assert.equal(actual.date, '2024-08-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-07-15 good repetition 8', () => {
  const actual = nextReview('2024-07-15', 'good', 8);
  assert.equal(actual.date, '2025-01-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-07-15 easy repetition 0', () => {
  const actual = nextReview('2024-07-15', 'easy', 0);
  assert.equal(actual.date, '2024-07-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-07-15 easy repetition 1', () => {
  const actual = nextReview('2024-07-15', 'easy', 1);
  assert.equal(actual.date, '2024-07-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-07-15 easy repetition 3', () => {
  const actual = nextReview('2024-07-15', 'easy', 3);
  assert.equal(actual.date, '2024-09-09');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-07-15 easy repetition 8', () => {
  const actual = nextReview('2024-07-15', 'easy', 8);
  assert.equal(actual.date, '2025-01-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-07-28 again repetition 0', () => {
  const actual = nextReview('2024-07-28', 'again', 0);
  assert.equal(actual.date, '2024-07-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-28 again repetition 1', () => {
  const actual = nextReview('2024-07-28', 'again', 1);
  assert.equal(actual.date, '2024-07-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-28 again repetition 3', () => {
  const actual = nextReview('2024-07-28', 'again', 3);
  assert.equal(actual.date, '2024-07-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-28 again repetition 8', () => {
  const actual = nextReview('2024-07-28', 'again', 8);
  assert.equal(actual.date, '2024-07-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-07-28 hard repetition 0', () => {
  const actual = nextReview('2024-07-28', 'hard', 0);
  assert.equal(actual.date, '2024-07-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-07-28 hard repetition 1', () => {
  const actual = nextReview('2024-07-28', 'hard', 1);
  assert.equal(actual.date, '2024-08-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-07-28 hard repetition 3', () => {
  const actual = nextReview('2024-07-28', 'hard', 3);
  assert.equal(actual.date, '2024-08-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-07-28 hard repetition 8', () => {
  const actual = nextReview('2024-07-28', 'hard', 8);
  assert.equal(actual.date, '2025-01-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-07-28 good repetition 0', () => {
  const actual = nextReview('2024-07-28', 'good', 0);
  assert.equal(actual.date, '2024-08-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-07-28 good repetition 1', () => {
  const actual = nextReview('2024-07-28', 'good', 1);
  assert.equal(actual.date, '2024-08-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-07-28 good repetition 3', () => {
  const actual = nextReview('2024-07-28', 'good', 3);
  assert.equal(actual.date, '2024-08-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-07-28 good repetition 8', () => {
  const actual = nextReview('2024-07-28', 'good', 8);
  assert.equal(actual.date, '2025-01-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-07-28 easy repetition 0', () => {
  const actual = nextReview('2024-07-28', 'easy', 0);
  assert.equal(actual.date, '2024-08-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-07-28 easy repetition 1', () => {
  const actual = nextReview('2024-07-28', 'easy', 1);
  assert.equal(actual.date, '2024-08-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-07-28 easy repetition 3', () => {
  const actual = nextReview('2024-07-28', 'easy', 3);
  assert.equal(actual.date, '2024-09-22');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-07-28 easy repetition 8', () => {
  const actual = nextReview('2024-07-28', 'easy', 8);
  assert.equal(actual.date, '2025-01-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-08-01 again repetition 0', () => {
  const actual = nextReview('2024-08-01', 'again', 0);
  assert.equal(actual.date, '2024-08-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-01 again repetition 1', () => {
  const actual = nextReview('2024-08-01', 'again', 1);
  assert.equal(actual.date, '2024-08-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-01 again repetition 3', () => {
  const actual = nextReview('2024-08-01', 'again', 3);
  assert.equal(actual.date, '2024-08-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-01 again repetition 8', () => {
  const actual = nextReview('2024-08-01', 'again', 8);
  assert.equal(actual.date, '2024-08-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-01 hard repetition 0', () => {
  const actual = nextReview('2024-08-01', 'hard', 0);
  assert.equal(actual.date, '2024-08-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-08-01 hard repetition 1', () => {
  const actual = nextReview('2024-08-01', 'hard', 1);
  assert.equal(actual.date, '2024-08-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-08-01 hard repetition 3', () => {
  const actual = nextReview('2024-08-01', 'hard', 3);
  assert.equal(actual.date, '2024-08-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-08-01 hard repetition 8', () => {
  const actual = nextReview('2024-08-01', 'hard', 8);
  assert.equal(actual.date, '2025-01-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-08-01 good repetition 0', () => {
  const actual = nextReview('2024-08-01', 'good', 0);
  assert.equal(actual.date, '2024-08-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-08-01 good repetition 1', () => {
  const actual = nextReview('2024-08-01', 'good', 1);
  assert.equal(actual.date, '2024-08-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-08-01 good repetition 3', () => {
  const actual = nextReview('2024-08-01', 'good', 3);
  assert.equal(actual.date, '2024-09-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-08-01 good repetition 8', () => {
  const actual = nextReview('2024-08-01', 'good', 8);
  assert.equal(actual.date, '2025-01-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-08-01 easy repetition 0', () => {
  const actual = nextReview('2024-08-01', 'easy', 0);
  assert.equal(actual.date, '2024-08-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-08-01 easy repetition 1', () => {
  const actual = nextReview('2024-08-01', 'easy', 1);
  assert.equal(actual.date, '2024-08-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-08-01 easy repetition 3', () => {
  const actual = nextReview('2024-08-01', 'easy', 3);
  assert.equal(actual.date, '2024-09-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-08-01 easy repetition 8', () => {
  const actual = nextReview('2024-08-01', 'easy', 8);
  assert.equal(actual.date, '2025-01-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-08-15 again repetition 0', () => {
  const actual = nextReview('2024-08-15', 'again', 0);
  assert.equal(actual.date, '2024-08-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-15 again repetition 1', () => {
  const actual = nextReview('2024-08-15', 'again', 1);
  assert.equal(actual.date, '2024-08-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-15 again repetition 3', () => {
  const actual = nextReview('2024-08-15', 'again', 3);
  assert.equal(actual.date, '2024-08-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-15 again repetition 8', () => {
  const actual = nextReview('2024-08-15', 'again', 8);
  assert.equal(actual.date, '2024-08-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-15 hard repetition 0', () => {
  const actual = nextReview('2024-08-15', 'hard', 0);
  assert.equal(actual.date, '2024-08-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-08-15 hard repetition 1', () => {
  const actual = nextReview('2024-08-15', 'hard', 1);
  assert.equal(actual.date, '2024-08-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-08-15 hard repetition 3', () => {
  const actual = nextReview('2024-08-15', 'hard', 3);
  assert.equal(actual.date, '2024-08-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-08-15 hard repetition 8', () => {
  const actual = nextReview('2024-08-15', 'hard', 8);
  assert.equal(actual.date, '2025-02-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-08-15 good repetition 0', () => {
  const actual = nextReview('2024-08-15', 'good', 0);
  assert.equal(actual.date, '2024-08-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-08-15 good repetition 1', () => {
  const actual = nextReview('2024-08-15', 'good', 1);
  assert.equal(actual.date, '2024-08-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-08-15 good repetition 3', () => {
  const actual = nextReview('2024-08-15', 'good', 3);
  assert.equal(actual.date, '2024-09-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-08-15 good repetition 8', () => {
  const actual = nextReview('2024-08-15', 'good', 8);
  assert.equal(actual.date, '2025-02-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-08-15 easy repetition 0', () => {
  const actual = nextReview('2024-08-15', 'easy', 0);
  assert.equal(actual.date, '2024-08-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-08-15 easy repetition 1', () => {
  const actual = nextReview('2024-08-15', 'easy', 1);
  assert.equal(actual.date, '2024-08-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-08-15 easy repetition 3', () => {
  const actual = nextReview('2024-08-15', 'easy', 3);
  assert.equal(actual.date, '2024-10-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-08-15 easy repetition 8', () => {
  const actual = nextReview('2024-08-15', 'easy', 8);
  assert.equal(actual.date, '2025-02-11');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-08-28 again repetition 0', () => {
  const actual = nextReview('2024-08-28', 'again', 0);
  assert.equal(actual.date, '2024-08-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-28 again repetition 1', () => {
  const actual = nextReview('2024-08-28', 'again', 1);
  assert.equal(actual.date, '2024-08-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-28 again repetition 3', () => {
  const actual = nextReview('2024-08-28', 'again', 3);
  assert.equal(actual.date, '2024-08-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-28 again repetition 8', () => {
  const actual = nextReview('2024-08-28', 'again', 8);
  assert.equal(actual.date, '2024-08-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-08-28 hard repetition 0', () => {
  const actual = nextReview('2024-08-28', 'hard', 0);
  assert.equal(actual.date, '2024-08-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-08-28 hard repetition 1', () => {
  const actual = nextReview('2024-08-28', 'hard', 1);
  assert.equal(actual.date, '2024-09-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-08-28 hard repetition 3', () => {
  const actual = nextReview('2024-08-28', 'hard', 3);
  assert.equal(actual.date, '2024-09-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-08-28 hard repetition 8', () => {
  const actual = nextReview('2024-08-28', 'hard', 8);
  assert.equal(actual.date, '2025-02-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-08-28 good repetition 0', () => {
  const actual = nextReview('2024-08-28', 'good', 0);
  assert.equal(actual.date, '2024-09-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-08-28 good repetition 1', () => {
  const actual = nextReview('2024-08-28', 'good', 1);
  assert.equal(actual.date, '2024-09-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-08-28 good repetition 3', () => {
  const actual = nextReview('2024-08-28', 'good', 3);
  assert.equal(actual.date, '2024-09-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-08-28 good repetition 8', () => {
  const actual = nextReview('2024-08-28', 'good', 8);
  assert.equal(actual.date, '2025-02-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-08-28 easy repetition 0', () => {
  const actual = nextReview('2024-08-28', 'easy', 0);
  assert.equal(actual.date, '2024-09-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-08-28 easy repetition 1', () => {
  const actual = nextReview('2024-08-28', 'easy', 1);
  assert.equal(actual.date, '2024-09-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-08-28 easy repetition 3', () => {
  const actual = nextReview('2024-08-28', 'easy', 3);
  assert.equal(actual.date, '2024-10-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-08-28 easy repetition 8', () => {
  const actual = nextReview('2024-08-28', 'easy', 8);
  assert.equal(actual.date, '2025-02-24');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-09-01 again repetition 0', () => {
  const actual = nextReview('2024-09-01', 'again', 0);
  assert.equal(actual.date, '2024-09-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-01 again repetition 1', () => {
  const actual = nextReview('2024-09-01', 'again', 1);
  assert.equal(actual.date, '2024-09-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-01 again repetition 3', () => {
  const actual = nextReview('2024-09-01', 'again', 3);
  assert.equal(actual.date, '2024-09-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-01 again repetition 8', () => {
  const actual = nextReview('2024-09-01', 'again', 8);
  assert.equal(actual.date, '2024-09-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-01 hard repetition 0', () => {
  const actual = nextReview('2024-09-01', 'hard', 0);
  assert.equal(actual.date, '2024-09-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-09-01 hard repetition 1', () => {
  const actual = nextReview('2024-09-01', 'hard', 1);
  assert.equal(actual.date, '2024-09-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-09-01 hard repetition 3', () => {
  const actual = nextReview('2024-09-01', 'hard', 3);
  assert.equal(actual.date, '2024-09-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-09-01 hard repetition 8', () => {
  const actual = nextReview('2024-09-01', 'hard', 8);
  assert.equal(actual.date, '2025-02-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-09-01 good repetition 0', () => {
  const actual = nextReview('2024-09-01', 'good', 0);
  assert.equal(actual.date, '2024-09-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-09-01 good repetition 1', () => {
  const actual = nextReview('2024-09-01', 'good', 1);
  assert.equal(actual.date, '2024-09-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-09-01 good repetition 3', () => {
  const actual = nextReview('2024-09-01', 'good', 3);
  assert.equal(actual.date, '2024-10-03');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-09-01 good repetition 8', () => {
  const actual = nextReview('2024-09-01', 'good', 8);
  assert.equal(actual.date, '2025-02-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-09-01 easy repetition 0', () => {
  const actual = nextReview('2024-09-01', 'easy', 0);
  assert.equal(actual.date, '2024-09-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-09-01 easy repetition 1', () => {
  const actual = nextReview('2024-09-01', 'easy', 1);
  assert.equal(actual.date, '2024-09-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-09-01 easy repetition 3', () => {
  const actual = nextReview('2024-09-01', 'easy', 3);
  assert.equal(actual.date, '2024-10-27');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-09-01 easy repetition 8', () => {
  const actual = nextReview('2024-09-01', 'easy', 8);
  assert.equal(actual.date, '2025-02-28');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-09-15 again repetition 0', () => {
  const actual = nextReview('2024-09-15', 'again', 0);
  assert.equal(actual.date, '2024-09-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-15 again repetition 1', () => {
  const actual = nextReview('2024-09-15', 'again', 1);
  assert.equal(actual.date, '2024-09-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-15 again repetition 3', () => {
  const actual = nextReview('2024-09-15', 'again', 3);
  assert.equal(actual.date, '2024-09-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-15 again repetition 8', () => {
  const actual = nextReview('2024-09-15', 'again', 8);
  assert.equal(actual.date, '2024-09-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-15 hard repetition 0', () => {
  const actual = nextReview('2024-09-15', 'hard', 0);
  assert.equal(actual.date, '2024-09-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-09-15 hard repetition 1', () => {
  const actual = nextReview('2024-09-15', 'hard', 1);
  assert.equal(actual.date, '2024-09-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-09-15 hard repetition 3', () => {
  const actual = nextReview('2024-09-15', 'hard', 3);
  assert.equal(actual.date, '2024-10-01');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-09-15 hard repetition 8', () => {
  const actual = nextReview('2024-09-15', 'hard', 8);
  assert.equal(actual.date, '2025-03-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-09-15 good repetition 0', () => {
  const actual = nextReview('2024-09-15', 'good', 0);
  assert.equal(actual.date, '2024-09-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-09-15 good repetition 1', () => {
  const actual = nextReview('2024-09-15', 'good', 1);
  assert.equal(actual.date, '2024-09-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-09-15 good repetition 3', () => {
  const actual = nextReview('2024-09-15', 'good', 3);
  assert.equal(actual.date, '2024-10-17');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-09-15 good repetition 8', () => {
  const actual = nextReview('2024-09-15', 'good', 8);
  assert.equal(actual.date, '2025-03-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-09-15 easy repetition 0', () => {
  const actual = nextReview('2024-09-15', 'easy', 0);
  assert.equal(actual.date, '2024-09-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-09-15 easy repetition 1', () => {
  const actual = nextReview('2024-09-15', 'easy', 1);
  assert.equal(actual.date, '2024-09-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-09-15 easy repetition 3', () => {
  const actual = nextReview('2024-09-15', 'easy', 3);
  assert.equal(actual.date, '2024-11-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-09-15 easy repetition 8', () => {
  const actual = nextReview('2024-09-15', 'easy', 8);
  assert.equal(actual.date, '2025-03-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-09-28 again repetition 0', () => {
  const actual = nextReview('2024-09-28', 'again', 0);
  assert.equal(actual.date, '2024-09-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-28 again repetition 1', () => {
  const actual = nextReview('2024-09-28', 'again', 1);
  assert.equal(actual.date, '2024-09-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-28 again repetition 3', () => {
  const actual = nextReview('2024-09-28', 'again', 3);
  assert.equal(actual.date, '2024-09-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-28 again repetition 8', () => {
  const actual = nextReview('2024-09-28', 'again', 8);
  assert.equal(actual.date, '2024-09-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-09-28 hard repetition 0', () => {
  const actual = nextReview('2024-09-28', 'hard', 0);
  assert.equal(actual.date, '2024-09-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-09-28 hard repetition 1', () => {
  const actual = nextReview('2024-09-28', 'hard', 1);
  assert.equal(actual.date, '2024-10-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-09-28 hard repetition 3', () => {
  const actual = nextReview('2024-09-28', 'hard', 3);
  assert.equal(actual.date, '2024-10-14');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-09-28 hard repetition 8', () => {
  const actual = nextReview('2024-09-28', 'hard', 8);
  assert.equal(actual.date, '2025-03-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-09-28 good repetition 0', () => {
  const actual = nextReview('2024-09-28', 'good', 0);
  assert.equal(actual.date, '2024-10-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-09-28 good repetition 1', () => {
  const actual = nextReview('2024-09-28', 'good', 1);
  assert.equal(actual.date, '2024-10-06');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-09-28 good repetition 3', () => {
  const actual = nextReview('2024-09-28', 'good', 3);
  assert.equal(actual.date, '2024-10-30');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-09-28 good repetition 8', () => {
  const actual = nextReview('2024-09-28', 'good', 8);
  assert.equal(actual.date, '2025-03-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-09-28 easy repetition 0', () => {
  const actual = nextReview('2024-09-28', 'easy', 0);
  assert.equal(actual.date, '2024-10-05');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-09-28 easy repetition 1', () => {
  const actual = nextReview('2024-09-28', 'easy', 1);
  assert.equal(actual.date, '2024-10-12');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-09-28 easy repetition 3', () => {
  const actual = nextReview('2024-09-28', 'easy', 3);
  assert.equal(actual.date, '2024-11-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-09-28 easy repetition 8', () => {
  const actual = nextReview('2024-09-28', 'easy', 8);
  assert.equal(actual.date, '2025-03-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-10-01 again repetition 0', () => {
  const actual = nextReview('2024-10-01', 'again', 0);
  assert.equal(actual.date, '2024-10-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-01 again repetition 1', () => {
  const actual = nextReview('2024-10-01', 'again', 1);
  assert.equal(actual.date, '2024-10-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-01 again repetition 3', () => {
  const actual = nextReview('2024-10-01', 'again', 3);
  assert.equal(actual.date, '2024-10-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-01 again repetition 8', () => {
  const actual = nextReview('2024-10-01', 'again', 8);
  assert.equal(actual.date, '2024-10-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-01 hard repetition 0', () => {
  const actual = nextReview('2024-10-01', 'hard', 0);
  assert.equal(actual.date, '2024-10-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-10-01 hard repetition 1', () => {
  const actual = nextReview('2024-10-01', 'hard', 1);
  assert.equal(actual.date, '2024-10-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-10-01 hard repetition 3', () => {
  const actual = nextReview('2024-10-01', 'hard', 3);
  assert.equal(actual.date, '2024-10-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-10-01 hard repetition 8', () => {
  const actual = nextReview('2024-10-01', 'hard', 8);
  assert.equal(actual.date, '2025-03-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-10-01 good repetition 0', () => {
  const actual = nextReview('2024-10-01', 'good', 0);
  assert.equal(actual.date, '2024-10-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-10-01 good repetition 1', () => {
  const actual = nextReview('2024-10-01', 'good', 1);
  assert.equal(actual.date, '2024-10-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-10-01 good repetition 3', () => {
  const actual = nextReview('2024-10-01', 'good', 3);
  assert.equal(actual.date, '2024-11-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-10-01 good repetition 8', () => {
  const actual = nextReview('2024-10-01', 'good', 8);
  assert.equal(actual.date, '2025-03-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-10-01 easy repetition 0', () => {
  const actual = nextReview('2024-10-01', 'easy', 0);
  assert.equal(actual.date, '2024-10-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-10-01 easy repetition 1', () => {
  const actual = nextReview('2024-10-01', 'easy', 1);
  assert.equal(actual.date, '2024-10-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-10-01 easy repetition 3', () => {
  const actual = nextReview('2024-10-01', 'easy', 3);
  assert.equal(actual.date, '2024-11-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-10-01 easy repetition 8', () => {
  const actual = nextReview('2024-10-01', 'easy', 8);
  assert.equal(actual.date, '2025-03-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-10-15 again repetition 0', () => {
  const actual = nextReview('2024-10-15', 'again', 0);
  assert.equal(actual.date, '2024-10-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-15 again repetition 1', () => {
  const actual = nextReview('2024-10-15', 'again', 1);
  assert.equal(actual.date, '2024-10-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-15 again repetition 3', () => {
  const actual = nextReview('2024-10-15', 'again', 3);
  assert.equal(actual.date, '2024-10-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-15 again repetition 8', () => {
  const actual = nextReview('2024-10-15', 'again', 8);
  assert.equal(actual.date, '2024-10-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-15 hard repetition 0', () => {
  const actual = nextReview('2024-10-15', 'hard', 0);
  assert.equal(actual.date, '2024-10-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-10-15 hard repetition 1', () => {
  const actual = nextReview('2024-10-15', 'hard', 1);
  assert.equal(actual.date, '2024-10-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-10-15 hard repetition 3', () => {
  const actual = nextReview('2024-10-15', 'hard', 3);
  assert.equal(actual.date, '2024-10-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-10-15 hard repetition 8', () => {
  const actual = nextReview('2024-10-15', 'hard', 8);
  assert.equal(actual.date, '2025-04-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-10-15 good repetition 0', () => {
  const actual = nextReview('2024-10-15', 'good', 0);
  assert.equal(actual.date, '2024-10-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-10-15 good repetition 1', () => {
  const actual = nextReview('2024-10-15', 'good', 1);
  assert.equal(actual.date, '2024-10-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-10-15 good repetition 3', () => {
  const actual = nextReview('2024-10-15', 'good', 3);
  assert.equal(actual.date, '2024-11-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-10-15 good repetition 8', () => {
  const actual = nextReview('2024-10-15', 'good', 8);
  assert.equal(actual.date, '2025-04-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-10-15 easy repetition 0', () => {
  const actual = nextReview('2024-10-15', 'easy', 0);
  assert.equal(actual.date, '2024-10-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-10-15 easy repetition 1', () => {
  const actual = nextReview('2024-10-15', 'easy', 1);
  assert.equal(actual.date, '2024-10-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-10-15 easy repetition 3', () => {
  const actual = nextReview('2024-10-15', 'easy', 3);
  assert.equal(actual.date, '2024-12-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-10-15 easy repetition 8', () => {
  const actual = nextReview('2024-10-15', 'easy', 8);
  assert.equal(actual.date, '2025-04-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-10-28 again repetition 0', () => {
  const actual = nextReview('2024-10-28', 'again', 0);
  assert.equal(actual.date, '2024-10-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-28 again repetition 1', () => {
  const actual = nextReview('2024-10-28', 'again', 1);
  assert.equal(actual.date, '2024-10-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-28 again repetition 3', () => {
  const actual = nextReview('2024-10-28', 'again', 3);
  assert.equal(actual.date, '2024-10-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-28 again repetition 8', () => {
  const actual = nextReview('2024-10-28', 'again', 8);
  assert.equal(actual.date, '2024-10-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-10-28 hard repetition 0', () => {
  const actual = nextReview('2024-10-28', 'hard', 0);
  assert.equal(actual.date, '2024-10-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-10-28 hard repetition 1', () => {
  const actual = nextReview('2024-10-28', 'hard', 1);
  assert.equal(actual.date, '2024-11-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-10-28 hard repetition 3', () => {
  const actual = nextReview('2024-10-28', 'hard', 3);
  assert.equal(actual.date, '2024-11-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-10-28 hard repetition 8', () => {
  const actual = nextReview('2024-10-28', 'hard', 8);
  assert.equal(actual.date, '2025-04-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-10-28 good repetition 0', () => {
  const actual = nextReview('2024-10-28', 'good', 0);
  assert.equal(actual.date, '2024-11-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-10-28 good repetition 1', () => {
  const actual = nextReview('2024-10-28', 'good', 1);
  assert.equal(actual.date, '2024-11-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-10-28 good repetition 3', () => {
  const actual = nextReview('2024-10-28', 'good', 3);
  assert.equal(actual.date, '2024-11-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-10-28 good repetition 8', () => {
  const actual = nextReview('2024-10-28', 'good', 8);
  assert.equal(actual.date, '2025-04-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-10-28 easy repetition 0', () => {
  const actual = nextReview('2024-10-28', 'easy', 0);
  assert.equal(actual.date, '2024-11-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-10-28 easy repetition 1', () => {
  const actual = nextReview('2024-10-28', 'easy', 1);
  assert.equal(actual.date, '2024-11-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-10-28 easy repetition 3', () => {
  const actual = nextReview('2024-10-28', 'easy', 3);
  assert.equal(actual.date, '2024-12-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-10-28 easy repetition 8', () => {
  const actual = nextReview('2024-10-28', 'easy', 8);
  assert.equal(actual.date, '2025-04-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-11-01 again repetition 0', () => {
  const actual = nextReview('2024-11-01', 'again', 0);
  assert.equal(actual.date, '2024-11-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-01 again repetition 1', () => {
  const actual = nextReview('2024-11-01', 'again', 1);
  assert.equal(actual.date, '2024-11-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-01 again repetition 3', () => {
  const actual = nextReview('2024-11-01', 'again', 3);
  assert.equal(actual.date, '2024-11-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-01 again repetition 8', () => {
  const actual = nextReview('2024-11-01', 'again', 8);
  assert.equal(actual.date, '2024-11-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-01 hard repetition 0', () => {
  const actual = nextReview('2024-11-01', 'hard', 0);
  assert.equal(actual.date, '2024-11-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-11-01 hard repetition 1', () => {
  const actual = nextReview('2024-11-01', 'hard', 1);
  assert.equal(actual.date, '2024-11-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-11-01 hard repetition 3', () => {
  const actual = nextReview('2024-11-01', 'hard', 3);
  assert.equal(actual.date, '2024-11-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-11-01 hard repetition 8', () => {
  const actual = nextReview('2024-11-01', 'hard', 8);
  assert.equal(actual.date, '2025-04-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-11-01 good repetition 0', () => {
  const actual = nextReview('2024-11-01', 'good', 0);
  assert.equal(actual.date, '2024-11-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-11-01 good repetition 1', () => {
  const actual = nextReview('2024-11-01', 'good', 1);
  assert.equal(actual.date, '2024-11-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-11-01 good repetition 3', () => {
  const actual = nextReview('2024-11-01', 'good', 3);
  assert.equal(actual.date, '2024-12-03');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-11-01 good repetition 8', () => {
  const actual = nextReview('2024-11-01', 'good', 8);
  assert.equal(actual.date, '2025-04-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-11-01 easy repetition 0', () => {
  const actual = nextReview('2024-11-01', 'easy', 0);
  assert.equal(actual.date, '2024-11-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-11-01 easy repetition 1', () => {
  const actual = nextReview('2024-11-01', 'easy', 1);
  assert.equal(actual.date, '2024-11-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-11-01 easy repetition 3', () => {
  const actual = nextReview('2024-11-01', 'easy', 3);
  assert.equal(actual.date, '2024-12-27');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-11-01 easy repetition 8', () => {
  const actual = nextReview('2024-11-01', 'easy', 8);
  assert.equal(actual.date, '2025-04-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-11-15 again repetition 0', () => {
  const actual = nextReview('2024-11-15', 'again', 0);
  assert.equal(actual.date, '2024-11-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-15 again repetition 1', () => {
  const actual = nextReview('2024-11-15', 'again', 1);
  assert.equal(actual.date, '2024-11-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-15 again repetition 3', () => {
  const actual = nextReview('2024-11-15', 'again', 3);
  assert.equal(actual.date, '2024-11-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-15 again repetition 8', () => {
  const actual = nextReview('2024-11-15', 'again', 8);
  assert.equal(actual.date, '2024-11-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-15 hard repetition 0', () => {
  const actual = nextReview('2024-11-15', 'hard', 0);
  assert.equal(actual.date, '2024-11-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-11-15 hard repetition 1', () => {
  const actual = nextReview('2024-11-15', 'hard', 1);
  assert.equal(actual.date, '2024-11-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-11-15 hard repetition 3', () => {
  const actual = nextReview('2024-11-15', 'hard', 3);
  assert.equal(actual.date, '2024-12-01');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-11-15 hard repetition 8', () => {
  const actual = nextReview('2024-11-15', 'hard', 8);
  assert.equal(actual.date, '2025-05-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-11-15 good repetition 0', () => {
  const actual = nextReview('2024-11-15', 'good', 0);
  assert.equal(actual.date, '2024-11-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-11-15 good repetition 1', () => {
  const actual = nextReview('2024-11-15', 'good', 1);
  assert.equal(actual.date, '2024-11-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-11-15 good repetition 3', () => {
  const actual = nextReview('2024-11-15', 'good', 3);
  assert.equal(actual.date, '2024-12-17');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-11-15 good repetition 8', () => {
  const actual = nextReview('2024-11-15', 'good', 8);
  assert.equal(actual.date, '2025-05-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-11-15 easy repetition 0', () => {
  const actual = nextReview('2024-11-15', 'easy', 0);
  assert.equal(actual.date, '2024-11-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-11-15 easy repetition 1', () => {
  const actual = nextReview('2024-11-15', 'easy', 1);
  assert.equal(actual.date, '2024-11-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-11-15 easy repetition 3', () => {
  const actual = nextReview('2024-11-15', 'easy', 3);
  assert.equal(actual.date, '2025-01-10');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-11-15 easy repetition 8', () => {
  const actual = nextReview('2024-11-15', 'easy', 8);
  assert.equal(actual.date, '2025-05-14');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-11-28 again repetition 0', () => {
  const actual = nextReview('2024-11-28', 'again', 0);
  assert.equal(actual.date, '2024-11-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-28 again repetition 1', () => {
  const actual = nextReview('2024-11-28', 'again', 1);
  assert.equal(actual.date, '2024-11-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-28 again repetition 3', () => {
  const actual = nextReview('2024-11-28', 'again', 3);
  assert.equal(actual.date, '2024-11-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-28 again repetition 8', () => {
  const actual = nextReview('2024-11-28', 'again', 8);
  assert.equal(actual.date, '2024-11-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-11-28 hard repetition 0', () => {
  const actual = nextReview('2024-11-28', 'hard', 0);
  assert.equal(actual.date, '2024-11-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-11-28 hard repetition 1', () => {
  const actual = nextReview('2024-11-28', 'hard', 1);
  assert.equal(actual.date, '2024-12-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-11-28 hard repetition 3', () => {
  const actual = nextReview('2024-11-28', 'hard', 3);
  assert.equal(actual.date, '2024-12-14');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-11-28 hard repetition 8', () => {
  const actual = nextReview('2024-11-28', 'hard', 8);
  assert.equal(actual.date, '2025-05-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-11-28 good repetition 0', () => {
  const actual = nextReview('2024-11-28', 'good', 0);
  assert.equal(actual.date, '2024-12-02');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-11-28 good repetition 1', () => {
  const actual = nextReview('2024-11-28', 'good', 1);
  assert.equal(actual.date, '2024-12-06');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-11-28 good repetition 3', () => {
  const actual = nextReview('2024-11-28', 'good', 3);
  assert.equal(actual.date, '2024-12-30');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-11-28 good repetition 8', () => {
  const actual = nextReview('2024-11-28', 'good', 8);
  assert.equal(actual.date, '2025-05-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-11-28 easy repetition 0', () => {
  const actual = nextReview('2024-11-28', 'easy', 0);
  assert.equal(actual.date, '2024-12-05');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-11-28 easy repetition 1', () => {
  const actual = nextReview('2024-11-28', 'easy', 1);
  assert.equal(actual.date, '2024-12-12');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-11-28 easy repetition 3', () => {
  const actual = nextReview('2024-11-28', 'easy', 3);
  assert.equal(actual.date, '2025-01-23');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-11-28 easy repetition 8', () => {
  const actual = nextReview('2024-11-28', 'easy', 8);
  assert.equal(actual.date, '2025-05-27');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-12-01 again repetition 0', () => {
  const actual = nextReview('2024-12-01', 'again', 0);
  assert.equal(actual.date, '2024-12-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-01 again repetition 1', () => {
  const actual = nextReview('2024-12-01', 'again', 1);
  assert.equal(actual.date, '2024-12-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-01 again repetition 3', () => {
  const actual = nextReview('2024-12-01', 'again', 3);
  assert.equal(actual.date, '2024-12-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-01 again repetition 8', () => {
  const actual = nextReview('2024-12-01', 'again', 8);
  assert.equal(actual.date, '2024-12-02');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-01 hard repetition 0', () => {
  const actual = nextReview('2024-12-01', 'hard', 0);
  assert.equal(actual.date, '2024-12-03');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-12-01 hard repetition 1', () => {
  const actual = nextReview('2024-12-01', 'hard', 1);
  assert.equal(actual.date, '2024-12-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-12-01 hard repetition 3', () => {
  const actual = nextReview('2024-12-01', 'hard', 3);
  assert.equal(actual.date, '2024-12-17');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-12-01 hard repetition 8', () => {
  const actual = nextReview('2024-12-01', 'hard', 8);
  assert.equal(actual.date, '2025-05-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-12-01 good repetition 0', () => {
  const actual = nextReview('2024-12-01', 'good', 0);
  assert.equal(actual.date, '2024-12-05');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-12-01 good repetition 1', () => {
  const actual = nextReview('2024-12-01', 'good', 1);
  assert.equal(actual.date, '2024-12-09');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-12-01 good repetition 3', () => {
  const actual = nextReview('2024-12-01', 'good', 3);
  assert.equal(actual.date, '2025-01-02');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-12-01 good repetition 8', () => {
  const actual = nextReview('2024-12-01', 'good', 8);
  assert.equal(actual.date, '2025-05-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-12-01 easy repetition 0', () => {
  const actual = nextReview('2024-12-01', 'easy', 0);
  assert.equal(actual.date, '2024-12-08');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-12-01 easy repetition 1', () => {
  const actual = nextReview('2024-12-01', 'easy', 1);
  assert.equal(actual.date, '2024-12-15');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-12-01 easy repetition 3', () => {
  const actual = nextReview('2024-12-01', 'easy', 3);
  assert.equal(actual.date, '2025-01-26');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-12-01 easy repetition 8', () => {
  const actual = nextReview('2024-12-01', 'easy', 8);
  assert.equal(actual.date, '2025-05-30');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-12-15 again repetition 0', () => {
  const actual = nextReview('2024-12-15', 'again', 0);
  assert.equal(actual.date, '2024-12-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-15 again repetition 1', () => {
  const actual = nextReview('2024-12-15', 'again', 1);
  assert.equal(actual.date, '2024-12-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-15 again repetition 3', () => {
  const actual = nextReview('2024-12-15', 'again', 3);
  assert.equal(actual.date, '2024-12-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-15 again repetition 8', () => {
  const actual = nextReview('2024-12-15', 'again', 8);
  assert.equal(actual.date, '2024-12-16');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-15 hard repetition 0', () => {
  const actual = nextReview('2024-12-15', 'hard', 0);
  assert.equal(actual.date, '2024-12-17');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-12-15 hard repetition 1', () => {
  const actual = nextReview('2024-12-15', 'hard', 1);
  assert.equal(actual.date, '2024-12-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-12-15 hard repetition 3', () => {
  const actual = nextReview('2024-12-15', 'hard', 3);
  assert.equal(actual.date, '2024-12-31');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-12-15 hard repetition 8', () => {
  const actual = nextReview('2024-12-15', 'hard', 8);
  assert.equal(actual.date, '2025-06-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-12-15 good repetition 0', () => {
  const actual = nextReview('2024-12-15', 'good', 0);
  assert.equal(actual.date, '2024-12-19');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-12-15 good repetition 1', () => {
  const actual = nextReview('2024-12-15', 'good', 1);
  assert.equal(actual.date, '2024-12-23');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-12-15 good repetition 3', () => {
  const actual = nextReview('2024-12-15', 'good', 3);
  assert.equal(actual.date, '2025-01-16');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-12-15 good repetition 8', () => {
  const actual = nextReview('2024-12-15', 'good', 8);
  assert.equal(actual.date, '2025-06-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-12-15 easy repetition 0', () => {
  const actual = nextReview('2024-12-15', 'easy', 0);
  assert.equal(actual.date, '2024-12-22');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-12-15 easy repetition 1', () => {
  const actual = nextReview('2024-12-15', 'easy', 1);
  assert.equal(actual.date, '2024-12-29');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-12-15 easy repetition 3', () => {
  const actual = nextReview('2024-12-15', 'easy', 3);
  assert.equal(actual.date, '2025-02-09');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-12-15 easy repetition 8', () => {
  const actual = nextReview('2024-12-15', 'easy', 8);
  assert.equal(actual.date, '2025-06-13');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-12-28 again repetition 0', () => {
  const actual = nextReview('2024-12-28', 'again', 0);
  assert.equal(actual.date, '2024-12-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-28 again repetition 1', () => {
  const actual = nextReview('2024-12-28', 'again', 1);
  assert.equal(actual.date, '2024-12-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-28 again repetition 3', () => {
  const actual = nextReview('2024-12-28', 'again', 3);
  assert.equal(actual.date, '2024-12-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-28 again repetition 8', () => {
  const actual = nextReview('2024-12-28', 'again', 8);
  assert.equal(actual.date, '2024-12-29');
  assert.equal(actual.interval, 1);
  assert.equal(actual.repetitions, 0);
});

test('2024-12-28 hard repetition 0', () => {
  const actual = nextReview('2024-12-28', 'hard', 0);
  assert.equal(actual.date, '2024-12-30');
  assert.equal(actual.interval, 2);
  assert.equal(actual.repetitions, 1);
});

test('2024-12-28 hard repetition 1', () => {
  const actual = nextReview('2024-12-28', 'hard', 1);
  assert.equal(actual.date, '2025-01-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 2);
});

test('2024-12-28 hard repetition 3', () => {
  const actual = nextReview('2024-12-28', 'hard', 3);
  assert.equal(actual.date, '2025-01-13');
  assert.equal(actual.interval, 16);
  assert.equal(actual.repetitions, 4);
});

test('2024-12-28 hard repetition 8', () => {
  const actual = nextReview('2024-12-28', 'hard', 8);
  assert.equal(actual.date, '2025-06-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-12-28 good repetition 0', () => {
  const actual = nextReview('2024-12-28', 'good', 0);
  assert.equal(actual.date, '2025-01-01');
  assert.equal(actual.interval, 4);
  assert.equal(actual.repetitions, 1);
});

test('2024-12-28 good repetition 1', () => {
  const actual = nextReview('2024-12-28', 'good', 1);
  assert.equal(actual.date, '2025-01-05');
  assert.equal(actual.interval, 8);
  assert.equal(actual.repetitions, 2);
});

test('2024-12-28 good repetition 3', () => {
  const actual = nextReview('2024-12-28', 'good', 3);
  assert.equal(actual.date, '2025-01-29');
  assert.equal(actual.interval, 32);
  assert.equal(actual.repetitions, 4);
});

test('2024-12-28 good repetition 8', () => {
  const actual = nextReview('2024-12-28', 'good', 8);
  assert.equal(actual.date, '2025-06-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});

test('2024-12-28 easy repetition 0', () => {
  const actual = nextReview('2024-12-28', 'easy', 0);
  assert.equal(actual.date, '2025-01-04');
  assert.equal(actual.interval, 7);
  assert.equal(actual.repetitions, 1);
});

test('2024-12-28 easy repetition 1', () => {
  const actual = nextReview('2024-12-28', 'easy', 1);
  assert.equal(actual.date, '2025-01-11');
  assert.equal(actual.interval, 14);
  assert.equal(actual.repetitions, 2);
});

test('2024-12-28 easy repetition 3', () => {
  const actual = nextReview('2024-12-28', 'easy', 3);
  assert.equal(actual.date, '2025-02-22');
  assert.equal(actual.interval, 56);
  assert.equal(actual.repetitions, 4);
});

test('2024-12-28 easy repetition 8', () => {
  const actual = nextReview('2024-12-28', 'easy', 8);
  assert.equal(actual.date, '2025-06-26');
  assert.equal(actual.interval, 180);
  assert.equal(actual.repetitions, 9);
});
