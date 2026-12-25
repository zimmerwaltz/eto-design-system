import { useRef, useState, type ChangeEvent, type FocusEvent, type MouseEventHandler } from "react";
import { Button } from "../components/Button";
import { PasswordField } from "../components/PasswordField";
import { TextField } from "../components/TextField";
import etoLogo from "../assets/brand/ETO Logo.svg";
import backgroundImageUrl from "../assets/images/Original Blue.png?no-inline";
import "./login.css";

export type LoginTemplateProps = {
  onCustomerLogin?: MouseEventHandler<HTMLButtonElement>;
  onSsoLogin?: MouseEventHandler<HTMLButtonElement>;
};

export function LoginTemplate({
  onCustomerLogin,
  onSsoLogin,
}: LoginTemplateProps) {
  const emailInput = useRef<HTMLInputElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);
  const [emailValue, setEmailValue] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [emailIsValid, setEmailIsValid] = useState(true);
  const [passwordValue, setPasswordValue] = useState("");
  const [passwordTouched, setPasswordTouched] = useState(false);
  const showPasswordError = passwordTouched && !passwordValue;
  const showEmailError = emailTouched && !emailIsValid;

  const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEmailValue(event.currentTarget.value);
    if (emailTouched) {
      setEmailIsValid(event.currentTarget.validity.valid);
    }
  };

  const handleEmailBlur = (event: FocusEvent<HTMLInputElement>) => {
    setEmailTouched(true);
    setEmailIsValid(event.currentTarget.validity.valid);
  };

  const handlePasswordBlur = () => {
    setPasswordTouched(true);
  };

  const handleCustomerLogin: MouseEventHandler<HTMLButtonElement> = (event) => {
    const emailField = emailInput.current;
    const passwordField = passwordInput.current;
    const isEmailValid = emailField?.checkValidity() ?? false;
    const isPasswordValid = passwordField?.checkValidity() ?? false;

    if (!isEmailValid || !isPasswordValid) {
      event.preventDefault();
      setEmailTouched(true);
      setEmailIsValid(emailField?.validity.valid ?? false);
      setPasswordTouched(true);
      if (!isEmailValid) {
        emailField?.focus();
      } else {
        passwordField?.focus();
      }
      return;
    }

    onCustomerLogin?.(event);
  };

  return (
    <main
      className="eto-login"
      aria-labelledby="eto-login-title"
      style={{ backgroundImage: `url("${backgroundImageUrl}")` }}
    >
      <div className="eto-login__content">
        <section className="eto-login__card">
          <header className="eto-login__header">
            <img
              className="eto-login__logo"
              src={etoLogo}
              alt="ETO Design"
            />
            <div className="eto-login__intro">
              <h1 className="eto-login__title eto-display" id="eto-login-title">
                App Hub
              </h1>
              <p className="eto-login__subtitle eto-heading-h5">
                Manage your requests
              </p>
            </div>
          </header>

          <div className="eto-login__actions">
            <TextField
              className="eto-login__field"
              id="login-email"
              label="Email ID"
              inputRef={emailInput}
              placeholder=""
              type="email"
              autoComplete="email"
              value={emailValue}
              onChange={handleEmailChange}
              onBlur={handleEmailBlur}
              state={
                showEmailError
                  ? emailValue
                    ? "error-filled"
                    : "error-placeholder"
                  : "placeholder"
              }
              errorMessage="Enter a valid email address."
              requiredLabel={false}
            />
            <PasswordField
              className="eto-login__field"
              id="login-password"
              label="Password"
              inputRef={passwordInput}
              placeholder=""
              autoComplete="current-password"
              value={passwordValue}
              onChange={(event) => setPasswordValue(event.currentTarget.value)}
              onBlur={handlePasswordBlur}
              state={
                showPasswordError
                  ? "error-placeholder"
                  : "placeholder"
              }
              errorMessage="Enter your password."
              requiredLabel={false}
            />
            <Button
              className="eto-login__button"
              type="primary"
              size="large"
              state="default"
              onClick={handleCustomerLogin}
            >
              Login As Customer
            </Button>
            <div className="eto-login__separator eto-body-xs" aria-label="or">
              <span aria-hidden="true" />
              <span className="eto-login__separator-label" aria-hidden="true">
                OR
              </span>
              <span aria-hidden="true" />
            </div>
            <Button
              className="eto-login__button"
              type="secondary"
              size="large"
              state="default"
              onClick={onSsoLogin}
            >
              Login Via SSO
            </Button>
          </div>

          <div className="eto-login__support">
            <p className="eto-body-xs">Trouble Logging in?</p>
            <p className="eto-body-xs">
              Contact{" "}
              <a
                className="eto-login__support-link"
                href="mailto:support@etodesignsystem.com"
              >
                support@etodesignsystem.com
              </a>
            </p>
          </div>
        </section>

        <footer className="eto-login__footer eto-body-xs">
          © {new Date().getFullYear()} All rights reserved.
        </footer>
      </div>
    </main>
  );
}
