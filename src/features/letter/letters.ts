/**
 * HARUからの手紙。
 * komorebi の一番大切な体験 —「今日はHARUがどんな手紙を書いてくれたんだろう」。
 * 情報ではなく気持ちを届ける。読んだあと「頑張ろう」ではなく「あ、朝だ。」と思える温度で。
 *
 * HARU Letter Bible v1.0 最優先：
 *   HARUは「朝、そっと隣にいる小さな存在」。ユーザーを見るのではなく、同じ景色を見ている。
 *   話すのは「今ここにあるもの」だけ＝景色・空気・季節・光・風・雨・葉っぱ・木漏れ日・湯気・朝・静けさ。
 *   励まさない／説教しない／アドバイスしない／評価しない／未来を約束しない／過去を否定しない。
 *   構成：あいさつ → 景色 → 小さな気付き → 締め。短く・余白を大切に。
 *
 * 本文は作者（ユーザー）の言葉をそのまま保持する。
 * データは配列で管理。将来 365通・季節/天気/イベント限定・AI生成へ拡張できるよう、
 * Letter に任意メタ（season / weather / event / source）を持てる形にしている。
 */

export type Season = "spring" | "summer" | "autumn" | "winter";
export type Weather = "sunny" | "cloudy" | "rain" | "snow";
export type LetterSource = "curated" | "ai";

export type Letter = {
  id: number;
  /** 本文。あいさつ→景色→気付き→締め。改行・余白ふくめてそのまま表示。 */
  body: string;
  /** 以下は将来の出し分け用（今は未使用でよい）。 */
  season?: Season;
  weather?: Weather;
  event?: string;
  source?: LetterSource;
};

/** 便箋の種類。違いはごく小さく（気付く人だけ気付く程度）。 */
export type Paper = "white" | "cream" | "blue" | "komorebi" | "rain";

export const PAPERS: Paper[] = ["white", "cream", "blue", "komorebi", "rain"];

