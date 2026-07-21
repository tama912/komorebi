import { useNavigation } from "../../app/navigation";
import { BottomNav } from "../home/BottomNav";
import { MoodFace } from "../home/MoodFace";
import { levelTitle, moodOf } from "../history/historyData";
import {
  HARU_STEPS_MESSAGE,
  RECENT_DAYS,
  SUMMARY,
  THIS_WEEK,
  formatShort,
} from "./stepsData";
import styles from "./StepsScreen.module.css";

/**
 * 歩み（Steps）。
 * 「分析を見る画面」ではなく「ここまで続けてきたんだ」と自然に思える場所。
 * 数字よりも積み重ね。グラフは使わない。Morning Blue・余白・安心感。
 * 構成：サマリー → 今週 → 最近7日 → HARUメッセージ。
 */
export function StepsScreen() {
  const { navigate, reset } = useNavigation();

  const onNav = (id: string) => {
    if (id === "home") reset("home");
    else if (id === "record") navigate("history");
    else if (id === "care") navigate("care");
    else if (id === "haru") navigate("haru");
    // steps: 現在地
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>歩み</h1>
      </header>

      {/* ① サマリー（数字が主役）。 */}
      <section className={styles.summary}>
        <p className={styles.summaryLabel}>今日まで</p>
        <p className={styles.summaryBig}>
          {SUMMARY.daysSinceStart}
          <span className={styles.summaryUnit}>日</span>
        </p>
        <div className={styles.summaryRow}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{SUMMARY.recordedDays}</span>
            <span className={styles.statLabel}>記録した日</span>
          </div>
          <span className={styles.statDivider} aria-hidden />
          <div className={styles.stat}>
            <span className={styles.statValue}>{SUMMARY.streak}</span>
            <span className={styles.statLabel}>続けた日</span>
          </div>
        </div>
      </section>

      {/* ② 今週（7日分の気分を横並び）。 */}
      <section className={styles.block}>
        <p className={styles.sectionLabel}>今週</p>
        <div className={styles.card}>
          <ul className={styles.week}>
            {THIS_WEEK.map((day, i) => {
              const m = day.mood ? moodOf(day.mood) : null;
              return (
                <li key={i} className={styles.weekDay}>
                  <span
                    className={`${styles.weekFace} ${day.today ? styles.weekToday : ""}`}
                    style={m ? { background: m.tint } : undefined}
                  >
                    {m && <MoodFace expression={m.face} ink={m.ink} size={22} />}
                  </span>
                  <span className={styles.weekLabel}>{day.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ③ 最近7日（日付＋その日の一言。履歴より簡潔）。 */}
      <section className={styles.block}>
        <p className={styles.sectionLabel}>最近7日</p>
        <div className={styles.card}>
          <ul className={styles.recent}>
            {RECENT_DAYS.map((d) => (
              <li key={d.date} className={styles.recentRow}>
                <span className={styles.recentDate}>{formatShort(d.date)}</span>
                <span className={styles.recentTitle}>{levelTitle(d.level)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ④ HARUからのメッセージ。 */}
      <section className={styles.block}>
        <div className={`${styles.card} ${styles.haruCard}`}>
          <p className={styles.haruMessage}>{HARU_STEPS_MESSAGE}</p>
        </div>
      </section>

      <BottomNav active="steps" onSelect={onNav} />
    </div>
  );
}
