import { SectionIntro } from "../components/common/SectionIntro";
import { Container } from "../components/layout/Container";
import { tutors } from "../data/siteContent";

export const TutorsSection = () => (
  <section className="section" id="tutors">
    <Container>
      <SectionIntro
        title="Our "
        accent="Tutors"
        description="Find the right mentor to guide your musical journey with clarity and momentum."
      />
      <div className="modern-card-row">
        {tutors.map((tutor) => (
          <article key={tutor.title} className="modern-card">
            <img src={tutor.image} alt={tutor.title} className="modern-card__img" />
            <div className="modern-card__overlay">
              <h3 className="modern-card__title">{tutor.title}</h3>
              <button aria-label={`View ${tutor.title}`} className="modern-card__btn" type="button">
                →
              </button>
            </div>
          </article>
        ))}
      </div>
    </Container>
  </section>
);
