import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon } from "./Icon";
import type { IconName } from "../data/icon-map.generated";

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

export type ButtonIcon = IconName;

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
  state?: ButtonState;
  type?: ButtonType;
  htmlType?: "button" | "submit" | "reset";
  size?: ButtonSize;
  loadingLabel?: ReactNode;
  leadingIcon?: ButtonIcon | false | null;
  trailingIcon?: ButtonIcon | false | null;
  caret?: boolean;
};

function renderButtonIcon(icon: ButtonIcon | false | null | undefined) {
  if (!icon) {
    return null;
  }

  if (typeof icon === "string") {
    return (
      <Icon
        name={icon}
        size="xs"
        variant="bold"
        aria-hidden={true}
      />
    );
  }

  return icon;
}

export function Button({
  children = "Button",
  className,
  type = "primary",
  htmlType = "button",
  state = "default",
  size = "large",
  loadingLabel,
  leadingIcon,
  trailingIcon,
  caret = false,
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
      {!isLoading && leadingIcon && (
        <span className="eto-button__leading-icon" aria-hidden="true">
          {renderButtonIcon(leadingIcon)}
        </span>
      )}
      <span className="eto-button__label">{children}</span>
      {!isLoading && trailingIcon && (
        <span className="eto-button__trailing-icon" aria-hidden="true">
          {renderButtonIcon(trailingIcon)}
        </span>
      )}
      {!isLoading && caret && (
        <span className="eto-button__caret" aria-hidden="true">
          <Icon
            name="caret-down"
            size="xs"
            variant="bold"
            aria-hidden={true}
          />
        </span>
      )}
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
