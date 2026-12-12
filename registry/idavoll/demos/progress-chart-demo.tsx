// SPDX-License-Identifier: MIT
// Copyright (c) 2026 idavoll-ui contributors. Part of idavoll-ui: https://github.com/Fjordlight-Media/idavoll-ui
import { useState } from "react";
import { ProgressChart, type ProgressPost, type ProgressSeries } from "@/components/idavoll/progress-chart";
import { SOCIAL_ICONS } from "@/components/idavoll/social-icon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Real day 37 of a 90-day challenge, four platforms, with a few days of missing data. Days
// 21 to 23 were off, so it's challenge day 34 and the challenge runs to real day 93.
const breakDays = [21, 22, 23];
const dayName = (day: number) =>
  breakDays.includes(day) ? "Day off" : `Day ${day - breakDays.filter((b) => b < day).length}`;
let seed = 5;
const random = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const grow = (startAt: number, perDay: number, missing: number[]) =>
  Array.from({ length: 37 }, (_, i) => i + 1)
    .filter((day) => !missing.includes(day))
    .map((day) => ({ day, value: Math.round(startAt + perDay * day * (0.8 + random() * 0.4) + day ** 1.6) }));

const platforms: ProgressSeries[] = [
  { platform: "tiktok", data: grow(900, 95, [12, 13]) },
  { platform: "instagram", data: grow(700, 55, [20]) },
  { platform: "youtube", data: grow(300, 30, []) },
  { platform: "threads", data: grow(100, 12, [5, 6, 7]) },
];
// Real titles run long; one is a hook-style sentence so the tooltip shows how it wraps.
const titles = [
  "I almost quit on day 12, and here's what kept me going when nothing was working",
  "Lamp repair",
  "Workshop tour",
  "Tool review",
  "Q&A",
];
const posts: ProgressPost[] = Array.from({ length: 14 }, (_, i) => {
  const platform = platforms[i % platforms.length]?.platform ?? "tiktok";
  return { id: `p${i}`, platform, day: 2 + i * 2.5, label: `${titles[i % titles.length]} #${i + 1}` };
});

// Day 2 of a brand-new challenge: hourly points, a high goal and few followers.
const early: ProgressSeries[] = [
  {
    platform: "tiktok",
    data: Array.from({ length: 30 }, (_, i) => ({
      day: 1 + i / 24,
      value: 20 + Math.round(i * 1.2 + (i > 14 ? (i - 14) ** 1.5 : 0)),
    })),
  },
];
const earlyPosts: ProgressPost[] = [{ id: "e1", platform: "tiktok", day: 1 + 14 / 24, label: "My first build video" }];

export default function ProgressChartDemo() {
  const [opened, setOpened] = useState<ProgressPost>();
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Followers, day 34 of 90</CardTitle>
        </CardHeader>
        <CardContent>
          <ProgressChart
            platforms={platforms}
            goal={25000}
            // 90 challenge days and 3 days off. The stripes cover the days off, every day keeps
            // its place, and the pace line waits.
            totalDays={93}
            breaks={[{ from: 20.5, to: 23.5 }]}
            formatDay={dayName}
            formatDate={(day) =>
              new Date(2026, 8, day).toLocaleDateString(undefined, { month: "short", day: "numeric" })
            }
            today={37}
            milestones={[5000, 10000, 20000]}
            posts={posts}
            onSelectPost={setOpened}
            storageKey="demo-followers"
          />
          <p className="mt-2 text-foreground/70 text-sm" aria-live="polite">
            {opened ? `Opened ${SOCIAL_ICONS[opened.platform].name}: ${opened.label}` : "Click a post dot to open it."}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Day 2: the climb after the first post, by the hour</CardTitle>
        </CardHeader>
        <CardContent>
          <ProgressChart platforms={early} goal={100000} today={2.2} posts={earlyPosts} chartClassName="h-64" />
        </CardContent>
      </Card>
    </div>
  );
}
