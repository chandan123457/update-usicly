import { Footer } from "../sections/Footer";
import { AboutSection } from "../sections/AboutSection";
import { BlogsSection } from "../sections/BlogsSection";
import { CategorySection } from "../sections/CategorySection";
import { ContactSection } from "../sections/ContactSection";
import { Header } from "../sections/Header";
import { HeroSection } from "../sections/HeroSection";
import { PartnersSection } from "../sections/PartnersSection";
import { ServicesSection } from "../sections/ServicesSection";
import { TestimonialsSection } from "../sections/TestimonialsSection";
import { TutorsSection } from "../sections/TutorsSection";

export const HomePage = () => (
  <div className="page-shell">
    <Header />
    <main>
      <HeroSection />
      <PartnersSection />
      <CategorySection />
      <ServicesSection />
      <TutorsSection />
      <AboutSection />
      <TestimonialsSection />
      <BlogsSection />
      <ContactSection />
    </main>
    <Footer />
  </div>
);
