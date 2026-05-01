import { Testimonial } from "../../types/content";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export const TestimonialCard = ({ testimonial }: TestimonialCardProps) => (
  <article className="t-card">
    <div className={`t-card__quote-badge t-card__quote-badge--${testimonial.accentColor}`}>
      "
    </div>
    <p className="t-card__quote">{`"${testimonial.quote}"`}</p>
    <div className="t-card__author">
      <img
        src={testimonial.avatar}
        alt={testimonial.name}
        className="t-card__avatar"
      />
      <div>
        <strong className="t-card__name">{testimonial.name}</strong>
        <span className="t-card__role">{testimonial.role.toUpperCase()}</span>
      </div>
    </div>
  </article>
);
