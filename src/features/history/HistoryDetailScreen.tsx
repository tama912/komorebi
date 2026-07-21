import { useNavigation } from "../../app/navigation";
import styles from "./HistoryDetailScreen.module.css";

/**
 * その日の詳細（プレースホルダー）。
 * 履歴カードのタップ遷移先。中身は後で実装する。
 */
export function HistoryDetailScreen() {
  const { back } = useNavigation();

  return (
    <div className={styles.screen}>
      <button
        type="button"
        className={styles.back}
        onClick={() => back()}
        aria-label="もどる"
      >
        ‹
      </button>

      <div className={styles.body}>
        <p className={styles.note}>
          この日の詳細は、
          <br />
          もう少しだけ待っててね。
        </p>
      </div>
    </div>
  );
}
