import test from 'node:test';
import assert from 'node:assert/strict';
import {summarizeWorkload} from '../src/utils/workload.js';

test('limit 240, tasks 0 and 0, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:0,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 0);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 240);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 0, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:0,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 0);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 240);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 10, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:10,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 10);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 230);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 10, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:10,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 0);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 240);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 25, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:25,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 25);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 215);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 25, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:25,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 0);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 240);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 50, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:50,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 50);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 190);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 50, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:50,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 0);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 240);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 75, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:75,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 75);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 165);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 75, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:75,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 0);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 240);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 100, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:100,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 100);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 140);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 100, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:100,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 0);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 240);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 150, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:150,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 150);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 90);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 0 and 150, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:0,completed:false},
    {date:'2026-12-11',minutes:150,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 0);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 240);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 0, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:0,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 5);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 235);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 0, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:0,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 5);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 235);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 10, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:10,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 15);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 225);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 10, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:10,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 5);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 235);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 25, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:25,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 30);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 210);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 25, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:25,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 5);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 235);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 50, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:50,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 55);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 185);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 50, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:50,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 5);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 235);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 75, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:75,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 80);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 160);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 75, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:75,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 5);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 235);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 100, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:100,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 105);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 135);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 100, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:100,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 5);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 235);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 150, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:150,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 155);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 85);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 5 and 150, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:5,completed:false},
    {date:'2026-12-11',minutes:150,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 5);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 235);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 0, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:0,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 15);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 225);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 0, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:0,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 15);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 225);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 10, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:10,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 25);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 215);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 10, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:10,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 15);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 225);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 25, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:25,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 40);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 200);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 25, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:25,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 15);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 225);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 50, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:50,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 65);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 175);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 50, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:50,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 15);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 225);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 75, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:75,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 90);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 150);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 75, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:75,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 15);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 225);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 100, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:100,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 115);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 125);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 100, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:100,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 15);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 225);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 150, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:150,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 165);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 75);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 15 and 150, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:15,completed:false},
    {date:'2026-12-11',minutes:150,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 15);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 225);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 0, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:0,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 30);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 210);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 0, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:0,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 30);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 210);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 10, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:10,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 40);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 200);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 10, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:10,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 30);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 210);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 25, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:25,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 55);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 185);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 25, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:25,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 30);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 210);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 50, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:50,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 80);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 160);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 50, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:50,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 30);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 210);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 75, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:75,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 105);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 135);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 75, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:75,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 30);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 210);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 100, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:100,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 130);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 110);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 100, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:100,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 30);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 210);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 150, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:150,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 180);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 60);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 30 and 150, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:30,completed:false},
    {date:'2026-12-11',minutes:150,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 30);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 210);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 0, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:0,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 45);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 195);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 0, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:0,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 45);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 195);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 10, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:10,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 55);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 185);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 10, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:10,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 45);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 195);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 25, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:25,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 70);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 170);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 25, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:25,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 45);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 195);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 50, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:50,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 95);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 145);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 50, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:50,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 45);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 195);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 75, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:75,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 120);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 120);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 75, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:75,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 45);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 195);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 100, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:100,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 145);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 95);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 100, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:100,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 45);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 195);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 150, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:150,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 195);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 45);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 45 and 150, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:45,completed:false},
    {date:'2026-12-11',minutes:150,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 45);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 195);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 0, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:0,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 60);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 180);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 0, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:0,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 60);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 180);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 10, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:10,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 70);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 170);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 10, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:10,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 60);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 180);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 25, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:25,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 85);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 155);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 25, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:25,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 60);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 180);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 50, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:50,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 110);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 130);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 50, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:50,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 60);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 180);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 75, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:75,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 135);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 105);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 75, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:75,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 60);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 180);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 100, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:100,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 160);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 80);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 100, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:100,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 60);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 180);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 150, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:150,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 210);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 30);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 60 and 150, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:60,completed:false},
    {date:'2026-12-11',minutes:150,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 60);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 180);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 0, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:0,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 90);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 150);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 0, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:0,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 90);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 150);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 10, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:10,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 100);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 140);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 10, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:10,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 90);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 150);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 25, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:25,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 115);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 125);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 25, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:25,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 90);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 150);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 50, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:50,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 140);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 100);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 50, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:50,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 90);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 150);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 75, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:75,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 165);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 75);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 75, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:75,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 90);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 150);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 100, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:100,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 190);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 50);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 100, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:100,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 90);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 150);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 150, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:150,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 240);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 0);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 90 and 150, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:90,completed:false},
    {date:'2026-12-11',minutes:150,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 90);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 150);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 0, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:0,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 120);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 120);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 0, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:0,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 120);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 120);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 10, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:10,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 130);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 110);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 10, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:10,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 120);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 120);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 25, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:25,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 145);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 95);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 25, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:25,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 120);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 120);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 50, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:50,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 170);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 70);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 50, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:50,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 120);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 120);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 75, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:75,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 195);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 45);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 75, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:75,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 120);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 120);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 100, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:100,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 220);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 20);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 100, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:100,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 120);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 120);
  assert.equal(day.overload, 0);
});

test('limit 240, tasks 120 and 150, second complete false', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:150,completed:false}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 270);
  assert.equal(day.pending, 2);
  assert.equal(day.completed, 0);
  assert.equal(day.available, 0);
  assert.equal(day.overload, 30);
});

test('limit 240, tasks 120 and 150, second complete true', () => {
  const events = [
    {date:'2026-12-11',minutes:120,completed:false},
    {date:'2026-12-11',minutes:150,completed:true}
  ];
  const [day] = summarizeWorkload(events, 240);
  assert.equal(day.minutes, 120);
  assert.equal(day.pending, 1);
  assert.equal(day.completed, 1);
  assert.equal(day.available, 120);
  assert.equal(day.overload, 0);
});
