import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { Icon } from "./Icon";
import type { IconName } from "../data/icon-map.generated";
import {
  ValidationMessage,
  type ValidationMessageType,
} from "./ValidationMessage";

export type TextFieldState =
  | "placeholder"
  | "filled"
  | "hover-placeholder"
  | "hover-filled"
  | "focus-placeholder"
  | "focus-filled"
  | "error-placeholder"
  | "error-filled"
  | "disabled"
  | "type-ahead-dropdown";

export type TextFieldAlignment = "default";

export type TextFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size" | "placeholder"
> & {
  alignment?: TextFieldAlignment;
  state?: TextFieldState;
  inputRef?: Ref<HTMLInputElement>;
  label?: ReactNode;
  placeholder?: string;
  requiredLabel?: boolean;
  errorMessage?: ReactNode;
  validationMessage?: ReactNode;
  validationType?: ValidationMessageType;
  tooltip?: ReactNode;
  leadingIcon?: IconName | false | null;
  trailingIcon?: IconName | false | null;
  trailingAction?: ReactNode;
};

export function TextField({
  alignment = "default",
  state = "placeholder",
  inputRef,
  label = "Change Text",
  placeholder = "Placeholder",
  required = true,
  requiredLabel,
  errorMessage = "Validation Message",
  validationMessage,
  validationType,
  tooltip,
  leadingIcon,
  trailingIcon,
  trailingAction,
  className,
  id,
  disabled,
  "aria-describedby": describedBy,
  value,
  defaultValue,
  ...props
}: TextFieldProps) {
  const isDisabled = state === "disabled" || disabled;
  const isError =
    state === "error-placeholder" || state === "error-filled";
  const hasValidationError = isError || validationType === "error";
  const message = validationMessage ?? (isError ? errorMessage : undefined);
  const messageType = validationType ?? (isError ? "error" : "neutral");
  const hasMessage =
    message !== undefined && message !== null && message !== false;
  const generatedId = useId();
  const validationId = hasMessage
    ? `${id ?? generatedId}-validation`
    : undefined;
  const isFilled =
    state === "filled" ||
    state === "hover-filled" ||
    state === "focus-filled" ||
    state === "error-filled" ||
    state === "type-ahead-dropdown";

  const classes = [
    "eto-text-field",
    "eto-text-field--default",
    `eto-text-field--${state}`,
    hasValidationError && "eto-text-field--validation-error",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inputClasses = [
    "eto-text-field__input",
    leadingIcon && "eto-text-field__input--with-leading-icon",
    (trailingIcon || trailingAction) && "eto-text-field__input--with-trailing-icon",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} data-alignment={alignment}>
      {label !== false && (
        <label className="eto-text-field__label" htmlFor={id}>
          <span>{label}</span>
          {!isDisabled && (requiredLabel ?? required) && (
            <span className="eto-text-field__required" aria-hidden="true">*</span>
          )}
          {tooltip && (
            <span className="eto-text-field__tooltip">{tooltip}</span>
          )}
        </label>
      )}
      <div className="eto-text-field__control">
        {leadingIcon && (
          <span className="eto-text-field__leading-icon" aria-hidden="true">
            <Icon name={leadingIcon} size="sm" aria-hidden={true} />
          </span>
        )}
        <input
          {...props}
          ref={inputRef}
          id={id}
          className={inputClasses}
          disabled={isDisabled}
          placeholder={isFilled ? undefined : placeholder}
          value={value}
          defaultValue={isFilled ? defaultValue ?? "Text" : defaultValue}
          required={required}
          aria-invalid={hasValidationError || undefined}
          aria-describedby={
            [describedBy, validationId].filter(Boolean).join(" ") || undefined
          }
        />
        {trailingIcon && (
          <span className="eto-text-field__trailing-icon" aria-hidden="true">
            <Icon name={trailingIcon} size="sm" aria-hidden={true} />
          </span>
        )}
        {trailingAction && (
          <span className="eto-text-field__trailing-action">
            {trailingAction}
          </span>
        )}
      </div>
      {hasMessage && (
        <ValidationMessage
          className={messageType === "error" ? "eto-text-field__error" : undefined}
          id={validationId}
          type={messageType}
        >
          {message}
        </ValidationMessage>
      )}
      {state === "type-ahead-dropdown" && (
        <div className="eto-text-field__dropdown" role="listbox">
          {["Text", "Text", "Text", "Text"].map((item, index) => (
            <div className="eto-text-field__option" role="option" key={index}>
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
