import { Service } from "../../types/content";

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard = ({ service }: ServiceCardProps) => (
  <article className="service-card">
    <img src={service.image} alt={service.title} className="service-card__img" />
    <div className="service-card__overlay">
      <h3>{service.title}</h3>
      <button aria-label={`Explore ${service.title}`} className="service-card__btn" type="button">
        →
      </button>
    </div>
  </article>
);
