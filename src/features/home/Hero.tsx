import { useNavigation } from "../../app/navigation";
import heroImage from "../../assets/home/hero.png";
import styles from "./Hero.module.css";

/** 設定（歯車）アイコン。線画で控えめに。 */
function GearIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

/**
 * 上部ヒーロー＋ヘッダー。
 * 原画（hero.png）はボタン無しのクリーン素材（top02.png）から切り出しただけ。
 * 加工痕・ボカシは一切なし。焼き込みの「9:41」ステータスバーは切り落とし済みで、
 * 実機の本物のステータスバーと二重にならない。
 * ヘッダーは空色のグラデーション帯で、原画の空へそっと溶け込む（komorebiロゴ中央・設定のみ右）。
 */
export function Hero() {
  const { navigate } = useNavigation();
  return (
    <div className={styles.wrap}>
      {/* 上部の空色ヘッダー帯（前回同様の背景）。ここに komorebi ＋ 設定。 */}
      <header className={styles.bar}>
        <span className={styles.brand}>komorebi</span>
        <button
          type="button"
          className={styles.settings}
          aria-label="設定"
          onClick={() => navigate("settings")}
        >
          <GearIcon />
        </button>
      </header>

      {/* 原画（加工なし・くっきり）。帯のぶん女性は少し下がる。 */}
      <div className={styles.hero}>
        <img
          className={styles.image}
          src={heroImage}
          alt="おはようございます。今日も、あなたらしい一日になりますように。"
        />
      </div>
    </div>
  );
}
