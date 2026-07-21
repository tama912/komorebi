/**
 * ホームで使うアイコン群。
 * ナビは「すべて同じ太さの線画」。真ん中を浮かせたり丸ボタンにしない。
 * 線画は currentColor を使い、色は CSS 側で制御する。
 */

type LineIconProps = {
  size?: number;
};

const line = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  xmlns: "http://www.w3.org/2000/svg",
});

/* ---------------- ナビゲーション（線画・均一） ---------------- */

export function HomeNavIcon({ size = 24 }: LineIconProps) {
  return (
    <svg {...line(size)}>
      <path d="M4 11.2 L12 4.5 L20 11.2" />
      <path d="M6 10v9h12v-9" />
    </svg>
  );
}

export function RecordNavIcon({ size = 24 }: LineIconProps) {
  return (
    <svg {...line(size)}>
      <path d="M6.5 3.5h7.5L18 7.5V20a1 1 0 0 1-1 1H6.5a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
      <path d="M13.5 3.6V8h4.3" />
      <path d="M8.5 12h7M8.5 15.5h7" />
    </svg>
  );
}

export function CareNavIcon({ size = 24 }: LineIconProps) {
  return (
    <svg {...line(size)}>
      <path d="M12 20c-0.3-5 2-9 7-10.5C19 15 15.5 19 12 20Z" />
      <path d="M12 20C11.5 15 9 11.5 5 10.5" />
    </svg>
  );
}

export function StepsNavIcon({ size = 24 }: LineIconProps) {
  return (
    <svg {...line(size)}>
      <path d="M4 5v14.5h16" />
      <path d="M7.5 15l3.5-4 3 2.5 4.5-5.5" />
    </svg>
  );
}

export function HaruNavIcon({ size = 24 }: LineIconProps) {
  return (
    <svg {...line(size)}>
      <path d="M6.5 8.5 5.5 4.5 9.5 7" />
      <path d="M17.5 8.5 18.5 4.5 14.5 7" />
      <path d="M6 9.5c0-1 2.5-2.5 6-2.5s6 1.5 6 2.5c1 1.5 1 4.5-1 6.5-1.7 1.7-3.2 2.5-5 2.5s-3.3-.8-5-2.5c-2-2-2-5-1-6.5Z" />
      <path d="M10 12.5h0.01M14 12.5h0.01" />
      <path d="M12 14.5v1M10.5 16.2c.9.5 2.1.5 3 0" />
    </svg>
  );
}

/* ---------------- コンディション（差し色・小） ---------------- */

export type MetricIconName = "heart" | "leaf" | "moon" | "sun";

type MetricIconProps = {
  name: MetricIconName;
  color: string;
  size?: number;
};

export function MetricIcon({ name, color, size = 22 }: MetricIconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
    xmlns: "http://www.w3.org/2000/svg",
  };

  if (name === "heart") {
    return (
      <svg {...common}>
        <path
          d="M12 20s-6.5-4.3-8.6-8C1.8 8.7 3.4 5.5 6.6 5.5c1.9 0 3 1.1 3.9 2.3.9-1.2 2-2.3 3.9-2.3 3.2 0 4.8 3.2 3.2 6.5C18.5 15.7 12 20 12 20Z"
          fill={color}
        />
      </svg>
    );
  }

  if (name === "leaf") {
    return (
      <svg {...common}>
        <path
          d="M19 5c0 8-4.5 12.5-11 12.5-1 0-2-.2-2-.2S5 8 19 5Z"
          fill={color}
        />
        <path d="M9 17C10 12 13 8.5 17 6.8" stroke="#ffffff" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.7" />
      </svg>
    );
  }

  if (name === "moon") {
    return (
      <svg {...common}>
        <path
          d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"
          fill={color}
        />
      </svg>
    );
  }

  // sun
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="4.4" fill={color} />
      <g stroke={color} strokeWidth="1.8" strokeLinecap="round">
        <path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M18.4 5.6l-1.7 1.7M7.3 16.7l-1.7 1.7" />
      </g>
    </svg>
  );
}
