import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useNavigation } from "../../app/navigation";
import { Haru } from "../../components";
import type { HaruExpression } from "../../components/Haru/Haru";
import { tapHaptic } from "../../lib/haptics";
import haruAvatar from "../../assets/home/haru-avatar.png";
import faceHappy from "../../assets/haru/faces/haru-face-happy.png";
import faceOpen from "../../assets/haru/faces/haru-face-open.png";
import faceThinking from "../../assets/haru/faces/haru-face-thinking.png";
import faceRelax from "../../assets/haru/faces/haru-face-relax.png";
import {
  ANSWER_OPTIONS,
  QUESTIONS,
  createEmptyAnswers,
  type Answers,
  type AnswerValue,
} from "./questionData";
import { summarize } from "./scoring";
import { useAssessmentResult } from "../assessment/AssessmentResultProvider";
import styles from "./QuestionScreen.module.css";

/** 回答してから次の質問へ進むまでの「間」 */
const ADVANCE_DELAY = 440;

/**
 * 質問文のうち「話題の名詞」だけを Morning Blue の入口として着色する。
 * 質問文そのものは書き換えない（可読性最優先／語気は着色しない）。
 */
function renderQuestion(text: string, keyword: string) {
  const at = text.indexOf(keyword);
  if (!keyword || at === -1) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className={styles.keyword}>{keyword}</span>
      {text.slice(at + keyword.length)}
    </>
  );
}

/**
 * 表情 → 顔アイコンのマスター（ブランドの顔）。
 * 各表情は assets/haru/faces/haru-face-<表情>.png に対応。
 * 現状の中身はブランド顔（avatar）と同一のプレースホルダー。
 * 差分アート（5〜10%の違い）が届いたら「同名で上書き」するだけで効く。
 * sleep / worry は回答では未使用のため、共通の avatar を指す。
 */
const FACE_SOURCES: Record<HaruExpression, string> = {
  happy: faceHappy, //    穏やかな微笑み
  open: faceOpen, //      やさしい通常
  thinking: faceThinking, // 少し心配そう
  relax: faceRelax, //    静かに寄り添う
  sleep: haruAvatar, //   回答では未使用
  worry: haruAvatar, //   回答では未使用（悲しい表情は使わない）
};

/**
 * 回答ごとの淡いアクセント（朝のパレット）。
 * 良い/悪いの序列ではなく、静かな彩りとして添える。
 */
const ACCENTS: Record<AnswerValue, { base: string; tint: string; ring: string }> = {
  0: { base: "#6f9fc4", tint: "rgba(111, 159, 196, 0.09)", ring: "rgba(111, 159, 196, 0.4)" },
  1: { base: "#7fae7c", tint: "rgba(127, 174, 124, 0.1)", ring: "rgba(127, 174, 124, 0.4)" },
  2: { base: "#9b93c9", tint: "rgba(155, 147, 201, 0.1)", ring: "rgba(155, 147, 201, 0.4)" },
  3: { base: "#e0a48f", tint: "rgba(224, 164, 143, 0.12)", ring: "rgba(224, 164, 143, 0.44)" },
};

/**
 * 質問画面。
 * 「診断されている」と感じさせず、今の自分を静かに振り返る。
 * 1画面1問。質問文が主役。ハルは主役にしない。
 */
export function QuestionScreen() {
  const { navigate, back } = useNavigation();
  const { setResult } = useAssessmentResult();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>(createEmptyAnswers);
  const [locked, setLocked] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const total = QUESTIONS.length;
  const question = QUESTIONS[index];
  const current = answers[index];

  const handleBack = () => {
    if (locked) return;
    // Q1 の戻るは前の画面（深呼吸）へ。それ以外は前の質問へ。
    if (index > 0) setIndex((i) => i - 1);
    else back();
  };

  const handleSelect = (value: AnswerValue) => {
    if (locked) return;
    tapHaptic();

    // 選択直後の回答配列を明示的に作る（setState は非同期なため集計に使う）
    const nextAnswers = answers.slice();
    nextAnswers[index] = value;
    setAnswers(nextAnswers);

    setLocked(true);
    const isLast = index >= total - 1;
    timer.current = window.setTimeout(() => {
      setLocked(false);
      if (isLast) {
        // 質問画面の仕事はここまで：回答を集計して、結果ストアへ「集計済みデータ」を渡す。
        setResult(summarize(nextAnswers));
        navigate("result");
      } else {
        setIndex((i) => i + 1);
      }
    }, ADVANCE_DELAY);
  };

  const progress = ((index + 1) / total) * 100;

  return (
    <div className={styles.screen}>
      <div className={styles.content}>
        <div className={styles.header}>
          <button
            type="button"
            className={styles.back}
            onClick={handleBack}
            aria-label="戻る"
          >
            ‹
          </button>
          <span className={styles.count}>
            {index + 1} / {total}
          </span>
        </div>

        <div className={styles.bar}>
          <span className={styles.barFill} style={{ width: `${progress}%` }} />
        </div>

        {/* key で質問ごとにそっと入れ替わる */}
        <div key={index} className={styles.body}>
          {/* 質問と回答をひとつの「対話のセット」として見せる */}
          <div className={styles.set}>
            {/* 質問カード：ハルが静かに問いかけるガラスのカード */}
            <div className={styles.prompt}>
              <span className={styles.promptHaru}>
                <Haru expression="sleep" size={52} opacity={0.95} />
              </span>
              <h1 className={styles.question}>
                {renderQuestion(question.text, question.keyword)}
              </h1>
            </div>

            <ul className={styles.options}>
              {ANSWER_OPTIONS.map((opt) => {
                const selected = current === opt.value;
                const accent = ACCENTS[opt.value];
                return (
                  <li key={opt.value}>
                    <button
                      type="button"
                      className={`${styles.option} ${selected ? styles.selected : ""}`}
                      style={
                        {
                          "--dot": accent.base,
                          "--tint": accent.tint,
                          "--ring": accent.ring,
                        } as CSSProperties
                      }
                      onClick={() => handleSelect(opt.value)}
                      aria-pressed={selected}
                      disabled={locked && !selected}
                    >
                      <span className={styles.face} aria-hidden>
                        <img
                          src={FACE_SOURCES[opt.expression]}
                          alt=""
                          draggable={false}
                        />
                      </span>
                      <span className={styles.optionLabel}>{opt.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
