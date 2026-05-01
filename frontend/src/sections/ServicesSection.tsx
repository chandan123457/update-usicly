import { SectionIntro } from "../components/common/SectionIntro";
import { Container } from "../components/layout/Container";
import { services } from "../data/siteContent";

export const ServicesSection = () => (
  <section className="section" id="services">
    <Container>
      <SectionIntro
        title="Our "
        accent="Services"
        description="Explore bookable experiences tailored for every kind of event and celebration."
      />
      <div className="modern-card-row">
        {services.map((service) => (
          <article key={service.title} className="modern-card">
            <img src={service.image} alt={service.title} className="modern-card__img" />
            <div className="modern-card__overlay">
              <h3 className="modern-card__title">{service.title}</h3>
              <button aria-label={`View ${service.title}`} className="modern-card__btn" type="button">
                →
              </button>
            </div>
          </article>
        ))}
      </div>
    </Container>
  </section>
);
