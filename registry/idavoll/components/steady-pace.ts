// SPDX-License-Identifier: MIT
// Copyright (c) 2026 idavoll-ui contributors. Part of idavoll-ui: https://github.com/Fjordlight-Media/idavoll-ui

/**
 * The steady pace to a goal, for charts whose x axis is every real day (1 = the first
 * day). The pace waits during breaks: it stays flat over the days off, then carries on at
 * the same slope, so resting never makes someone look behind.
 */

/**
 * A break on the chart. Each day sits at its whole number and fills half a day either
 * side, so days 34 to 36 off are { from: 33.5, to: 36.5 }.
 */
export interface BreakBand {
  from: number;
  to: number;
}

/** Where the pace line goes flat and where it starts again: the day before the break and its last day. */
const flat = (b: BreakBand): [number, number] => [b.from - 0.5, b.to - 0.5];

/** Days worked by `day`, leaving out days off. Breaks mustn't overlap. */
export function daysWorked(day: number, breaks: readonly BreakBand[] = []): number {
  let worked = day;
  for (const b of breaks) {
    const [start, end] = flat(b);
    worked -= Math.max(0, Math.min(day, end) - Math.max(start, 0));
  }
  return worked;
}

/** The steady pace on `day`: from `start` on day 1 to `goal` on day `totalDays` (days off included). */
export function steadyPace(
  day: number,
  { start, goal, totalDays, breaks = [] }: { start: number; goal: number; totalDays: number; breaks?: BreakBand[] },
): number {
  const span = daysWorked(totalDays, breaks) - 1;
  if (span <= 0) return goal;
  return start + ((goal - start) * Math.max(0, daysWorked(day, breaks) - 1)) / span;
}

/** The days where the pace line changes slope, so a chart can draw its corners. */
export function paceCorners(breaks: readonly BreakBand[] = []): number[] {
  return breaks.flatMap(flat);
}
