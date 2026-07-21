import styles from "./CtaCard.module.css";

type CtaCardProps = {
  onClick: () => void;
};

/**
 * メインCTA。「今の気持ちを見てみる」。
 * カード全体が押せる。青を基調に、控えめなグラデーションで。
 */
export function CtaCard({ onClick }: CtaCardProps) {
  return (
    <button
      type="button"
      className={styles.card}
      onClick={onClick}
      aria-label="今の気持ちを見てみる。約1分で、心のコンディションをチェックできます。"
    >
      <span className={styles.body}>
        <span className={styles.eyebrow}>
          <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden xmlns="http://www.w3.org/2000/svg">
            <path d="M19 5c0 8-4.5 12.5-11 12.5-1 0-2-.2-2-.2S5 8 19 5Z" fill="rgba(255,255,255,0.9)" />
          </svg>
          今日の自分を知る
        </span>
        <span className={styles.title}>今の気持ちを見てみる</span>
        <span className={styles.note}>約1分で、心のコンディションをチェックできます</span>
      </span>

      <span className={styles.arrow} aria-hidden>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M5 12h13M13 6.5 18.5 12 13 17.5"
            stroke="var(--color-primary-strong)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}
