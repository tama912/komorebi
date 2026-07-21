import leaf1 from "../../assets/breath/leaf-1.png";
import leaf2 from "../../assets/breath/leaf-3.png";
import leaf3 from "../../assets/breath/leaf-5.png";
import styles from "./SeasonBackdrop.module.css";

export type Season = "spring" | "summer" | "autumn" | "winter" | "rain";

/**
 * 季節で切り替えられる背景装飾（おかえり画面などの、静かな朝の空気）。
 * 主役はHARUとメッセージ。ここは「淡い葉・ごく弱い木漏れ日・柔らかなMorning Blue」だけ。
 * 装飾は増やさない。
 *
 * いまは spring（淡い若葉）を使用。将来 summer / autumn / winter / rain へ
 * この一枚を差し替えるだけで拡張できるよう、背景装飾をここに分離している。
 */
export function SeasonBackdrop({ season = "spring" }: { season?: Season }) {
  return (
    <div className={styles.backdrop} data-season={season} aria-hidden>
      {/* 柔らかなMorning Blue ＋ ごく弱い木漏れ日 */}
      <div className={styles.light} />
      {/* 淡い葉（非常に薄く・上の隅にそっと） */}
      <img className={`${styles.leaf} ${styles.leafA}`} src={leaf1} alt="" />
      <img className={`${styles.leaf} ${styles.leafB}`} src={leaf2} alt="" />
      <img className={`${styles.leaf} ${styles.leafC}`} src={leaf3} alt="" />
    </div>
  );
}
