import { useNavigation } from "../../app/navigation";
import { PRIVACY } from "./legalContent";
import styles from "./PrivacyScreen.module.css";

/**
 * プライバシーポリシー（アプリ内ページ）。
 * 設定 → プライバシーポリシー から開く。静かに、ゆっくり読めるレイアウト。
 */
export function PrivacyScreen() {
  const { back } = useNavigation();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button
          type="button"
          className={styles.back}
          onClick={() => back()}
          aria-label="もどる"
        >
          ‹
        </button>
        <h1 className={styles.title}>{PRIVACY.title}</h1>
      </header>

      <div className={styles.content}>
        <p className={styles.intro}>{PRIVACY.intro}</p>

        {PRIVACY.sections.map((s) => (
          <section key={s.heading} className={styles.section}>
            <h2 className={styles.heading}>{s.heading}</h2>
            <p className={styles.body}>{s.body}</p>
            {s.heading === "お問い合わせ" && (
              <p className={styles.contact}>
                <a href={`mailto:${PRIVACY.contact}`}>{PRIVACY.contact}</a>
              </p>
            )}
          </section>
        ))}

        <p className={styles.updated}>最終更新：{PRIVACY.updated}</p>
      </div>
    </div>
  );
}
