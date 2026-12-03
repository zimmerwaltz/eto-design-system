import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonState =
  | "default"
  | "hover"
  | "pressed"
  | "focused"
  | "disabled"
  | "loading";

export type ButtonType =
  | "primary"
  | "secondary"
  | "outline"
  | "success"
  | "error"
  | "warning";
export type ButtonSize = "small" | "regular" | "large";

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
  state?: ButtonState;
  type?: ButtonType;
  htmlType?: "button" | "submit" | "reset";
  size?: ButtonSize;
  loadingLabel?: ReactNode;
};

export function Button({
  children = "Button",
  className,
  type = "primary",
  htmlType = "button",
  state = "default",
  size = "large",
  loadingLabel,
  disabled,
  "aria-busy": ariaBusy,
  ...props
}: ButtonProps) {
  const isLoading = state === "loading";
  const isUnavailable = disabled || state === "disabled" || isLoading;
  const classes = [
    "eto-button",
    "eto-action-small",
    `eto-button--${size}`,
    `eto-button--${type}`,
    `eto-button--${state}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={classes}
      type={htmlType}
      disabled={isUnavailable}
      aria-busy={isLoading || ariaBusy === true || ariaBusy === "true" ? true : undefined}
      {...props}
    >
      {children}
      {isLoading && (
        <span
          className="eto-button__spinner"
          role="img"
          aria-label={typeof loadingLabel === "string" ? loadingLabel : "Loading"}
        />
      )}
    </button>
  );
}
