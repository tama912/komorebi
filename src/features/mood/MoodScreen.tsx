import { useEffect, useRef, useState } from "react";
import { useNavigation } from "../../app/navigation";
import { MOODS, type MoodId } from "../home/homeData";
import { MoodFace } from "../home/MoodFace";
import { tapHaptic } from "../../lib/haptics";
import haruAvatar from "../../assets/home/haru-avatar.png";
import styles from "./MoodScreen.module.css";

type Phase = "idle" | "selected" | "thanks" | "leaving";

/**
 * 気分選択。
 * 診断を始める前に、今日の自分の気持ちをそっと認める時間。
 * 説明しすぎない。静か。余白。木漏れ日。ハル。朝。
 *
 * 選ぶ → 空気がわずかに変わる → ハルが「ありがとう。」→ フェード → 深呼吸へ。
 */
export function MoodScreen() {
  const { navigate, back } = useNavigation();
  const [selected, setSelected] = useState<MoodId | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  const handleSelect = (id: MoodId) => {
    if (phase !== "idle") return; // 選べるのは一度だけ
    tapHaptic();
    setSelected(id);
    setPhase("selected");
    timers.current.push(
      // 選んだ気持ちと、変わった空気を、少しだけ味わう
      window.setTimeout(() => setPhase("thanks"), 600),
      // 表示 → 約2秒（葉が落ちて消える）→ 画面全体を0.5秒でフェード
      window.setTimeout(() => setPhase("leaving"), 2600),
      window.setTimeout(() => navigate("breath"), 3100),
    );
  };

  return (
    <div className={styles.screen} data-mood={selected ?? undefined} data-phase={phase}>
      {/* 朝の空気（気分でわずかに変化する木漏れ日／余韻では淡いMorning Blueへ静まる） */}
      <div className={styles.ambient} aria-hidden>
        <div className={styles.sky} />
        <div className={styles.calm} />
        <div className={styles.komorebiWarm} />
        <div className={styles.komorebiCool} />
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <button
            type="button"
            className={styles.back}
            onClick={back}
            aria-label="ホームに戻る"
            disabled={phase !== "idle"}
          >
            ‹
          </button>
        </div>

        <div className={styles.intro}>
          <h1 className={styles.title}>今日の気分は？</h1>
          <p className={styles.sub}>
            今の気持ちに、
            <br />
            一番近いものを選んでみましょう。
          </p>
        </div>

        <ul className={styles.list}>
          {MOODS.map((m) => {
            const isSelected = selected === m.id;
            return (
              <li key={m.id}>
                <button
                  type="button"
                  className={`${styles.card} ${isSelected ? styles.selected : ""}`}
                  onClick={() => handleSelect(m.id)}
                  aria-pressed={isSelected}
                >
                  <span className={styles.bead} style={{ ["--tint" as string]: m.tint }}>
                    <MoodFace expression={m.face} ink={m.ink} size={44} />
                  </span>
                  <span className={styles.label}>{m.label}</span>
                  <span className={styles.check} aria-hidden>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M5 12.5l4.4 4.4L19 7.5"
                        stroke="var(--color-primary-strong)"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* ハルからの、ひとこと（余韻） */}
      <div className={styles.thanks} aria-hidden={phase !== "thanks" && phase !== "leaving"}>
        {/* 葉っぱは1枚だけ、ゆっくり落ちて、そっと消える */}
        <span className={styles.leaf} aria-hidden>
          <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 4C20 13 15 18 7 18 6 18 5 17.8 5 17.8 5 9 12 5 20 4Z" fill="#a6c8a2" />
            <path
              d="M8 16C9.5 11 13 7.5 18 6"
              stroke="#8fb98a"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        </span>

        <div className={styles.thanksInner}>
          <span className={styles.haruWrap}>
            {/* ラスターのハルに、瞬き用のまぶたを重ねる（1回だけ・約0.5秒） */}
            <svg width="92" height="92" viewBox="0 0 120 120" aria-hidden xmlns="http://www.w3.org/2000/svg">
              <image href={haruAvatar} width="120" height="120" />
              <ellipse className={styles.eyelid} cx="52" cy="44" rx="7.5" ry="8" fill="#b8ab9e" />
              <ellipse className={styles.eyelid} cx="75" cy="44" rx="7.5" ry="8" fill="#beac98" />
            </svg>
          </span>
          <p className={styles.thanksText}>ありがとう。</p>
        </div>
      </div>
    </div>
  );
}
