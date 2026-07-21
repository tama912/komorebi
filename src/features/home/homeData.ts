/**
 * ホーム画面のモックデータ。
 * 実データ連携はまだ行わない。色は Design Bible（青の朝／ごく少量の朝日色）に沿う。
 */

import type { MetricIconName } from "./icons";
import type { FaceExpression } from "./MoodFace";

/* ---------------- 今日の気分 ---------------- */

export type MoodId = "great" | "good" | "normal" | "hard" | "rest";

export type MoodOption = {
  id: MoodId;
  label: string;
  face: FaceExpression;
  /** フェイスの背景（淡い色） */
  tint: string;
  /** 表情の線・目の色 */
  ink: string;
};

export const MOODS: MoodOption[] = [
  { id: "great", label: "とてもいい", face: "joy", tint: "#f7d9d2", ink: "#e07f70" },
  { id: "good", label: "いい感じ", face: "good", tint: "#fbeac0", ink: "#e0a63c" },
  { id: "normal", label: "ふつう", face: "neutral", tint: "#dcebd3", ink: "#82b07b" },
  { id: "hard", label: "少しつらい", face: "down", tint: "#d5e4f2", ink: "#6f9fc4" },
  { id: "rest", label: "今日は休みたい", face: "rest", tint: "#e0dbef", ink: "#9387c4" },
];

/* ---------------- 今日のコンディション ---------------- */

export type Condition = {
  id: string;
  label: string;
  icon: MetricIconName;
  /** アイコン色（ごく少量の差し色） */
  iconColor: string;
  value: number;
  level: string;
  /** レベルのピル配色 */
  levelTint: string;
  levelInk: string;
  /** 昨日との比較 */
  diff: string;
};

export const CONDITIONS: Condition[] = [
  {
    id: "heart",
    label: "こころ",
    icon: "heart",
    iconColor: "#e78d84",
    value: 72,
    level: "やや良い",
    levelTint: "#fbe1dd",
    levelInk: "#d97b6f",
    diff: "+8%",
  },
  {
    id: "body",
    label: "からだ",
    icon: "leaf",
    iconColor: "#8fb98a",
    value: 65,
    level: "ふつう",
    levelTint: "#e3efdd",
    levelInk: "#7aa774",
    diff: "+5%",
  },
  {
    id: "sleep",
    label: "睡眠",
    icon: "moon",
    iconColor: "#6f9fc4",
    value: 66,
    level: "ふつう",
    levelTint: "#dfeaf5",
    levelInk: "#6790b8",
    diff: "+3%",
  },
  {
    id: "active",
    label: "活動",
    icon: "sun",
    iconColor: "#e2ad44",
    value: 58,
    level: "やや低め",
    levelTint: "#fbedcb",
    levelInk: "#c99a36",
    diff: "-4%",
  },
];
