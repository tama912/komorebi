import { CARE_TITLE } from "../care/careData";
import { MoodFace } from "../home/MoodFace";
import {
  formatDate,
  letterPreview,
  levelTitle,
  moodOf,
  type HistoryEntry,
} from "./historyData";
import styles from "./HistoryCard.module.css";

/**
 * 履歴カード（1日1枚）。
 * 日付 / 気分 / 診断タイトル / Today's Care / HARUからの手紙(冒頭1〜2行)。
 * 情報は少なく、余白を広く。タップでその日の詳細へ。
 */
export function HistoryCard({
  entry,
  onOpen,
}: {
  entry: HistoryEntry;
  onOpen: () => void;
}) {
  const mood = moodOf(entry.mood);
  const preview = letterPreview(entry.letterId);

  return (
    <button type="button" className={styles.card} onClick={onOpen}>
      <span className={styles.date}>{formatDate(entry.date)}</span>

      {/* 気分＋その日の診断タイトル。 */}
      <div className={styles.headline}>
        <span className={styles.face} style={{ background: mood.tint }}>
          <MoodFace expression={mood.face} ink={mood.ink} size={30} />
        </span>
        <span className={styles.diag}>{levelTitle(entry.level)}</span>
      </div>

      {/* 今日のひととき */}
      <div className={styles.section}>
        <span className={styles.label}>{CARE_TITLE}</span>
        <span className={styles.value}>{entry.careTitle}</span>
      </div>

      {/* HARUからの手紙（冒頭だけ） */}
      {preview.length > 0 && (
        <div className={styles.section}>
          <span className={styles.label}>HARUからの手紙</span>
          <p className={styles.letter}>{`「${preview.join("\n")}…」`}</p>
        </div>
      )}
    </button>
  );
}
