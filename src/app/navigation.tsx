import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * 画面ID。
 * Experience Flow（ホーム→気分→診断→結果→ケア）を見据えている。
 * 新しい画面を足すときは、ここに1語を加えて screens レジストリに登録するだけ。
 */
export type ScreenId =
  | "home"
  | "breath"
  | "mood"
  | "question"
  | "result"
  | "care"
  | "history"
  | "historyDetail"
  | "settings"
  | "steps"
  | "haru"
  | "privacy";

/**
 * 軽量ナビゲーション。
 * 外部ルーターは入れず、履歴スタックだけを持つ最小構成。
 * 「戻る」がやさしく効くことを大切にする。
 */
type NavigationValue = {
  current: ScreenId;
  canGoBack: boolean;
  navigate: (to: ScreenId) => void;
  back: () => void;
  reset: (to?: ScreenId) => void;
};

const NavigationContext = createContext<NavigationValue | null>(null);

type NavigationProviderProps = {
  children: ReactNode;
  initial?: ScreenId;
};

export function NavigationProvider({
  children,
  initial = "home",
}: NavigationProviderProps) {
  const [stack, setStack] = useState<ScreenId[]>([initial]);

  const navigate = useCallback((to: ScreenId) => {
    setStack((prev) => [...prev, to]);
  }, []);

  const back = useCallback(() => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const reset = useCallback((to: ScreenId = "home") => {
    setStack([to]);
  }, []);

  const value = useMemo<NavigationValue>(
    () => ({
      current: stack[stack.length - 1],
      canGoBack: stack.length > 1,
      navigate,
      back,
      reset,
    }),
    [stack, navigate, back, reset],
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

/** 画面側から遷移を扱うためのフック */
export function useNavigation(): NavigationValue {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error("useNavigation は NavigationProvider の内側で使ってください");
  }
  return ctx;
}
