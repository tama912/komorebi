import type { ComponentType } from "react";
import type { ScreenId } from "./navigation";
import { HomeScreen } from "../features/home/HomeScreen";
import { BreathScreen } from "../features/breath/BreathScreen";
import { MoodScreen } from "../features/mood/MoodScreen";
import { QuestionScreen } from "../features/question/QuestionScreen";
import { ResultScreen } from "../features/result/ResultScreen";
import { CareScreen } from "../features/care/CareScreen";
import { HistoryScreen } from "../features/history/HistoryScreen";
import { HistoryDetailScreen } from "../features/history/HistoryDetailScreen";
import { SettingsScreen } from "../features/settings/SettingsScreen";
import { StepsScreen } from "../features/steps/StepsScreen";
import { HaruScreen } from "../features/haru/HaruScreen";
import { PrivacyScreen } from "../features/legal/PrivacyScreen";

/**
 * 画面レジストリ。
 * Record<ScreenId, ...> なので、ScreenId を増やしたのに登録し忘れると
 * TypeScript が教えてくれる（画面追加の取りこぼしを防ぐ）。
 */
export const screens: Record<ScreenId, ComponentType> = {
  home: HomeScreen,
  breath: BreathScreen,
  mood: MoodScreen,
  question: QuestionScreen,
  result: ResultScreen,
  care: CareScreen,
  history: HistoryScreen,
  historyDetail: HistoryDetailScreen,
  settings: SettingsScreen,
  steps: StepsScreen,
  haru: HaruScreen,
  privacy: PrivacyScreen,
};
