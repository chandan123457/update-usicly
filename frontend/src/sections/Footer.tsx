import { Container } from "../components/layout/Container";

export const Footer = () => (
  <footer className="site-footer" id="footer">
    <Container className="site-footer__grid">
      <div>
        <a className="brand" href="#home">
          usicly
        </a>
        <p>
          A music-first platform for premium bookings, guided learning, and artist growth.
        </p>
        <div className="social-row">
          <a href="#contact">Fb</a>
          <a href="#contact">Ig</a>
          <a href="#contact">Li</a>
        </div>
      </div>
      <div>
        <h3>Quick links</h3>
        <a href="#about">About Us</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact Us</a>
        <a href="#blogs">Updates</a>
      </div>
      <div>
        <h3>Contact</h3>
        <p>hello@usicly.com</p>
        <p>+91 00000 00000</p>
        <p>Jaipur, Rajasthan, India</p>
      </div>
      <div>
        <h3>Newsletter</h3>
        <p>Get design-led music updates and launch news in your inbox.</p>
        <form className="newsletter-form" onSubmit={(event) => event.preventDefault()}>
          <input placeholder="Your email" type="email" />
          <button className="button button--solid" type="submit">
            Subscribe
          </button>
        </form>
      </div>
    </Container>
  </footer>
);
