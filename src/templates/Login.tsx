import type { MouseEventHandler } from "react";
import { Button } from "../components/Button";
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
                App Name
              </h1>
              <p className="eto-login__subtitle eto-heading-h5">
                Manage your requests
              </p>
            </div>
          </header>

          <div className="eto-login__actions">
            <Button
              className="eto-login__button"
              type="primary"
              size="large"
              state="default"
              onClick={onCustomerLogin}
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
          © 2026 All rights reserved.
        </footer>
      </div>
    </main>
  );
}
