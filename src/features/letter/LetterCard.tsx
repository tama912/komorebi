import { useState } from "react";
import avatar from "../../assets/home/haru-avatar.png";
import { pickLetter, pickPaper } from "./letters";
import styles from "./LetterCard.module.css";

/**
 * HARUからの手紙。
 * 「文章を読むUI」ではなく「一通の手紙が届く体験」。
 * 起動ごとにランダムで1通・便箋もそっと変わる。スクロール不要で読み切れる長さ。
 * Apple Journal / Calm のような、静かで美しい一枚。
 */
export function LetterCard() {
  const [letter] = useState(pickLetter);
  const [paper] = useState(pickPaper);

  return (
    <section
      className={styles.letter}
      data-paper={paper}
      aria-label="HARUからの手紙"
    >
      {/* 差出人が伝わる見出し（誰から届いたのか）。 */}
      <div className={styles.head}>
        <span className={styles.avatar} aria-hidden>
          <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
            <image href={avatar} width="120" height="120" />
            <ellipse className={styles.eyelid} cx="52" cy="44" rx="8" ry="8.5" fill="#b8ab9e" />
            <ellipse className={styles.eyelid} cx="75" cy="44" rx="8" ry="8.5" fill="#beac98" />
          </svg>
        </span>
        <span className={styles.eyebrow}>HARUからの手紙</span>
      </div>

      {/* 本文（大きめの文字・広い行間・大胆な余白）。 */}
      <p className={styles.body}>{letter.body}</p>

      {/* 署名。 */}
      <p className={styles.sign}>— HARU</p>
    </section>
  );
}
