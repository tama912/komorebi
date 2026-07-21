import { useEffect, useState } from "react";
import { useNavigation } from "../../app/navigation";
import { Haru } from "../../components";
import morningBg from "../../assets/backgrounds/morning02.png";
import leaf1 from "../../assets/breath/leaf-1.png";
import leaf2 from "../../assets/breath/leaf-2.png";
import leaf3 from "../../assets/breath/leaf-3.png";
import leaf4 from "../../assets/breath/leaf-4.png";
import leaf5 from "../../assets/breath/leaf-5.png";
import styles from "./BreathScreen.module.css";

/** 水彩の葉（5種）。葉ごとにランダムに選ぶ。 */
const LEAF_SRCS = [leaf1, leaf2, leaf3, leaf4, leaf5];

/**
 * 呼吸のリズム：吸う4秒／吐く6秒。吸い切り・吐き切りで少しだけ止まる。
 * komorebi は瞑想アプリではない。「少しだけ呼吸が深くなる」ための"ひと呼吸"で十分。
 * 合計は 4 + 0.3 + 6 + 0.3 + 静止1 + フェード1.2 ≒ 12.8秒（15秒以内）。
 */
const INHALE = 4000;
const EXHALE = 6000;
const HOLD = 300; // 吸い切った瞬間・吐き切った瞬間の静止
const SETS = 1; // ひと呼吸だけ（数えさせない・急がせない）
const SETTLE = 1000; // 呼吸のあとの静止
const FADE = 1200; // ゆっくりフェードアウト

type Phase = "inhale" | "exhale";
type Stage = "breathing" | "settle" | "leaving";

type LeafConfig = {
  variant: number;
  left: number;
  top: number;
  size: number;
  rot: number;
  opacity: number;
  dur: number;
  delay: number;
  sway: number;
};

/**
 * 画面表示時に、15〜25枚の葉をランダムに撒く。
 * 種類・位置・サイズ・回転・透明度・速度・開始タイミングをすべてランダムに。
 * 装飾ではなく「毎回少し違う朝」「同じ朝はない」を表すための背景。
 */
function makeLeaves(): LeafConfig[] {
  const count = 13 + Math.floor(Math.random() * 9); // 13–21枚（従来の半分）
  // 画面全体へまんべんなく散らす：ジッター付きグリッド（セル内でランダム）。
  const cols = 3;
  const rows = Math.ceil(count / cols);
  return Array.from({ length: count }, (_, i) => ({
    variant: Math.floor(Math.random() * LEAF_SRCS.length),
    left: ((((i % cols) + Math.random()) / cols) * 100),
    top: (((Math.floor(i / cols) + Math.random()) / rows) * 100),
    size: 26 + Math.random() * 34, // 26–60px
    rot: Math.random() * 360,
    opacity: 0.22 + Math.random() * 0.32, // 0.22–0.54（濃いめ）
    dur: 4.5 + Math.random() * 4, // 4.5–8.5秒（速度もランダム）
    delay: -Math.random() * 9, // 開始をずらす（同期させない）
    sway: (Math.random() < 0.5 ? -1 : 1) * (9 + Math.random() * 12),
  }));
}

type SparkConfig = {
  left: number;
  top: number;
  size: number;
  glow: number; // グロー（box-shadow）の広がり：大きい粒ほど大きく
  peak: number; // 外側要素の不透明度（＝この粒の明るさの上限）
  dur: number;
  delay: number;
  angle: number; // 外側の回転で上昇の向きを少しずらす（横流れ）
  scale: number; // 外側の拡大で上昇距離と大きさを変える
};

/**
 * 光の粒。葉と同じ呼吸（吸う→広がる／吐く→戻る）で連動して動く。
 * 素材画像ではなくCSSで描く：くっきり・軽量・呼吸と正確に同期。
 * 上方（木漏れ日側）にやや多めに、下から上へ昇って消える。
 *
 * ★重要：粒ごとの違い（向き・距離・明るさ）は「外側要素の静的な transform/opacity」で付ける。
 *   @keyframes 側は固定値のみ（var()を一切使わない）。
 *   → WebKit/iOS でも確実に補間・再生される（keyframes内の var() は補間されないことがある）。
 */
function makeSparks(): SparkConfig[] {
  const count = 14 + Math.floor(Math.random() * 6); // 14–19粒
  return Array.from({ length: count }, (_, i) => {
    // 3粒に1粒くらいは「大きく動く粒」にする（背景の焼き込みボケに負けないように）。
    const big = i % 3 === 0;
    const size = big
      ? 13 + Math.random() * 9 // 大きい粒 13–22px
      : 5 + Math.random() * 7; // 小さい粒 5–12px
    return {
      left: Math.random() * 100,
      top: 18 + Math.random() * 78, // 画面のやや上〜下まで
      size,
      glow: Math.round(size * 0.9), // 大きい粒ほどグローも大きく（見えやすく）
      peak: (big ? 0.5 : 0.55) + Math.random() * 0.4, // 明るめ
      dur: 3.2 + Math.random() * 2.6, // 3.2–5.8秒で昇る（はっきり動く）
      delay: -Math.random() * 6, // 開始をずらす（常に何粒か昇っている）
      angle: (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 16), // 上昇の向きを ±4〜20°ずらす
      scale: 0.8 + Math.random() * 0.8, // 0.8–1.6（上昇距離＝約135〜270px）
    };
  });
}

