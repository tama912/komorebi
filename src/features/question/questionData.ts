/**
 * 質問データ。
 * 「診断」ではなく、今の自分を静かに振り返るための問い。
 * 質問文・カテゴリは配列で管理し、後から変更・追加しやすくする。
 */

import type { HaruExpression } from "../../components/Haru/Haru";

export type AnswerValue = 0 | 1 | 2 | 3;

export type Category = "こころ" | "からだ" | "思考" | "生活";

export type Question = {
  id: number;
  text: string;
  category: Category;
  /**
   * 視線の入口として Morning Blue で着色する「話題の名詞」。
   * 語気ではなく中立な主題だけを指す（回答を誘導しないため）。
   * 必ず text に含まれる部分文字列にする。
   */
  keyword: string;
  /** 逆転項目：スコアを反転する（例：Q9 ほっと一息つける時間） */
  reversed?: boolean;
};

export const QUESTIONS: Question[] = [
  { id: 1, category: "からだ", text: "最近、寝ても疲れが取れないと感じますか？", keyword: "疲れ" },
  { id: 2, category: "こころ", text: "些細なことで、気持ちが揺れやすくなっていますか？", keyword: "気持ち" },
  { id: 3, category: "思考", text: "頭の中で、考えごとが止まらないことがありますか？", keyword: "考えごと" },
  { id: 4, category: "こころ", text: "何もしたくないと感じる時間が増えていますか？", keyword: "何もしたくない" },
  { id: 5, category: "生活", text: "人と話すことを、少し負担に感じますか？", keyword: "人と話すこと" },
  { id: 6, category: "生活", text: "仕事や予定に、追われていると感じますか？", keyword: "仕事や予定" },
  { id: 7, category: "からだ", text: "食欲や睡眠のリズムが、いつもと違いますか？", keyword: "食欲や睡眠" },
  { id: 8, category: "こころ", text: "自分を責めることが増えていますか？", keyword: "自分を責める" },
  {
    id: 9,
    category: "生活",
    text: "ほっと一息つける時間を、取れていますか？",
    keyword: "ほっと一息つける時間",
    reversed: true,
  },
  { id: 10, category: "思考", text: "今の自分には、休む時間が必要だと感じますか？", keyword: "休む時間" },
];

export type AnswerOption = {
  label: string;
  value: AnswerValue;
  /**
   * 回答の隣にそっと座るハルの表情。
   * 「良い/悪い」ではなく、どの回答でも“その気持ちで大丈夫”と寄り添う。
   * 差は5〜10%程度。悲しい・苦しい・泣く表情にはしない。
   * ※現状は顔差分の素材が未着のため、実際の見た目は共通（avatar）。
   *   差分が届いたら FACE_SOURCES を差し替えるだけで効く。
   */
  expression: HaruExpression;
};

export const ANSWER_OPTIONS: AnswerOption[] = [
  { label: "まったくない", value: 0, expression: "happy" }, // 穏やかな微笑み
  { label: "少しある", value: 1, expression: "open" }, //     やさしい通常
  { label: "かなりある", value: 2, expression: "thinking" }, // 少し心配そう
  { label: "ほぼ毎日ある", value: 3, expression: "relax" }, //  静かに寄り添う
];

/**
 * カテゴリの表示順（増減はここに集約）。
 * ここに新カテゴリを足し、各質問に割り当てれば、集計・結果画面へ自動で流れる。
 */
export const CATEGORIES: Category[] = ["こころ", "からだ", "思考", "生活"];

/** 1問の満点（回答肢の最大値から導出。回答肢が増減しても追従する）。 */
export const MAX_PER_QUESTION = Math.max(...ANSWER_OPTIONS.map((o) => o.value));

/** 未回答も持てる、型安全な回答の入れ物 */
export type Answers = (AnswerValue | null)[];

export function createEmptyAnswers(): Answers {
  return QUESTIONS.map(() => null);
}

// スコア集計（summarize 等）は scoring.ts に分離。
// このファイルは「質問票データ」だけを持つ。
