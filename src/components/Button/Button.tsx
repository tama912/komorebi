import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "soft" | "ghost";

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  /** 横幅いっぱいに広げる（画面下部のCTAで使う） */
  fullWidth?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * 操作の重みを variant で表す。
 * primary=重要 / soft=二次 / ghost=一番静か。
 */
export function Button({
  children,
  variant = "primary",
  fullWidth = false,
  type = "button",
  className,
  ...rest
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    fullWidth ? styles.fullWidth : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
