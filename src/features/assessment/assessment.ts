/**
 * 集計結果の「契約」。
 *
 * ここは質問の内容を一切知らない中立の層。
 * - 質問票（questionData）にも、結果画面にも依存しない。
 * - 結果画面はこの型だけを見る。質問文・回答・カテゴリのハードコードをしない。
 * - カテゴリや質問が増えても、この契約と結果画面は変わらない
 *   （増えたカテゴリは categories 配列に増えるだけ）。
 */

/**
 * 状態の「帯」。診断語ではなく、朝の言葉で。
 * ratio が大きいほど「休みたい」寄り。良い/悪いの断定はしない。
 */
export type LevelKey = "calm" | "gentle" | "aware" | "rest";

export type Level = {
  key: LevelKey;
  /** 表示名（短い帯名） */
  label: string;
  /** この帯の下限（ratio 0–1）。以上でこの帯になる。 */
  min: number;
  /** 表示トーン（Morning系の淡い色。序列を強く出さない） */
  tone: string;
};

/** ratio 昇順。しきい値はここで一元管理する。 */
export const LEVELS: Level[] = [
  { key: "calm", label: "おだやか", min: 0, tone: "#8fb98a" },
  { key: "gentle", label: "すこし、ゆらいでいる", min: 0.3, tone: "#6f9fc4" },
  { key: "aware", label: "お疲れ、ぎみ", min: 0.55, tone: "#9b93c9" },
  { key: "rest", label: "しっかり休みたい", min: 0.78, tone: "#e0a48f" },
];

/** ratio(0–1) から帯を求める。 */
export function levelForRatio(ratio: number): Level {
  let found = LEVELS[0];
  for (const lv of LEVELS) {
    if (ratio >= lv.min) found = lv;
  }
  return found;
}

/** キーから帯のメタ情報を引く（結果画面の表示に使う）。 */
export function levelByKey(key: LevelKey): Level {
  return LEVELS.find((l) => l.key === key) ?? LEVELS[0];
}

/** 1カテゴリの集計結果（質問文は含まない）。 */
export type CategoryScore = {
  /** カテゴリ識別子 */
  key: string;
  /** 表示名 */
  label: string;
  /** 実スコア */
  score: number;
  /** 満点 */
  max: number;
  /** 正規化スコア 0–1（結果画面はこれだけでバーやレベルを描ける） */
  ratio: number;
  level: LevelKey;
};

/** 全体スコア。 */
export type OverallScore = {
  score: number;
  max: number;
  ratio: number;
  level: LevelKey;
};

/**
 * 結果画面へ渡す、集計済みデータの全体。
 * 質問文・回答そのものは含まない（＝結果画面は質問を知らない）。
 */
export type AssessmentResult = {
  overall: OverallScore;
  categories: CategoryScore[];
  /** 回答済みの問数 / 全問数（進捗や信頼度の表示に使えるよう保持） */
  answeredCount: number;
  totalCount: number;
};
