import assert from "node:assert/strict";
import { test } from "node:test";
import { daysWorked, paceCorners, steadyPace } from "../registry/idavoll/components/steady-pace.ts";

// 95 real days with 5 off (21, 32, and 34 to 36): a 90-day challenge.
const breaks = [
  { from: 20.5, to: 21.5 },
  { from: 31.5, to: 32.5 },
  { from: 33.5, to: 36.5 },
];
const pace = (day: number) => steadyPace(day, { start: 0, goal: 8900, totalDays: 95, breaks });

test("without breaks it's a straight line from the start to the goal", () => {
  const p = (day: number) => steadyPace(day, { start: 100, goal: 1000, totalDays: 10 });
  assert.equal(p(1), 100);
  assert.equal(p(2), 200);
  assert.equal(p(10), 1000);
});

test("the pace stays flat on days off and carries on after them", () => {
  assert.equal(daysWorked(33, breaks), 31);
  for (const off of [34, 35, 36]) assert.equal(pace(off), pace(33));
  assert.equal(daysWorked(37, breaks), 32);
  assert.equal(pace(37), 3100);
});

test("it still reaches the goal on the last day", () => {
  assert.equal(daysWorked(95, breaks), 90);
  assert.equal(pace(95), 8900);
});

test("a challenge that opens with days off starts at the starting number", () => {
  const opts = { start: 50, goal: 950, totalDays: 12, breaks: [{ from: 0.5, to: 2.5 }] };
  assert.equal(steadyPace(1, opts), 50);
  assert.equal(steadyPace(3, opts), 50);
  assert.equal(steadyPace(12, opts), 950);
});

test("corners are the day before a break and its last day", () => {
  assert.deepEqual(paceCorners([{ from: 33.5, to: 36.5 }]), [33, 36]);
});