/**
 * 深呼吸。
 * 「猫を見る画面」ではなく「自然と呼吸が深くなる画面」。
 * 背景は公式マスター（bg.png・静止）、中央の円とハルが呼吸する。
 * 情報より感情。説明より体験。操作より空気感。
 */
export function BreathScreen() {
  const { navigate } = useNavigation();
  const [phase, setPhase] = useState<Phase>("inhale");
  const [stage, setStage] = useState<Stage>("breathing");
  const [cueVisible, setCueVisible] = useState(true); // 「吸って…／吐いて…」は最初だけ
  const [leaves] = useState(makeLeaves); // 開くたびに一度だけ撒く（毎回違う朝）
  const [sparks] = useState(makeSparks); // 光の粒（葉と連動して呼吸する）

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const after = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };
    let cycle = 0;

    const inhale = () => {
      if (cancelled) return;
      setPhase("inhale");
      after(INHALE + HOLD, exhale);
    };
    const exhale = () => {
      if (cancelled) return;
      setPhase("exhale");
      after(EXHALE + HOLD, () => {
        cycle += 1;
        if (cycle === 1) setCueVisible(false);
        if (cycle < SETS) inhale();
        else end();
      });
    };
    const end = () => {
      if (cancelled) return;
      setStage("settle");
      after(SETTLE, () => setStage("leaving"));
      after(SETTLE + FADE, () => navigate("question"));
    };

    inhale();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [navigate]);

  const inhaling = phase === "inhale";
  const breathing = stage === "breathing";
  const phaseDur = inhaling ? INHALE : EXHALE;
  const dur = breathing ? phaseDur : SETTLE;

  const lightScale = breathing ? (inhaling ? 1 : 0.56) : 0.78; // 中央の円
  const veilOpacity = breathing ? (inhaling ? 0.1 : 0.02) : 0.04; // 画面全体の明るさ

  return (
    <div className={styles.screen} data-stage={stage}>
      {/* 背景：公式マスター（朝の光・木漏れ日・葉・きらめき／静止） */}
      <div
        className={styles.sky}
        style={{ backgroundImage: `url(${morningBg})` }}
        aria-hidden
      />

      {/* 画面全体の明るさ：吸うと少し明るく、吐くと少し静かに。 */}
      <div
        className={styles.veil}
        style={{ opacity: veilOpacity, transitionDuration: `${dur}ms` }}
        aria-hidden
      />

      {/* ランダムな葉：毎回少し違う朝。吸うと少し外へ広がり、吐くと戻る。 */}
      <div
        className={styles.leaves}
        style={{
          transform: `scale(${inhaling ? 1.045 : 1})`,
          transitionDuration: `${dur}ms`,
        }}
        aria-hidden
      >
        {leaves.map((lf, i) => (
          <span
            key={i}
            className={styles.leaf}
            style={{
              left: `${lf.left}%`,
              top: `${lf.top}%`,
              width: `${lf.size}px`,
              opacity: lf.opacity,
              ["--rot" as string]: `${lf.rot}deg`,
              ["--sway" as string]: `${lf.sway}px`,
              animationDuration: `${lf.dur}s`,
              animationDelay: `${lf.delay}s`,
            }}
          >
            <img src={LEAF_SRCS[lf.variant]} alt="" draggable={false} />
          </span>
        ))}
      </div>

      {/* 光の粒：葉と同じ呼吸で連動（同じscale・同じ時間）。吸うと少し明るく広がる。 */}
      <div
        className={styles.sparks}
        style={{
          transform: `scale(${inhaling ? 1.045 : 1})`,
          opacity: inhaling ? 1 : 0.68,
          transitionDuration: `${dur}ms`,
        }}
        aria-hidden
      >
        {sparks.map((sp, i) => (
          <span
            key={i}
            className={styles.sparkWrap}
            style={{
              left: `${sp.left}%`,
              top: `${sp.top}%`,
              opacity: sp.peak,
              transform: `rotate(${sp.angle}deg) scale(${sp.scale})`,
            }}
          >
            <span
              className={styles.spark}
              style={{
                width: `${sp.size}px`,
                height: `${sp.size}px`,
                boxShadow: `0 0 ${sp.glow}px ${Math.round(sp.glow / 5)}px rgba(255, 249, 232, 0.7)`,
                animationDuration: `${sp.dur}s`,
                animationDelay: `${sp.delay}s`,
              }}
            />
          </span>
        ))}
      </div>

      <div className={styles.content}>
        {/* 最初だけの言葉。途中でフェードアウトし、最後は円だけになる。 */}
        <div className={styles.cue} style={{ opacity: cueVisible ? 1 : 0 }}>
          <span key={phase} className={styles.cueText}>
            {inhaling ? "吸って…" : "吐いて…"}
          </span>
        </div>

        {/* 中央：呼吸の主役。大きく広がり、静かに静まり、吸い切り・吐き切りで少し止まる。 */}
        <div className={styles.stage}>
          <div className={styles.rotate}>
            <div
              className={styles.light}
              style={{
                transform: `scale(${lightScale})`,
                transitionDuration: `${dur}ms`,
              }}
            >
              <span className={styles.ring3} />
              <span className={styles.ring2} />
              <span className={styles.ring1} />
              <span className={styles.core} />
            </div>
          </div>
        </div>

        {/* 画面下中央：静かに一緒に呼吸するハル（主役ではない。喋らない）。 */}
        <div className={styles.haruSlot}>
          <Haru expression="sleep" animation="breathing" size={228} />
        </div>
      </div>
    </div>
  );
}
