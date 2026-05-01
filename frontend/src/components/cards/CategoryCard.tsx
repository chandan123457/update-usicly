import { Category } from "../../types/content";
import { PrimaryButton } from "../common/PrimaryButton";

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard = ({ category }: CategoryCardProps) => (
  <article className="feature-card">
    <img src={category.image} alt={category.title} className="feature-card__media card-img" />
    <div className="feature-card__content">
      <h3>{category.title}</h3>
      <p>{category.description}</p>
      <PrimaryButton href="#contact">{category.cta}</PrimaryButton>
    </div>
  </article>
);
