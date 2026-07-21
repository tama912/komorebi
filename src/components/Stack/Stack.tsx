import type { CSSProperties, ReactNode } from "react";
import styles from "./Stack.module.css";

/** トークンの余白スケール（--space-*）に対応 */
type Gap = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

type StackProps = {
  children: ReactNode;
  /** 子要素の間隔。トークンの --space-{gap} を使う。 */
  gap?: Gap;
  /** 横並びにするか */
  row?: boolean;
  /** 交差軸の寄せ */
  align?: "center" | "stretch";
  className?: string;
};

/**
 * 余白を数値で散らかさず、トークンで一貫させるためのレイアウト器。
 * 「余白を大胆に使う」を安全に守るための土台。
 */
export function Stack({
  children,
  gap = 4,
  row = false,
  align = "stretch",
  className,
}: StackProps) {
  const classes = [
    styles.stack,
    row ? styles.row : "",
    styles[align],
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const style = { gap: `var(--space-${gap})` } as CSSProperties;

  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
}
