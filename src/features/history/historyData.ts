/**
 * 履歴（History）のデータ。
 * 「最近の自分」を静かに振り返る場所。SNSでも日記でもない。
 * いまはダミー。将来は localStorage 等へ保存する（1日1件）。
 *
 * 保存項目：日付 / 気分 / 診断結果(level) / Today's Care / HARU Letter ID。
 * この最小構造のまま、将来 検索・カレンダー・フィルター・月まとめ・お気に入り・共有・AI分析 を
 * 足しやすいようにしている（今回は実装しない）。
 */

import type { LevelKey } from "../assessment/assessment";
import { LETTERS } from "../letter/letters";
import { MOODS, type MoodId, type MoodOption } from "../home/homeData";

export type HistoryEntry = {
  /** 一意キー（日付ベース） */
  id: string;
  /** ISO日付 "2026-07-21" */
  date: string;
  /** その日の気分 */
  mood: MoodId;
  /** 診断結果（レベル） */
  level: LevelKey;
  /** その日の Today's Care のタイトル */
  careTitle: string;
  /** その日届いた HARU Letter の id */
  letterId: number;
};

/** レベル → その日の診断タイトル（結果画面と同じ言い換え・句点なし）。 */
const LEVEL_TITLE: Record<LevelKey, string> = {
  calm: "おだやかな日",
  gentle: "ゆっくり進む日",
  aware: "少し立ち止まる日",
  rest: "深呼吸したい日",
};

export function levelTitle(level: LevelKey): string {
  return LEVEL_TITLE[level];
}

/** 気分の見た目（顔・色・ラベル）。 */
export function moodOf(mood: MoodId): MoodOption {
  return MOODS.find((m) => m.id === mood) ?? MOODS[0];
}

/** 日付表示「7月21日」。 */
export function formatDate(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${m}月${d}日`;
}

/** 手紙の冒頭1〜2行だけ（履歴カードのプレビュー用）。 */
export function letterPreview(letterId: number): string[] {
  const letter = LETTERS.find((l) => l.id === letterId);
  if (!letter) return [];
  return letter.body
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 2);
}

/**
 * ダミーの履歴（新しい日付が先頭）。
 * 実データ接続時は、この配列を保存済みデータに差し替えるだけ。
 */
export const HISTORY: HistoryEntry[] = [
  { id: "2026-07-21", date: "2026-07-21", mood: "good", level: "calm", careTitle: "窓を開けて朝の空気を。", letterId: 1 },
  { id: "2026-07-20", date: "2026-07-20", mood: "normal", level: "gentle", careTitle: "温かい一杯を、ゆっくりと。", letterId: 5 },
  { id: "2026-07-19", date: "2026-07-19", mood: "hard", level: "aware", careTitle: "外の空気を、吸いに。", letterId: 21 },
  { id: "2026-07-18", date: "2026-07-18", mood: "great", level: "calm", careTitle: "木漏れ日の道を、歩こう。", letterId: 41 },
  { id: "2026-07-17", date: "2026-07-17", mood: "rest", level: "rest", careTitle: "少しだけ、座ってみる。", letterId: 13 },
  { id: "2026-07-16", date: "2026-07-16", mood: "normal", level: "gentle", careTitle: "空を見上げてみる。", letterId: 65 },
  { id: "2026-07-15", date: "2026-07-15", mood: "good", level: "calm", careTitle: "水の音を、聞いてみる。", letterId: 90 },
];

/** 新しい日付が上。 */
export function sortedHistory(entries: HistoryEntry[] = HISTORY): HistoryEntry[] {
  return [...entries].sort((a, b) => (a.date < b.date ? 1 : -1));
}
