import { useNavigation } from "../../app/navigation";
import { Haru } from "../../components";
import { BottomNav } from "../home/BottomNav";
import { HistoryCard } from "./HistoryCard";
import { sortedHistory } from "./historyData";
import styles from "./HistoryScreen.module.css";

/**
 * 履歴（History）。
 * 「最近の自分」を静かに振り返る場所。新しい日付が上・縦スクロールのみ。
 * カードをタップすると、その日の詳細へ（詳細は今はプレースホルダー）。
 * 検索・カレンダー・フィルター等は今回は入れない（後から足しやすい構造）。
 */
export function HistoryScreen() {
  const { navigate, reset } = useNavigation();
  const entries = sortedHistory();

  const onNav = (id: string) => {
    if (id === "home") reset("home");
    else if (id === "care") navigate("care");
    else if (id === "steps") navigate("steps");
    else if (id === "haru") navigate("haru");
    // record: 現在地
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>履歴</h1>
      </header>

      {entries.length === 0 ? (
        // 空状態：寂しくなく、これから始まる感じで。
        <div className={styles.empty}>
          <div className={styles.emptyHaru}>
            <Haru expression="relax" size={140} />
          </div>
          <p className={styles.emptyMain}>まだ記録はありません。</p>
          <p className={styles.emptySub}>今日の朝から始めてみよう。</p>
        </div>
      ) : (
        <main className={styles.list}>
          {entries.map((entry) => (
            <HistoryCard
              key={entry.id}
              entry={entry}
              onOpen={() => navigate("historyDetail")}
            />
          ))}
        </main>
      )}

      <BottomNav active="record" onSelect={onNav} />
    </div>
  );
}
