import { Container } from "../components/layout/Container";

const PARTNERS = [
  { name: "wing", style: "partner-logo--wing" },
  { name: "f7ventures", style: "partner-logo--f7" },
  { name: "SignalFire", style: "partner-logo--signal" },
  { name: "Alumni Ventures", style: "partner-logo--alumni" },
];

export const PartnersSection = () => (
  <section className="partners-section">
    <Container>
      <div className="partners-intro">
        <h2 className="partners-title">
          Our <span>Partners</span>
        </h2>
        <p className="partners-desc">
          Collaborating with leading brands, studios, and platforms to bring you the best music
          experience.
        </p>
      </div>
      <div className="partners-logos">
        {PARTNERS.map((p) => (
          <div className={`partner-logo ${p.style}`} key={p.name}>
            {p.name}
          </div>
        ))}
      </div>
    </Container>
  </section>
);
