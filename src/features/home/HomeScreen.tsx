import { useState } from "react";
import { useNavigation } from "../../app/navigation";
import { Hero } from "./Hero";
import { MoodCard } from "./MoodCard";
import { CtaCard } from "./CtaCard";
import { LetterCard } from "../letter/LetterCard";
import { ConditionCard } from "./ConditionCard";
import { BottomNav } from "./BottomNav";
import type { MoodId } from "./homeData";
import styles from "./HomeScreen.module.css";

/**
 * komorebi の正式ホーム画面。
 * この画面を今後の全画面のデザイン基準にする。
 */
export function HomeScreen() {
  const { navigate } = useNavigation();
  const [mood, setMood] = useState<MoodId | null>(null);

  return (
    <div className={styles.page}>
      <Hero />

      <main className={styles.content}>
        <MoodCard selected={mood} onSelect={setMood} />
        {/* 「今の気持ちを見てみる」→ 気分選択へ */}
        <CtaCard onClick={() => navigate("mood")} />
        {/* HARUからの手紙（毎朝ひらく理由） */}
        <LetterCard />
        <ConditionCard />
      </main>

      {/* 記録→履歴、ケア→Today's Care。他タブは未実装。 */}
      <BottomNav
        active="home"
        onSelect={(id) => {
          if (id === "record") navigate("history");
          else if (id === "care") navigate("care");
          else if (id === "steps") navigate("steps");
          else if (id === "haru") navigate("haru");
        }}
      />
    </div>
  );
}
