import type { ReactNode } from "react";
import styles from "./Screen.module.css";

type Align = "center" | "between" | "start";

type ScreenProps = {
  children: ReactNode;
  /** 縦方向の寄せ方。一画面一メッセージなら center が心地よい。 */
  align?: Align;
  /** 登場アニメーションを付けるか（画面遷移の入口で使う） */
  animate?: boolean;
};

/**
 * 全画面の土台。セーフエリア・読みやすい一列幅・登場フェードをまとめて担う。
 * 各画面はこの中身だけに集中できる。
 */
export function Screen({ children, align = "start", animate = true }: ScreenProps) {
  const innerClass = [
    styles.inner,
    styles[align],
    animate ? styles.enter : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles.screen}>
      <div className={innerClass}>{children}</div>
    </div>
  );
}
