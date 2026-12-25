import type { ReactNode } from "react";

export type ValidationMessageType = "error" | "neutral" | "success";

export type ValidationMessageProps = {
  children: ReactNode;
  type?: ValidationMessageType;
  id?: string;
  className?: string;
};

export function ValidationMessage({
  children,
  type = "neutral",
  id,
  className,
}: ValidationMessageProps) {
  const classNames = [
    "eto-validation-message",
    `eto-validation-message--${type}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <p
      className={classNames}
      id={id}
      role={type === "error" ? "alert" : type === "success" ? "status" : undefined}
    >
      {children}
    </p>
  );
}