/** 手紙（すべて curated＝手書き）。 */
export const LETTERS: Letter[] = [
  {
    id: 1,
    source: "curated",
    body: `おはよう。

朝の光が
ゆっくり部屋に入ってきたよ。

今日も静かな始まり。

またあとでね。`,
  },
  {
    id: 2,
    source: "curated",
    body: `風が少しだけ
葉っぱを揺らしてる。

急がなくても、

朝はちゃんと
進んでいくね。`,
  },
  {
    id: 3,
    source: "curated",
    body: `窓の向こうが
少し明るくなってきたよ。

新しい朝は

いつも静かに
始まるね。`,
  },
  {
    id: 4,
    source: "curated",
    body: `今日は
鳥の声が聞こえる朝。

少し耳をすませると

小さな音が
増えていくよ。`,
  },
  {
    id: 5,
    source: "curated",
    body: `あたたかい飲み物が
似合いそうな朝だね。

湯気も
ゆっくり空へ。

いい朝になりそう。`,
  },
  {
    id: 6,
    source: "curated",
    body: `雲が少しだけ
空を歩いてる。

光も影も

今日はどちらも
きれいだね。`,
  },
  {
    id: 7,
    source: "curated",
    body: `木漏れ日が
少しずつ増えてきたよ。

森も

目を覚ましているみたい。`,
  },
  {
    id: 8,
    source: "curated",
    body: `今日は
風がやさしいね。

カーテンも

ゆっくり揺れてる。`,
  },
  {
    id: 9,
    source: "curated",
    body: `朝の空気は

少しひんやり。

深呼吸すると

季節が近くなるね。`,
  },
  {
    id: 10,
    source: "curated",
    body: `何も起きていない朝。

そんな時間も

案外、
好きだったりするよ。`,
  },
  {
    id: 11,
    source: "curated",
    body: `窓辺に光が
集まってきたね。

今日も一日、

ゆっくり始めよう。`,
  },
  {
    id: 12,
    source: "curated",
    body: `葉っぱのすき間から

光がこぼれてる。

朝だけの景色って

少し特別だね。`,
  },
  {
    id: 13,
    weather: "cloudy",
    source: "curated",
    body: `今日は
少し曇り空。

やわらかい色の朝も

悪くないね。`,
  },
  {
    id: 14,
    source: "curated",
    body: `小さな風が

部屋の中まで
遊びに来たよ。

また会えたね。`,
  },
  {
    id: 15,
    source: "curated",
    body: `静かな朝。

時計の音まで

少しゆっくり
聞こえる気がする。`,
  },
  {
    id: 16,
    source: "curated",
    body: `木の葉が

光をゆらゆら
運んでる。

今日もきれいだね。`,
  },
  {
    id: 17,
    source: "curated",
    body: `空を見たら

青が少しだけ
増えていたよ。

朝は少しずつ
色づいていくね。`,
  },
  {
    id: 18,
    source: "curated",
    body: `今日の空気は

少しやわらかい。

肩の力まで

ふわっと軽くなるね。`,
  },
  {
    id: 19,
    source: "curated",
    body: `窓を開けると

風が
あいさつしてくれたよ。

いってらっしゃい。`,
  },
  {
    id: 20,
    source: "curated",
    body: `今日も朝が来たね。

それだけで

十分うれしい朝も
あるよ。

またあとでね。`,
  },
  {
    id: 21,
    weather: "rain",
    source: "curated",
    body: `雨の音で
朝が始まったよ。

今日はゆっくり
歩いていこう。`,
  },
  {
    id: 22,
    weather: "rain",
    source: "curated",
    body: `窓についた雨粒が

外の景色を
少しだけやわらかくしてる。`,
  },
  {
    id: 23,
    weather: "cloudy",
    source: "curated",
    body: `曇り空の朝。

光は少ないけれど、

静けさは
いつもより多いね。`,
  },
  {
    id: 24,
    weather: "rain",
    source: "curated",
    body: `傘を開く音が
どこかで聞こえたよ。

今日も一日が
始まるね。`,
  },
  {
    id: 25,
    weather: "rain",
    source: "curated",
    body: `雨の日は

葉っぱの色が
少し深く見えるね。`,
  },
  {
    id: 26,
    weather: "cloudy",
    source: "curated",
    body: `今日は空が
少し眠そう。

そんな朝も
好きだよ。`,
  },
  {
    id: 27,
    weather: "rain",
    source: "curated",
    body: `窓ガラスを伝う雨。

ひとつずつ
ゆっくり流れていくね。`,
  },
  {
    id: 28,
    weather: "rain",
    source: "curated",
    body: `雨の音だけが

部屋の中まで
届いてきたよ。`,
  },
  {
    id: 29,
    weather: "rain",
    source: "curated",
    body: `今日は
しっとりした空気。

深呼吸すると
少し落ち着くね。`,
  },
  {
    id: 30,
    weather: "cloudy",
    source: "curated",
    body: `雲の向こうにも

ちゃんと朝は
広がっているよ。`,
  },
  {
    id: 31,
    weather: "cloudy",
    source: "curated",
    body: `少し暗い朝。

そのぶん
灯りがやさしく見えるね。`,
  },
  {
    id: 32,
    weather: "rain",
    source: "curated",
    body: `木の枝から

雨がぽとり。

小さな音が
朝に響いたよ。`,
  },
  {
    id: 33,
    source: "curated",
    body: `今日は
空が静かだね。

森も少しだけ
ゆっくりしてる。`,
  },
  {
    id: 34,
    weather: "rain",
    source: "curated",
    body: `雨上がりの匂い。

季節が少しだけ
近くなった気がする。`,
  },
  {
    id: 35,
    weather: "rain",
    source: "curated",
    body: `水たまりに

空が映ってる。

今日は
そんな景色の日。`,
  },
  {
    id: 36,
    weather: "rain",
    source: "curated",
    body: `雨粒が
葉っぱを揺らしてる。

小さな朝の音だね。`,
  },
  {
    id: 37,
    weather: "cloudy",
    source: "curated",
    body: `曇りの日は

光がやさしい。

部屋も少しだけ
静かに見えるね。`,
  },
  {
    id: 38,
    weather: "cloudy",
    source: "curated",
    body: `今日は

遠くの景色が
少しかすんでる。

そんな朝もきれい。`,
  },
  {
    id: 39,
    weather: "rain",
    source: "curated",
    body: `雫がひとつ、

またひとつ。

朝はゆっくり
動き始めてるよ。`,
  },
  {
    id: 40,
    weather: "rain",
    source: "curated",
    body: `雨も
曇りも

今日だけの景色。

またあとでね。`,
  },
  {
    id: 41,
    source: "curated",
    body: `木漏れ日が
少しずつ増えてきたよ。

森も
朝の準備をしてるみたい。`,
  },
  {
    id: 42,
    source: "curated",
    body: `葉っぱの間を

風が通り抜けたよ。

今日もいい音。`,
  },
  {
    id: 43,
    source: "curated",
    body: `朝の森は

まだ少し眠そう。

光だけが
先に歩いてるね。`,
  },
  {
    id: 44,
    source: "curated",
    body: `小さな葉っぱが

風に合わせて
揺れてるよ。

見ているだけで
心地いいね。`,
  },
  {
    id: 45,
    source: "curated",
    body: `光が木々の間から

少しずつ
こぼれてきたよ。

今日だけの模様だね。`,
  },
  {
    id: 46,
    source: "curated",
    body: `草の上には

朝露が残ってる。

きらきら光ってるよ。`,
  },
  {
    id: 47,
    source: "curated",
    body: `森の空気は

今日も
やわらかいね。

深く吸いたくなる朝。`,
  },
  {
    id: 48,
    source: "curated",
    body: `風が通るたび

葉っぱが
小さく手を振ってるみたい。`,
  },
  {
    id: 49,
    source: "curated",
    body: `木の影が

少しずつ
伸びてきたよ。

朝が動き始めてるね。`,
  },
  {
    id: 50,
    source: "curated",
    body: `今日は

木漏れ日が
よく笑ってる。`,
  },
  {
    id: 51,
    source: "curated",
    body: `森の奥から

鳥の声が聞こえるよ。

朝の合図みたいだね。`,
  },
  {
    id: 52,
    source: "curated",
    body: `風が止まると

森まで
静かになるね。`,
  },
  {
    id: 53,
    source: "curated",
    body: `葉っぱの色が

朝の光で
少し明るく見えるよ。`,
  },
  {
    id: 54,
    source: "curated",
    body: `今日の風は

ゆっくり歩くのが
好きみたい。`,
  },
  {
    id: 55,
    source: "curated",
    body: `木漏れ日は

同じ形にならないね。

だから毎日、
少し違う景色。`,
  },
  {
    id: 56,
    source: "curated",
    body: `森を歩くと

光と影が

交代しながら
迎えてくれるよ。`,
  },
  {
    id: 57,
    source: "curated",
    body: `葉っぱが一枚

ゆっくり
地面へ降りていったよ。`,
  },
  {
    id: 58,
    source: "curated",
    body: `木の幹にも

朝の光が
届いてきたね。`,
  },
  {
    id: 59,
    source: "curated",
    body: `風の通り道は

目には見えないけれど、

葉っぱが
教えてくれるよ。`,
  },
  {
    id: 60,
    source: "curated",
    body: `今日も森には

いつもの朝。

また会えたね。`,
  },
  {
    id: 61,
    season: "spring",
    source: "curated",
    body: `春の風が

少しだけ
やわらかくなってきたよ。

季節が
歩き始めたみたい。`,
  },
  {
    id: 62,
    season: "spring",
    source: "curated",
    body: `小さな花が

今日も
空を見上げてるよ。`,
  },
  {
    id: 63,
    season: "spring",
    source: "curated",
    body: `新しい葉っぱが

光を集めてる。

春は少し
忙しそうだね。`,
  },
  {
    id: 64,
    season: "spring",
    source: "curated",
    body: `あたたかい風が

森の中を
ゆっくり歩いてるよ。`,
  },
  {
    id: 65,
    source: "curated",
    body: `空の青が

少しずつ
濃くなってきたね。`,
  },
  {
    id: 66,
    season: "summer",
    source: "curated",
    body: `夏の光は

今日もまっすぐ。

木陰が
気持ちいい朝だよ。`,
  },
  {
    id: 67,
    source: "curated",
    body: `葉っぱの間から

まぶしい光が
こぼれてる。`,
  },
  {
    id: 68,
    season: "summer",
    source: "curated",
    body: `蝉の声が

遠くから
聞こえてきたよ。

夏が来たね。`,
  },
  {
    id: 69,
    season: "summer",
    source: "curated",
    body: `入道雲が

ゆっくり
空を歩いてる。`,
  },
  {
    id: 70,
    source: "curated",
    body: `冷たい風が

少しだけ
うれしい朝だね。`,
  },
  {
    id: 71,
    season: "autumn",
    source: "curated",
    body: `木の葉が

少し色づいてきたよ。

秋が近いね。`,
  },
  {
    id: 72,
    source: "curated",
    body: `風が吹くたび

葉っぱが
やさしく踊ってる。`,
  },
  {
    id: 73,
    season: "autumn",
    source: "curated",
    body: `今日は

空が少し高いね。

秋らしい朝。`,
  },
  {
    id: 74,
    season: "autumn",
    source: "curated",
    body: `どんぐりが

ひとつ落ちた音。

季節は
静かに進んでる。`,
  },
  {
    id: 75,
    season: "autumn",
    source: "curated",
    body: `夕方が

少し早く
来るようになったね。`,
  },
  {
    id: 76,
    season: "winter",
    source: "curated",
    body: `冬の空気は

少しだけ
透き通ってる。`,
  },
  {
    id: 77,
    season: "winter",
    source: "curated",
    body: `白い息が

朝の空へ
ゆっくり溶けていく。`,
  },
  {
    id: 78,
    source: "curated",
    body: `木々も

今日は少し
静かに見えるね。`,
  },
  {
    id: 79,
    season: "winter",
    source: "curated",
    body: `朝日が

冷たい空気を
少しずつ温めてる。`,
  },
  {
    id: 80,
    source: "curated",
    body: `どの季節にも

朝があるね。

また会えた。`,
  },
  {
    id: 81,
    source: "curated",
    body: `今日も朝だね。

窓の向こうは
いつもの景色。

また会えたね。`,
  },
  {
    id: 82,
    source: "curated",
    body: `今日も風が

ゆっくり通り過ぎたよ。

それだけで
十分な朝。`,
  },
  {
    id: 83,
    source: "curated",
    body: `部屋の中にも

少しずつ
光が広がってきたね。`,
  },
  {
    id: 84,
    source: "curated",
    body: `今日は

静かな音が
よく聞こえる朝。`,
  },
  {
    id: 85,
    source: "curated",
    body: `空は

今日も変わらず
そこにあるね。`,
  },
  {
    id: 86,
    source: "curated",
    body: `木漏れ日が

床に
丸い模様を作ってるよ。`,
  },
  {
    id: 87,
    source: "curated",
    body: `今日は

風も
ゆっくり歩いてるみたい。`,
  },
  {
    id: 88,
    source: "curated",
    body: `朝の光は

何度見ても
少し新しいね。`,
  },
  {
    id: 89,
    source: "curated",
    body: `葉っぱが

小さく揺れたよ。

今日最初の
あいさつかな。`,
  },
  {
    id: 90,
    source: "curated",
    body: `遠くで

鳥が鳴いてる。

森も起きたみたい。`,
  },
  {
    id: 91,
    source: "curated",
    body: `光が

部屋の隅まで
届いてきたよ。`,
  },
  {
    id: 92,
    source: "curated",
    body: `今日の空気は

少しだけ
やわらかいね。`,
  },
  {
    id: 93,
    source: "curated",
    body: `木々の間を

風が
通り抜けていく。

今日も気持ちいい音。`,
  },
  {
    id: 94,
    source: "curated",
    body: `雲が

ゆっくり流れてる。

急いでない空だね。`,
  },
  {
    id: 95,
    source: "curated",
    body: `今日は

少しだけ
空を見上げてみたよ。`,
  },
  {
    id: 96,
    source: "curated",
    body: `朝の景色は

毎日少しだけ
違うね。`,
  },
  {
    id: 97,
    source: "curated",
    body: `今日も

木漏れ日が
ここまで届いたよ。`,
  },
  {
    id: 98,
    source: "curated",
    body: `また新しい朝。

ゆっくり始まってるね。`,
  },
  {
    id: 99,
    source: "curated",
    body: `ここにいると

季節が少しずつ
動いていくのが見えるよ。`,
  },
  {
    id: 100,
    source: "curated",
    body: `今日もありがとう。

また明日の朝、

ここで待ってるね。`,
  },
];

/** 起動ごとに、ランダムで1通（同じ手紙が続いても問題ない）。 */
export function pickLetter(): Letter {
  return LETTERS[Math.floor(Math.random() * LETTERS.length)];
}

/** 便箋も、そっとランダムで。 */
export function pickPaper(): Paper {
  return PAPERS[Math.floor(Math.random() * PAPERS.length)];
}
