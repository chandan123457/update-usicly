import { TestimonialCard } from "../components/cards/TestimonialCard";
import { SectionIntro } from "../components/common/SectionIntro";
import { Container } from "../components/layout/Container";
import { testimonials } from "../data/siteContent";

export const TestimonialsSection = () => (
  <section className="section">
    <Container>
      <SectionIntro
        title="Client "
        accent="Testimonials"
        description=""
      />
      <div className="testimonial-grid">
        {testimonials.map((testimonial, i) => (
          <TestimonialCard key={`${testimonial.name}-${i}`} testimonial={testimonial} />
        ))}
      </div>
    </Container>
  </section>
);
