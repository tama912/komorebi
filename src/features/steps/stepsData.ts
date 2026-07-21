/**
 * 歩み（Steps）のデータ。
 * 分析ではなく「ここまで続けてきた時間」を静かに振り返るためのもの。
 * いまはダミー。将来は localStorage 等へ保存する。
 *
 * 保存項目：利用開始日 / 記録日数 / 継続日数 / 最近7日の診断 / 気分履歴。
 * 月表示・年間振り返り・カレンダー・気分推移・AI分析 は今回は入れない（後から足しやすい構造）。
 */

import type { LevelKey } from "../assessment/assessment";
import type { MoodId } from "../home/homeData";

/** サマリー（数字が主役）。 */
export type StepsSummary = {
  /** 利用開始日 */
  startDate: string;
  /** 今日までの日数 */
  daysSinceStart: number;
  /** 記録した日数 */
  recordedDays: number;
  /** 継続日数（ダミー可） */
  streak: number;
};

/** 今週の1日（気分。未記録は null）。 */
export type WeekDay = {
  /** 曜日ラベル */
  label: string;
  mood: MoodId | null;
  /** 今日かどうか */
  today?: boolean;
};

/** 最近7日の1日（日付＋診断レベル）。 */
export type RecentDay = {
  date: string;
  level: LevelKey;
};

/* ---------------- ダミーデータ ---------------- */

export const SUMMARY: StepsSummary = {
  startDate: "2026-07-10",
  daysSinceStart: 12,
  recordedDays: 9,
  streak: 4,
};

/** 今週（月〜日）。 */
export const THIS_WEEK: WeekDay[] = [
  { label: "月", mood: "good" },
  { label: "火", mood: "great" },
  { label: "水", mood: "normal" },
  { label: "木", mood: "good" },
  { label: "金", mood: "rest" },
  { label: "土", mood: "good" },
  { label: "日", mood: "good", today: true },
];

/** 最近7日（新しい日付が上）。 */
export const RECENT_DAYS: RecentDay[] = [
  { date: "2026-07-21", level: "calm" },
  { date: "2026-07-20", level: "gentle" },
  { date: "2026-07-19", level: "aware" },
  { date: "2026-07-18", level: "calm" },
  { date: "2026-07-17", level: "rest" },
  { date: "2026-07-16", level: "gentle" },
  { date: "2026-07-15", level: "calm" },
];

/** HARUからのメッセージ（固定でよい）。景色として、積み重ねをそっと。 */
export const HARU_STEPS_MESSAGE = "少しずつ、\n景色が増えてきたね。";

/* ---------------- 表示ヘルパー ---------------- */

/** 日付表示「7/21」。 */
export function formatShort(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${m}/${d}`;
}
