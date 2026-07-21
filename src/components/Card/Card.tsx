import type { ReactNode } from "react";
import styles from "./Card.module.css";

type CardProps = {
  children: ReactNode;
  /** ガラス感を出すか（背景の光を透かす） */
  glass?: boolean;
  /** 触れるカードにするか。指定すると button 要素になる。 */
  onClick?: () => void;
  className?: string;
  "aria-label"?: string;
};

/**
 * 情報をやさしく囲む器。丸み・柔らかい影を Design Bible どおりに持つ。
 * onClick を渡すと、そのままタップ可能なカード（button）になる。
 */
export function Card({
  children,
  glass = false,
  onClick,
  className,
  "aria-label": ariaLabel,
}: CardProps) {
  const classes = [
    styles.card,
    glass ? styles.glass : "",
    onClick ? styles.interactive : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  if (onClick) {
    return (
      <button type="button" className={classes} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </button>
    );
  }

  return <div className={classes}>{children}</div>;
}
