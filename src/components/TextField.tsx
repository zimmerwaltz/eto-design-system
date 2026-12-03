import type { InputHTMLAttributes, ReactNode } from "react";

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
  label?: ReactNode;
  placeholder?: string;
  requiredLabel?: boolean;
  errorMessage?: ReactNode;
  tooltip?: ReactNode;
};

export function TextField({
  alignment = "default",
  state = "placeholder",
  label = "Change Text",
  placeholder = "Placeholder",
  required = true,
  requiredLabel,
  errorMessage = "Validation Message",
  tooltip,
  className,
  id,
  disabled,
  value,
  defaultValue,
  ...props
}: TextFieldProps) {
  const isDisabled = state === "disabled" || disabled;
  const isError =
    state === "error-placeholder" || state === "error-filled";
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
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inputClasses = ["eto-text-field__input"].join(" ");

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
        <input
          {...props}
          id={id}
          className={inputClasses}
          disabled={isDisabled}
          placeholder={isFilled ? undefined : placeholder}
          value={value}
          defaultValue={isFilled ? defaultValue ?? "Text" : defaultValue}
          required={required}
          aria-invalid={isError || undefined}
          aria-describedby={isError ? `${id ?? "eto-text-field"}-error` : undefined}
        />
      </div>
      {isError && (
        <p
          className="eto-text-field__error"
          id={`${id ?? "eto-text-field"}-error`}
          role="alert"
        >
          {errorMessage}
        </p>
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
