import { useState } from "react";
import { useNavigation } from "../../app/navigation";
import { Button, Haru } from "../../components";
import { useAssessmentResult } from "../assessment/AssessmentResultProvider";
import type { LevelKey } from "../assessment/assessment";
import morningSky from "../../assets/backgrounds/morning02.png";
import styles from "./ResultScreen.module.css";

/**
 * 今日を一言で受け止める言葉（情景の主役）。
 * 良い/悪いの評価ではなく、「そういう朝」として静かに言い換える。
 * message は診断ではなく、そっと受け止めるひとこと。
 */
const DAY: Record<LevelKey, { glyph: string; phrase: string; message: string }> = {
  calm: {
    glyph: "☀️",
    phrase: "おだやかな日。",
    message: "今日のあなたは、おだやか。\nそのままで、いい一日を。",
  },
  gentle: {
    glyph: "🌤",
    phrase: "ゆっくり進む日。",
    message: "少しゆらいでいても、\nそれも、今日のあなた。",
  },
  aware: {
    glyph: "🌤",
    phrase: "少し立ち止まる日。",
    message: "今日は少しだけ、\n心が休みたがっているみたい。",
  },
  rest: {
    glyph: "🌧",
    phrase: "深呼吸したい日。",
    message: "今日はしっかり、\n休んでいい日。",
  },
};

/** ハルは一言だけ（5〜20文字・説明も診断もしない）。受け止めてくれた朝への「ありがとう」。 */
const HARU_WORD = "ありがとう。";

type Glint = {
  left: number;
  top: number;
  size: number;
  glow: number;
  peak: number;
  dur: number;
  delay: number;
  angle: number;
  scale: number;
};

/**
 * 情景に舞う光の粒。呼吸画面と同じ「朝の続き」を、画面全体に静かに。
 * 粒ごとの違いは外側要素の静的 transform/opacity で付け、@keyframes は固定値のみ
 * （WebKit/iOSでも確実に動く）。
 */
function makeGlints(): Glint[] {
  const count = 13 + Math.floor(Math.random() * 4); // 13–16粒（情景全体へ控えめに）
  return Array.from({ length: count }, (_, i) => {
    const big = i % 4 === 0;
    const size = big ? 9 + Math.random() * 6 : 4 + Math.random() * 4;
    return {
      left: Math.random() * 100,
      top: 8 + Math.random() * 82, // 画面全体に散らす
      size,
      glow: Math.round(size * 0.95),
      peak: 0.4 + Math.random() * 0.42,
      dur: 3.6 + Math.random() * 2.6,
      delay: -Math.random() * 6,
      angle: (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 14),
      scale: 0.8 + Math.random() * 0.7,
    };
  });
}

/**
 * 結果画面 —「絵本の1ページ」。
 * 診断結果UIではなく、一枚の朝の情景を見せる。
 * 空・木漏れ日・光の粒・余白で、「今日も自分を受け止めてもらえた」と感じてもらう。
 * カードや数値は置かない。言葉は詩のように少しだけ。
 */
export function ResultScreen() {
  const { navigate, reset } = useNavigation();
  const { result } = useAssessmentResult();
  const [glints] = useState(makeGlints);

  // 集計が無い状態（直接遷移など）はそっとホームへ促す。
  if (!result) {
    return (
      <div className={styles.screen}>
        <div className={styles.empty}>
          <p className={styles.eyebrow}>今日のあなた</p>
          <Button variant="soft" onClick={() => reset("home")}>
            ホームへ
          </Button>
        </div>
      </div>
    );
  }

  const day = DAY[result.overall.level];

  return (
    <div className={styles.screen}>
      {/* 情景：画面いっぱいの朝。空＋木漏れ日＋光の粒が、そこにある。 */}
      <div className={styles.scene} aria-hidden>
        <div
          className={styles.sceneSky}
          style={{ backgroundImage: `url(${morningSky})` }}
        />
        <div className={styles.sceneLight} />
        <div className={styles.glints}>
          {glints.map((g, i) => (
            <span
              key={i}
              className={styles.glintWrap}
              style={{
                left: `${g.left}%`,
                top: `${g.top}%`,
                opacity: g.peak,
                transform: `rotate(${g.angle}deg) scale(${g.scale})`,
              }}
            >
              <span
                className={styles.glint}
                style={{
                  width: `${g.size}px`,
                  height: `${g.size}px`,
                  boxShadow: `0 0 ${g.glow}px ${Math.round(g.glow / 5)}px rgba(255, 249, 232, 0.75)`,
                  animationDuration: `${g.dur}s`,
                  animationDelay: `${g.delay}s`,
                }}
              />
            </span>
          ))}
        </div>
      </div>

      {/* 戻る（情景の上にそっと） */}
      <button
        type="button"
        className={styles.back}
        onClick={() => reset("home")}
        aria-label="ホームへ"
      >
        ‹
      </button>

      <div className={styles.content}>
        {/* 言葉は詩のように、情景の中に少しだけ。 */}
        <section className={styles.lead}>
          <p className={styles.eyebrow}>今日のあなた</p>
          <h1 className={styles.phrase}>
            <span className={styles.glyph} aria-hidden>
              {day.glyph}
            </span>
            {day.phrase}
          </h1>
          <p className={styles.message}>{day.message}</p>
        </section>

        {/* ハルは情景の一部。下にそっと眠り、朝の光に包まれる。一言だけ。 */}
        <div className={styles.haru}>
          <Haru expression="relax" size={164} />
          <p className={styles.haruWord}>{HARU_WORD}</p>
        </div>

        <div className={styles.actions}>
          <Button fullWidth onClick={() => navigate("care")}>
            今日のケアを見る
          </Button>
        </div>
      </div>
    </div>
  );
}
