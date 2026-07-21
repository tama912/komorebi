/**
 * 触覚フィードバック。
 *
 * 「触ったら気持ちいい」を支える最後のひと押し。
 * - Web Vibration API（Android / PWA）に対応。
 * - iOS Safari は Vibration 非対応のため、ここでは安全に何もしない。
 *   Capacitor 導入後に `Haptics.impact({ style: ImpactStyle.Light })` へ差し替える。
 */
export function tapHaptic(): void {
  if (typeof navigator === "undefined") return;
  if ("vibrate" in navigator) {
    // ごく短い、そっとした振動
    navigator.vibrate?.(8);
  }
}
