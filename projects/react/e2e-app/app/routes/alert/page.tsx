import { DfAlert } from '@design-factory/react/alert';
import { DfIconButton } from '@design-factory/react/button';
import { bars } from '@design-factory/react/icon';
import styles from './alert.module.css';
import './page.scss';

export default function AlertPage() {
  return (
    <div className="design-factory-v2">
      <div className="df-app-container">
        <div className="df-topnav">
          <header className="df-topnav-header">
            <nav className="df-topnav-nav df-topnav-nav-mirror" aria-label="Main">
              <DfIconButton
                variant="neutral"
                appearance="text"
                transparent
                mirror
                icon={bars}
                className="df-topnav-toggle-button"
                aria-label="Toggle navigation menu"
                aria-haspopup="dialog"
              />
              <div className="df-topnav-brand">
                <a className="df-topnav-brand-link" href="/">
                  <svg
                    className="df-topnav-brand-company-amadeus-logo-mobile"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="20"
                    viewBox="0 0 16 20"
                    fill="none"
                    aria-label="Amadeus"
                  >
                    <path
                      d="M9.4004 0H2.32686V3.82542C5.69729 3.68039 6.64699 3.63205 8.11894 3.63205C10.4449 3.63205 11.822 4.50311 11.822 6.82811V8.32946H8.11894C1.8994 8.32946 0 10.8962 0 14.2372C0 18.547 3.13347 20 6.26693 20C9.4004 20 11.2998 18.4987 11.9168 18.0627V19.7574H16V6.24617C16 1.69471 13.5784 0 9.4004 0ZM11.822 15.5443C10.7776 15.932 8.87815 16.6096 7.07445 16.6096C5.36554 16.6096 3.98838 15.8353 3.98838 13.9463C3.98838 12.2506 5.03287 11.3796 7.31142 11.2829L11.822 11.0886V15.5443Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>Design Factory</span>
                </a>
              </div>
            </nav>
          </header>
        </div>
        <div className="df-app-container-content">
          <main>
            <DfAlert
              className={styles['alert']}
              appearance="banner"
              type="success"
              dismissible
              title="Well done! You successfully read this important alert message."
            />
          </main>
        </div>
      </div>
    </div>
  );
}
