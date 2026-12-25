import { useState } from "react";
import { Icon } from "./Icon";
import { TextField, type TextFieldProps } from "./TextField";

export type PasswordFieldProps = Omit<
  TextFieldProps,
  "type" | "trailingAction" | "trailingIcon"
>;

export function PasswordField(props: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);
  const isDisabled = props.disabled || props.state === "disabled";

  return (
    <TextField
      {...props}
      type={isVisible ? "text" : "password"}
      trailingAction={
        <button
          type="button"
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
          aria-controls={props.id}
          disabled={isDisabled}
          onClick={() => setIsVisible((visible) => !visible)}
        >
          <Icon
            name={isVisible ? "view-on" : "view-off"}
            size="sm"
            aria-hidden={true}
          />
        </button>
      }
    />
  );
}
