import { FormEvent } from "react";
import { Container } from "../components/layout/Container";
import { tutorComponent } from "../data/siteContent";

const FbIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const IgIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TwIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const ContactSection = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section className="section section--contact" id="contact">
      <Container>
        <div className="contact-panel">
          <img
            src={tutorComponent}
            alt="Contact visual"
            className="contact-panel__media"
          />

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Contact Us</h2>
            <div className="field-grid">
              <label className="field">
                <span className="field__label">Full Name</span>
                <input placeholder="" type="text" className="field__input" />
              </label>
              <label className="field">
                <span className="field__label">E-mail</span>
                <input placeholder="" type="email" className="field__input" />
              </label>
              <label className="field">
                <span className="field__label">Phone</span>
                <input placeholder="" type="tel" className="field__input" />
              </label>
              <label className="field">
                <span className="field__label">Message</span>
                <input placeholder="" type="text" className="field__input" />
              </label>
            </div>
            <button className="contact-submit-btn" type="submit">
              Contact Us
            </button>
          </form>

          <div className="contact-details">
            <div className="contact-detail-block">
              <span className="contact-detail-block__label">Contact</span>
              <strong className="contact-detail-block__value">hello@usicly.com</strong>
            </div>
            <div className="contact-detail-block">
              <span className="contact-detail-block__label">Based in</span>
              <strong className="contact-detail-block__value">Jaipur,<br />Rajasthan</strong>
            </div>
            <div className="contact-social">
              <a href="#contact" className="contact-social__icon" aria-label="Facebook"><FbIcon /></a>
              <a href="#contact" className="contact-social__icon" aria-label="Instagram"><IgIcon /></a>
              <a href="#contact" className="contact-social__icon" aria-label="Twitter"><TwIcon /></a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
