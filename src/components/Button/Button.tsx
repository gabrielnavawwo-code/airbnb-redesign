import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "outline" | "tertiary";
export type ButtonSize = "l" | "m" | "s";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size — `l` is Figma "Full Width", `s` is Figma "Small". */
  size?: ButtonSize;
  /** Figma: Has icon */
  hasIcon?: boolean;
  /** Figma: State=Loading — replaces the label with the dots and blocks the click. */
  loading?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "m",
    hasIcon = false,
    loading = false,
    className,
    children,
    type = "button",
    disabled,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    hasIcon && "ds-button--hasicon",
    loading && "ds-button--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // type 기본값이 submit 이면 form 안의 모든 버튼이 제출 버튼이 된다.
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className="ds-button__loading">
          <svg
            className="ds-button__dots"
            viewBox="0 0 36 8"
            width="36"
            height="8"
            fill="none"
            aria-hidden
            focusable="false"
          >
            <circle className="ds-button__dot ds-button__dot--inactive" cx="4" cy="4" r="4" />
            <circle className="ds-button__dot" cx="18" cy="4" r="4" />
            <circle className="ds-button__dot" cx="32" cy="4" r="4" />
          </svg>
        </span>
      ) : (
        children
      )}
    </button>
  );
});
