import { CategoryCard } from "../components/cards/CategoryCard";
import { SectionIntro } from "../components/common/SectionIntro";
import { Container } from "../components/layout/Container";
import { categories } from "../data/siteContent";

export const CategorySection = () => (
  <section className="section" id="categories">
    <Container>
      <SectionIntro
        title="Our "
        accent="Category"
        description="Choose how you want to experience music: live performances or personal learning."
      />
      <div className="feature-grid">
        {categories.map((category) => (
          <CategoryCard category={category} key={category.title} />
        ))}
      </div>
    </Container>
  </section>
);
