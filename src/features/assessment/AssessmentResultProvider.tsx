import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AssessmentResult } from "./assessment";

/**
 * 集計結果の受け渡し。
 * 保持するのは「集計済みの AssessmentResult」だけ。
 * 回答(Answers)や質問(QUESTIONS)は一切持たない＝結果画面は質問を知らない。
 */
type AssessmentResultValue = {
  result: AssessmentResult | null;
  setResult: (result: AssessmentResult) => void;
  clear: () => void;
};

const AssessmentResultContext = createContext<AssessmentResultValue | null>(null);

export function AssessmentResultProvider({ children }: { children: ReactNode }) {
  const [result, setResultState] = useState<AssessmentResult | null>(null);

  const setResult = useCallback((next: AssessmentResult) => {
    setResultState(next);
  }, []);

  const clear = useCallback(() => setResultState(null), []);

  const value = useMemo<AssessmentResultValue>(
    () => ({ result, setResult, clear }),
    [result, setResult, clear],
  );

  return (
    <AssessmentResultContext.Provider value={value}>
      {children}
    </AssessmentResultContext.Provider>
  );
}

export function useAssessmentResult(): AssessmentResultValue {
  const ctx = useContext(AssessmentResultContext);
  if (!ctx) {
    throw new Error(
      "useAssessmentResult は AssessmentResultProvider の内側で使ってください",
    );
  }
  return ctx;
}
