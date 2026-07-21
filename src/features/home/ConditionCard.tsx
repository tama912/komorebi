import { MetricIcon } from "./icons";
import { CONDITIONS } from "./homeData";
import styles from "./ConditionCard.module.css";

/** 見出しの小さな棒グラフアイコン */
function ChartMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <g fill="#8fb0c9">
        <rect x="4" y="12" width="3.4" height="7" rx="1" />
        <rect x="10.3" y="8" width="3.4" height="11" rx="1" />
        <rect x="16.6" y="5" width="3.4" height="14" rx="1" />
      </g>
    </svg>
  );
}

/**
 * 今日のコンディションカード。
 * こころ・からだ・睡眠・活動を、細い区切り線で4分割。
 */
export function ConditionCard() {
  return (
    <section className={styles.card} aria-label="今日のコンディション">
      <div className={styles.head}>
        <span className={styles.title}>
          <ChartMark />
          今日のコンディション
        </span>
        <span className={styles.compare}>昨日との比較</span>
      </div>

      <div className={styles.grid}>
        {CONDITIONS.map((c) => (
          <div key={c.id} className={styles.metric}>
            <span className={styles.label}>{c.label}</span>

            <span className={styles.value}>
              <MetricIcon name={c.icon} color={c.iconColor} size={20} />
              <span className={styles.number}>{c.value}</span>
              <span className={styles.unit}>%</span>
            </span>

            <span
              className={styles.pill}
              style={{ background: c.levelTint, color: c.levelInk }}
            >
              {c.level}
            </span>

            <span className={styles.diff}>{c.diff}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
