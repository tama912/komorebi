/**
 * 時間・日付まわりのユーティリティ。
 * komorebi は「朝を迎える」体験なので、時間帯で言葉をやさしく変える。
 */

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"] as const;

/** 時間帯に合わせた挨拶。責めない・励ましすぎない、静かな言葉。 */
export function greeting(date: Date = new Date()): string {
  const h = date.getHours();
  if (h < 4) return "こんばんは";
  if (h < 11) return "おはよう";
  if (h < 18) return "こんにちは";
  return "こんばんは";
}

/** 「7月19日 土曜日」の形式 */
export function formatDate(date: Date = new Date()): string {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = WEEKDAYS[date.getDay()];
  return `${month}月${day}日 ${weekday}曜日`;
}
