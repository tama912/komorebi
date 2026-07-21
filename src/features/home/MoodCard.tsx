import { MoodFace } from "./MoodFace";
import { MOODS, type MoodId } from "./homeData";
import { tapHaptic } from "../../lib/haptics";
import styles from "./MoodCard.module.css";

type MoodCardProps = {
  selected: MoodId | null;
  onSelect: (id: MoodId) => void;
};

/** 小さな葉っぱ（見出しの飾り） */
function LeafMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path d="M19 5c0 8-4.5 12.5-11 12.5-1 0-2-.2-2-.2S5 8 19 5Z" fill="#9cc39a" />
    </svg>
  );
}

/**
 * 今日の気分カード。
 * 5つのフェイスから、今日の気分をひとつ選ぶ。選択状態がやさしく分かる。
 */
export function MoodCard({ selected, onSelect }: MoodCardProps) {
  return (
    <section className={styles.card} aria-label="今日の気分">
      <div className={styles.head}>
        <span className={styles.title}>
          <LeafMark />
          今日の気分は？
        </span>
        <span className={styles.hint}>タップして選択</span>
      </div>

      <div className={styles.faces}>
        {MOODS.map((mood) => {
          const isSelected = selected === mood.id;
          return (
            <button
              key={mood.id}
              type="button"
              className={`${styles.face} ${isSelected ? styles.selected : ""}`}
              onClick={() => {
                tapHaptic();
                onSelect(mood.id);
              }}
              aria-pressed={isSelected}
            >
              <span className={styles.faceArt} style={{ ["--tint" as string]: mood.tint }}>
                <MoodFace expression={mood.face} ink={mood.ink} size={58} />
              </span>
              <span className={styles.faceLabel}>{mood.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
