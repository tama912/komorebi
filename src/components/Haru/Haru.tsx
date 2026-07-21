import type { CSSProperties } from "react";
import haruSleep from "../../assets/haru/haru-sleep.png";
import styles from "./Haru.module.css";

/**
 * ハルの表情。komorebi 全体で使う公式マスター。
 * 差分素材が届いたら SOURCES を差し替えるだけで増やせる。
 */
export type HaruExpression =
  | "sleep"
  | "happy"
  | "open"
  | "thinking"
  | "worry"
  | "relax";

export type HaruAnimation = "none" | "breathing";

/**
 * 表情 → マスター素材の対応。
 * Record<HaruExpression, ...> なので、表情を増やして登録し忘れると型が教えてくれる。
 * 現状は sleep のみ本物。他は差分が来るまで sleep で代替する。
 */
const SOURCES: Record<HaruExpression, string> = {
  sleep: haruSleep,
  happy: haruSleep, // TODO: 差分素材に差し替え
  open: haruSleep, // TODO
  thinking: haruSleep, // TODO
  worry: haruSleep, // TODO
  relax: haruSleep, // TODO
};

type HaruProps = {
  /** 表情（既定 sleep） */
  expression?: HaruExpression;
  /** アニメーション（既定 none / breathing で静かに呼吸） */
  animation?: HaruAnimation;
  /** 表示幅（px） */
  size?: number;
  /** 不透明度 0–1 */
  opacity?: number;
  /** 静的な拡大率（呼吸アニメとは独立） */
  scale?: number;
  /** 配置は親が className で指定する */
  className?: string;
};

/**
 * ハル。
 * 主役ではなく、いつもそこにいる存在。
 * 影・光は PNG 素材に内蔵（CSSで強い影は足さない）。
 */
export function Haru({
  expression = "sleep",
  animation = "none",
  size = 220,
  opacity = 1,
  scale = 1,
  className,
}: HaruProps) {
  const style = {
    width: `${size}px`,
    opacity,
    "--haru-scale": scale,
  } as CSSProperties;

  const imgClass = [styles.img, animation === "breathing" ? styles.breathing : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={[styles.haru, className].filter(Boolean).join(" ")} style={style}>
      <img className={imgClass} src={SOURCES[expression]} alt="" draggable={false} />
    </span>
  );
}
