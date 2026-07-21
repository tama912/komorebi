import { Button, Haru } from "../../components";
import { SeasonBackdrop } from "./SeasonBackdrop";
import { DONE_NOTE, DONE_TITLE, HARU_DONE_WORD } from "./careData";
import styles from "./OkaeriScreen.module.css";

/**
 * おかえり画面（内部名 OkaeriScreen）。
 * 「処理が完了しました」ではなく「HARUのいる場所へ帰ってきた」と感じる場所。
 * 達成感は演出しない。静かに「今日も、ここまで来たね」を伝える。
 *
 * 構成：背景 → HARU → メイン → サブ →（— HARU ／ またあとで。）→ ホームへ。
 * 情報は増やさない。ユーザー向けの「おかえり」見出しは出さない（役割としての内部名）。
 */
export function OkaeriScreen({ onHome }: { onHome: () => void }) {
  return (
    <div className={styles.screen}>
      <SeasonBackdrop season="spring" />

      {/* HARU・メイン・サブを、ひとつのまとまりに（重心はすこし上へ）。 */}
      <div className={styles.cluster}>
        <div className={styles.haru}>
          <Haru expression="relax" size={148} />
        </div>

        <p className={styles.main}>{DONE_TITLE}</p>
        <p className={styles.sub}>{DONE_NOTE}</p>

        {/* 手紙の最後の署名と、締めの言葉。ひとつの締めとして。 */}
        <div className={styles.closing}>
          <p className={styles.sign}>— HARU</p>
          <p className={styles.farewell}>{HARU_DONE_WORD}</p>
        </div>
      </div>

      {/* 紙の上にそっと置かれたボタン（白・ごく薄い影・静かな存在感）。 */}
      <div className={styles.actions}>
        <Button
          variant="soft"
          fullWidth
          className={styles.homeBtn}
          onClick={onHome}
        >
          ホームへ
        </Button>
      </div>
    </div>
  );
}
