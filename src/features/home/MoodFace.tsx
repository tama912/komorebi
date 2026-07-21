/**
 * 気分フェイスの表情（目・口）だけを描くSVG。
 * 背景の円（ガラス質・影・立体感）は MoodCard 側の CSS が担う。
 */

export type FaceExpression = "joy" | "good" | "neutral" | "down" | "rest";

type MoodFaceProps = {
  expression: FaceExpression;
  /** 目・口の色 */
  ink: string;
  size?: number;
};

/** 表情ごとの口の形 */
const MOUTHS: Record<FaceExpression, string> = {
  joy: "M18 32 Q28 43 38 32",
  good: "M20 33 Q28 40 36 33",
  neutral: "M21 34.5 L35 34.5",
  down: "M20 37 Q28 31 36 37",
  rest: "M20 38 Q28 31.5 36 38",
};

export function MoodFace({ expression, ink, size = 58 }: MoodFaceProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 目 */}
      <circle cx="21" cy="25" r="2.3" fill={ink} />
      <circle cx="35" cy="25" r="2.3" fill={ink} />
      {/* 口 */}
      <path
        d={MOUTHS[expression]}
        fill="none"
        stroke={ink}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
