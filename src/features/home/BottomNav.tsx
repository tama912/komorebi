import type { ComponentType } from "react";
import {
  CareNavIcon,
  HaruNavIcon,
  HomeNavIcon,
  RecordNavIcon,
  StepsNavIcon,
} from "./icons";
import styles from "./BottomNav.module.css";

type NavItem = {
  id: string;
  label: string;
  Icon: ComponentType<{ size?: number }>;
};

const ITEMS: NavItem[] = [
  { id: "home", label: "ホーム", Icon: HomeNavIcon },
  { id: "record", label: "記録", Icon: RecordNavIcon },
  { id: "care", label: "ケア", Icon: CareNavIcon },
  { id: "steps", label: "歩み", Icon: StepsNavIcon },
  { id: "haru", label: "ハル", Icon: HaruNavIcon },
];

type BottomNavProps = {
  active: string;
  onSelect: (id: string) => void;
};

/**
 * 下部ナビゲーション。
 * すべて同じ太さの線画。真ん中を浮かせない・青い丸ボタンにしない。
 */
export function BottomNav({ active, onSelect }: BottomNavProps) {
  return (
    <nav className={styles.nav} aria-label="メインナビゲーション">
      <ul className={styles.list}>
        {ITEMS.map(({ id, label, Icon }) => {
          const isActive = id === active;
          return (
            <li key={id} className={styles.item}>
              <button
                type="button"
                className={`${styles.button} ${isActive ? styles.active : ""}`}
                onClick={() => onSelect(id)}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon size={24} />
                <span className={styles.label}>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
