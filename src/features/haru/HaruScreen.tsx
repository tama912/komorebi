import { useState } from "react";
import { useNavigation } from "../../app/navigation";
import { Haru } from "../../components";
import { BottomNav } from "../home/BottomNav";
import leaf1 from "../../assets/breath/leaf-1.png";
import leaf2 from "../../assets/breath/leaf-3.png";
import leaf3 from "../../assets/breath/leaf-5.png";
import {
  HARU_ABOUT,
  HARU_FOOTER,
  MORNINGS_TOGETHER,
  pickHaruWord,
} from "./haruData";
import styles from "./HaruScreen.module.css";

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

/** ヒーローに舞う、ごく弱い光の粒。@keyframes は固定値のみ（WebKit/iOSでも動く）。 */
function makeGlints(): Glint[] {
  const count = 10 + Math.floor(Math.random() * 4);
  return Array.from({ length: count }, (_, i) => {
    const big = i % 3 === 0;
    const size = big ? 8 + Math.random() * 5 : 4 + Math.random() * 3;
    return {
      left: Math.random() * 100,
      top: 12 + Math.random() * 70,
      size,
      glow: Math.round(size * 0.95),
      peak: 0.38 + Math.random() * 0.4,
      dur: 3.8 + Math.random() * 2.6,
      delay: -Math.random() * 6,
      angle: (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 12),
      scale: 0.8 + Math.random() * 0.6,
    };
  });
}

/**
 * HARU 画面。
 * 設定でもプロフィールでもない —「HARUに会いに来た」と感じる場所。
 * Appleのブランドページのように、情報ではなく空気感を。余白を大胆に。
 * 構成：ヒーロー → 今日のひとこと → 一緒に過ごした朝 → HARUについて → 余韻。
 */
export function HaruScreen() {
  const { navigate, reset } = useNavigation();
  const [word] = useState(pickHaruWord);
  const [glints] = useState(makeGlints);

  const onNav = (id: string) => {
    if (id === "home") reset("home");
    else if (id === "record") navigate("history");
    else if (id === "care") navigate("care");
    else if (id === "steps") navigate("steps");
    // haru: 現在地
  };

  return (
    <div className={styles.page}>
      {/* ① ヒーロー：HARUが主役。朝の空気（Morning Blue・木漏れ日・光の粒・淡い葉）。 */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden>
          <div className={styles.light} />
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
                    boxShadow: `0 0 ${g.glow}px ${Math.round(g.glow / 5)}px rgba(255, 249, 232, 0.72)`,
                    animationDuration: `${g.dur}s`,
                    animationDelay: `${g.delay}s`,
                  }}
                />
              </span>
            ))}
          </div>
          <div className={styles.heroFade} />
        </div>

        <p className={styles.heroName}>HARU</p>
        <div className={styles.heroHaru}>
          <Haru expression="relax" animation="breathing" size={216} />
        </div>
      </section>

      <div className={styles.content}>
        {/* ② 今日のひとこと */}
        <section className={`${styles.card} ${styles.wordCard}`}>
          <p className={styles.word}>{word}</p>
        </section>

        {/* ③ 一緒に過ごした朝 */}
        <section className={styles.card}>
          <p className={styles.cardLabel}>一緒に過ごした朝</p>
          <p className={styles.big}>
            {MORNINGS_TOGETHER}
            <span className={styles.bigUnit}>日</span>
          </p>
          <p className={styles.cardText}>
            HARUと{MORNINGS_TOGETHER}回の朝を迎えました。
          </p>
        </section>

        {/* ④ HARUについて */}
        <section className={styles.card}>
          <p className={styles.cardLabel}>HARUについて</p>
          <p className={styles.about}>{HARU_ABOUT}</p>
        </section>

        {/* ⑤ 余韻 */}
        <p className={styles.footer}>{HARU_FOOTER}</p>
      </div>

      <BottomNav active="haru" onSelect={onNav} />
    </div>
  );
}
