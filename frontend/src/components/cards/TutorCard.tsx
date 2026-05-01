import { Tutor } from "../../types/content";

interface TutorCardProps {
  tutor: Tutor;
}

export const TutorCard = ({ tutor }: TutorCardProps) => (
  <article className="service-card">
    <img src={tutor.image} alt={tutor.title} className="service-card__img" />
    <div className="service-card__overlay">
      <h3>{tutor.title}</h3>
      <button aria-label={`View ${tutor.title}`} className="service-card__btn" type="button">
        +
      </button>
    </div>
  </article>
);
