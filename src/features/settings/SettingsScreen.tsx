import { useState, type ReactNode } from "react";
import { useNavigation } from "../../app/navigation";
import { SettingsCell } from "./SettingsCell";
import styles from "./SettingsScreen.module.css";

/* ---------------- リンク先（ダミーで可・後で差し替え） ---------------- */
const TERMS_URL = "https://komorebi.app/terms";
const CONTACT_MAIL = "mailto:support@komorebi.app?subject=komorebi%20お問い合わせ";

const APP_VERSION = "1.0.0";

/* ---------------- 通知設定の保存（最小限） ---------------- */
const NOTIFY_KEY = "komorebi.settings.notify";

function readNotify(): boolean {
  try {
    return localStorage.getItem(NOTIFY_KEY) === "1";
  } catch {
    return false;
  }
}
function writeNotify(on: boolean) {
  try {
    localStorage.setItem(NOTIFY_KEY, on ? "1" : "0");
  } catch {
    /* localStorage 不可でも設定画面は動く */
  }
}

/* ---------------- アイコン（SF Symbols 相当の線画） ---------------- */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}
// bell.badge
const BellIcon = (
  <Icon>
    <path d="M17.5 13.5a2 2 0 0 0 .5 1.3l.7.7H5.3l.7-.7a2 2 0 0 0 .5-1.3V10a5 5 0 0 1 6.2-4.85" />
    <path d="M10.3 19a1.8 1.8 0 0 0 3.4 0" />
    <circle cx="18" cy="6" r="2.6" fill="currentColor" stroke="none" />
  </Icon>
);
// circle.lefthalf.filled
const AppearanceIcon = (
  <Icon>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 4a8 8 0 0 0 0 16Z" fill="currentColor" stroke="none" />
  </Icon>
);
// doc.text
const DocIcon = (
  <Icon>
    <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7l-4-4Z" />
    <path d="M13.5 3v4H18" />
    <path d="M9 12.5h6M9 15.5h4" />
  </Icon>
);
// hand.raised
const HandIcon = (
  <Icon>
    <path d="M9.5 11V6a1.1 1.1 0 0 1 2.2 0v4.4" />
    <path d="M11.7 10.4V5a1.1 1.1 0 0 1 2.2 0v5.4" />
    <path d="M13.9 11V7a1.1 1.1 0 0 1 2.2 0v6.6a5 5 0 0 1-5 5 5 5 0 0 1-4.3-2.4l-1.2-2.1c-.5-.9.6-1.8 1.5-1.1l1.2 1V7.6a1.1 1.1 0 0 1 2.2 0" />
  </Icon>
);
// envelope
const MailIcon = (
  <Icon>
    <rect x="4" y="6" width="16" height="12" rx="2.2" />
    <path d="M4.6 7.5 12 13l7.4-5.5" />
  </Icon>
);

function Chevron() {
  return (
    <svg
      className={styles.chevron}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

/* ---------------- トグル ---------------- */
function Switch({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      className={`${styles.switch} ${on ? styles.switchOn : ""}`}
      onClick={() => onChange(!on)}
    >
      <span className={styles.knob} />
    </button>
  );
}

/**
 * 設定画面。
 * 機能一覧ではなく「安心して使えるアプリ」だと感じられる、静かなApple設定風。
 * 余白広め・情報量は最小限。項目は必要最低限のみ（時間・言語・文字サイズ等は今後）。
 */
export function SettingsScreen() {
  const { back, navigate } = useNavigation();
  const [notify, setNotify] = useState(readNotify);

  const toggleNotify = (on: boolean) => {
    setNotify(on);
    writeNotify(on);
  };

  const openUrl = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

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
        <h1 className={styles.title}>設定</h1>
      </header>

      {/* 通知・外観 */}
      <section className={styles.group}>
        <SettingsCell
          icon={BellIcon}
          title="毎日の通知"
          right={<Switch on={notify} onChange={toggleNotify} />}
        />
        <SettingsCell
          icon={AppearanceIcon}
          title="外観"
          right={<span className={styles.value}>システム設定に従う</span>}
        />
      </section>

      {/* 規約・プライバシー・お問い合わせ */}
      <section className={styles.group}>
        <SettingsCell
          icon={DocIcon}
          title="利用規約"
          right={<Chevron />}
          onPress={() => openUrl(TERMS_URL)}
        />
        <SettingsCell
          icon={HandIcon}
          title="プライバシーポリシー"
          right={<Chevron />}
          onPress={() => navigate("privacy")}
        />
        <SettingsCell
          icon={MailIcon}
          title="お問い合わせ"
          right={<Chevron />}
          onPress={() => {
            window.location.href = CONTACT_MAIL;
          }}
        />
      </section>

      {/* アプリ情報 */}
      <footer className={styles.appInfo}>
        <p className={styles.appName}>komorebi</p>
        <p className={styles.appMeta}>Version {APP_VERSION}</p>
        <p className={styles.appMeta}>© 2026 komorebi</p>
      </footer>
    </div>
  );
}
