/**
 * Today's Care —「今日のひととき」。
 * ToDoリストではなく、一枚のポスターを眺めるような体験。
 * 起動するたび、今日の主役を1件だけ見せる（一覧はしない）。
 * Design Bible / HARU Character Bible 最優先。
 */

import sceneWindow from "../../assets/care/scenes/bg10.jpg";
import sceneForestPath from "../../assets/care/scenes/bg01.jpg";
import sceneMug from "../../assets/care/scenes/bg09.jpg";
import sceneBook from "../../assets/care/scenes/bg06.jpg";
import scenePlant from "../../assets/care/scenes/bg05.jpg";
import sceneStream from "../../assets/care/scenes/bg04.jpg";
import sceneKomorebi from "../../assets/care/scenes/bg07.jpg";
import sceneBench from "../../assets/care/scenes/bg08.jpg";
import sceneSky from "../../assets/care/scenes/bg03.jpg";
// 雨の情景はまだ素材が無いため、静かな水辺の情景で代用（要・専用イラスト）。
import sceneRain from "../../assets/care/scenes/bg02.jpg";

/** 上部の小見出し。 */
export const CARE_TITLE = "今日のひととき";

/** 今日のひとときの1件。 */
export type Care = {
  /** 誘いの言葉（説明ではなく、朝の空気そのもの） */
  title: string;
  /** そっと添える一言（\n で改行） */
  description: string;
  /** 情景イラスト（主役） */
  image: string;
  /** ハルの一言（5〜15文字・説明も励ましも命令もしない） */
  haru: string;
};

/**
 * 今日のひとときの一覧（データは配列で管理）。
 * どの情景も Morning Blue・木漏れ日・静かな空気。言葉は感覚だけ。
 */
export const TODAYS_CARE: Care[] = [
  {
    title: "窓を開けて、朝の空気を。",
    description: "光と風が、\nそっと入ってくる。",
    image: sceneWindow,
    haru: "ここにいるね。",
  },
  {
    title: "外の空気を、吸いに。",
    description: "緑のにおいが、\n胸をひらく。",
    image: sceneForestPath,
    haru: "いい風だね。",
  },
  {
    title: "あたたかい時間を、ひとくち。",
    description: "湯気も、\nゆっくり流れている。",
    image: sceneMug,
    haru: "ほっとするね。",
  },
  {
    title: "今日は、二ページだけ。",
    description: "続きは、\nまた明日でもいい。",
    image: sceneBook,
    haru: "ゆっくりでいいよ。",
  },
  {
    title: "緑を、眺めてみる。",
    description: "静かな時間も、\nちゃんと育っている。",
    image: scenePlant,
    haru: "きれいだね。",
  },
  {
    title: "水の音を、聞いてみる。",
    description: "流れるものは、\n流れていく。",
    image: sceneStream,
    haru: "耳をすましてみよう。",
  },
  {
    title: "光の中を、歩いてみる。",
    description: "今日の景色は、\n今日だけのもの。",
    image: sceneKomorebi,
    haru: "あったかいね。",
  },
  {
    title: "少しだけ、座ってみる。",
    description: "急がない時間も、\n悪くない。",
    image: sceneBench,
    haru: "ひとやすみ。",
  },
  {
    title: "空を見上げてみる。",
    description: "雲は今日も、\n流れている。",
    image: sceneSky,
    haru: "いい空だね。",
  },
  {
    title: "雨の音を、聞いてみる。",
    description: "静かな日が、\nあってもいい。",
    image: sceneRain,
    haru: "今日は静かだね。",
  },
];

/** その日の、たった一つのひととき（同じ日は同じ。翌朝そっと変わる）。 */
export function todaysCare(date: Date = new Date()): Care {
  const dayIndex = Math.floor(date.getTime() / 86_400_000);
  return TODAYS_CARE[dayIndex % TODAYS_CARE.length];
}

/* ---------------- 「できたよ」のあと ---------------- */

/** 達成ではなく、「今日も自分を大切にできた」という安心で終わる。 */
export const DONE_TITLE = "今日も、自分を\n大切にできたね。";
export const DONE_NOTE = "それで、じゅうぶん。";
export const HARU_DONE_WORD = "またあとで。";
