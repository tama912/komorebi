/**
 * 集計（質問票 → 集計済みデータ）。
 *
 * ここだけが「質問の内容」と「集計結果の契約」の両方を知る橋渡し層。
 * - 入力：回答(Answers) だけ
 * - 出力：AssessmentResult（正規化・レベルまで済ませた、質問に依存しないデータ）
 * 結果画面はこの出力だけを受け取り、質問票には触れない。
 */

import { levelForRatio, type AssessmentResult, type CategoryScore } from "../assessment/assessment";
import {
  CATEGORIES,
  MAX_PER_QUESTION,
  QUESTIONS,
  type AnswerValue,
  type Answers,
  type Question,
} from "./questionData";

/** 回答1つのスコア（逆転項目は満点 - value で反転）。 */
export function scoreForAnswer(question: Question, value: AnswerValue): number {
  return question.reversed ? MAX_PER_QUESTION - value : value;
}

/**
 * 回答をカテゴリ別に集計し、正規化・レベル付けまで済ませて返す。
 * カテゴリや質問が増えても、この関数と結果画面は変更不要
 * （CATEGORIES と QUESTIONS を回すだけ）。
 */
export function summarize(answers: Answers): AssessmentResult {
  const buckets = new Map<string, { score: number; max: number }>();
  CATEGORIES.forEach((c) => buckets.set(c, { score: 0, max: 0 }));

  let answeredCount = 0;

  QUESTIONS.forEach((q, i) => {
    const bucket = buckets.get(q.category);
    if (!bucket) return; // CATEGORIES 未登録のカテゴリは安全に無視
    bucket.max += MAX_PER_QUESTION;
    const v = answers[i];
    if (v != null) {
      bucket.score += scoreForAnswer(q, v);
      answeredCount += 1;
    }
  });

  const categories: CategoryScore[] = CATEGORIES.map((c) => {
    const { score, max } = buckets.get(c) ?? { score: 0, max: 0 };
    const ratio = max > 0 ? score / max : 0;
    return { key: c, label: c, score, max, ratio, level: levelForRatio(ratio).key };
  }).filter((c) => c.max > 0); // 質問が1問も無いカテゴリは出さない

  const score = categories.reduce((sum, c) => sum + c.score, 0);
  const max = categories.reduce((sum, c) => sum + c.max, 0);
  const ratio = max > 0 ? score / max : 0;

  return {
    overall: { score, max, ratio, level: levelForRatio(ratio).key },
    categories,
    answeredCount,
    totalCount: QUESTIONS.length,
  };
}
