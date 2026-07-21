import { useState } from "react";
import { useNavigation } from "../../app/navigation";
import { Button, Haru } from "../../components";
import leaf1 from "../../assets/breath/leaf-1.png";
import leaf2 from "../../assets/breath/leaf-3.png";
import leaf3 from "../../assets/breath/leaf-5.png";
import { CARE_TITLE, todaysCare } from "./careData";
import { OkaeriScreen } from "./OkaeriScreen";
import styles from "./CareScreen.module.css";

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

/** ごく弱い光の粒（気付く人だけ気付く）。@keyframes は固定値のみ＝WebKit/iOSでも動く。 */
function makeGlints(): Glint[] {
  const count = 8 + Math.floor(Math.random() * 3);
  return Array.from({ length: count }, (_, i) => {
    const big = i % 4 === 0;
    const size = big ? 7 + Math.random() * 4 : 3 + Math.random() * 3;
    return {
      left: Math.random() * 100,
      top: 4 + Math.random() * 62, // 上部に寄せる（背景の演出）
      size,
      glow: Math.round(size * 0.9),
      peak: 0.26 + Math.random() * 0.28, // 控えめ
      dur: 4 + Math.random() * 2.6,
      delay: -Math.random() * 6,
      angle: (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 12),
      scale: 0.8 + Math.random() * 0.6,
    };
  });
}

/** 上部の淡い葉と、ごく弱い光の粒。木漏れ日の空気を、主張しすぎず添える。 */
function Ambient({ glints }: { glints: Glint[] }) {
  return (
    <div className={styles.ambient} aria-hidden>
      <div className={styles.light} />
      {/* 淡い葉っぱの影（上の隅に、そっと） */}
      <img className={`${styles.leaf} ${styles.leafA}`} src={leaf1} alt="" />
      <img className={`${styles.leaf} ${styles.leafB}`} src={leaf2} alt="" />
      <img className={`${styles.leaf} ${styles.leafC}`} src={leaf3} alt="" />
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
                boxShadow: `0 0 ${g.glow}px ${Math.round(g.glow / 5)}px rgba(255, 249, 232, 0.7)`,
                animationDuration: `${g.dur}s`,
                animationDelay: `${g.delay}s`,
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Today's Care —「今日の時間をデザインする一枚のポスター」。
 * 朝の情景イラストを主役に（横幅いっぱい近く・大きく）、静かな朝の空気を感じてもらう。
 * 情景とタイトルを近づけて一体化し、重心は画面の中央へ。
 * home / result と同じ朝の世界で、一冊の絵本のように統一する。
 */
export function CareScreen() {
  const { back, reset } = useNavigation();
  const [glints] = useState(makeGlints);
  const [done, setDone] = useState(false);

  const care = todaysCare();

  // 「できたよ」のあと：HARUのいる場所へ帰ってくる「おかえり」の画面。
  if (done) {
    return <OkaeriScreen onHome={() => reset("home")} />;
  }

  return (
    <div className={styles.screen}>
      {/* 上部：Morning Blue の空気・木漏れ日・淡い葉・ごく弱い光の粒。 */}
      <Ambient glints={glints} />

      <button
        type="button"
        className={styles.back}
        onClick={() => back()}
        aria-label="もどる"
      >
        ‹
      </button>

      {/* 一枚のポスター：今日の情景。重心は中央へ。 */}
      <div className={styles.poster}>
        <p className={styles.eyebrow}>{CARE_TITLE}</p>

        {/* 主役：朝の情景イラスト（横幅いっぱい近く・大きく）。 */}
        <figure className={styles.illustration}>
          <img src={care.image} alt={care.title} />
        </figure>

        {/* 誘いの言葉（情景と一体化。近づける）。 */}
        <div className={styles.words}>
          {/* 読点のあとで、詩のように2行へ（データは1行のまま）。 */}
          <h1 className={styles.title}>{care.title.replace("、", "、\n")}</h1>
          <p className={styles.desc}>{care.description}</p>
        </div>

        {/* ハルは最後にそっと、一言だけ（情景ごとに変わる）。 */}
        <div className={styles.foot}>
          <div className={styles.haru}>
            <Haru expression="relax" size={64} />
            <p className={styles.haruWord}>{care.haru}</p>
          </div>
          <Button fullWidth onClick={() => setDone(true)}>
            できたよ
          </Button>
        </div>
      </div>
    </div>
  );
}
