import type { ReactNode } from "react";
import styles from "./SettingsCell.module.css";

type SettingsCellProps = {
  /** 左のアイコン（SVG） */
  icon: ReactNode;
  /** タイトル */
  title: string;
  /** 右側だけ差し替える：toggle / value / chevron のいずれか */
  right: ReactNode;
  /** 行全体を押せるようにする（規約・問い合わせ等）。無ければ非操作行（トグル行など）。 */
  onPress?: () => void;
};

/**
 * 設定の1行（Apple Settings と同じ設計）。
 * すべての行をこの1コンポーネントで描画する。要素タイプも常に div で統一し、
 * ボタン/divの差によるレイアウトのズレをなくす。
 *
 * 構造は常に：
 *   [ .left ( icon + title ) ] ── space-between ── [ .right ( 差し替えUI ) ]
 * 違うのは right に何を渡すかだけ。
 */
export function SettingsCell({ icon, title, right, onPress }: SettingsCellProps) {
  const interactive = Boolean(onPress);

  return (
    <div
      className={styles.cell}
      data-interactive={interactive ? "" : undefined}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={onPress}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onPress?.();
              }
            }
          : undefined
      }
    >
      <div className={styles.left}>
        <span className={styles.icon}>{icon}</span>
        <span className={styles.title}>{title}</span>
      </div>
      <div className={styles.right}>{right}</div>
    </div>
  );
}
