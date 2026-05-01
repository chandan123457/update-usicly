import { navItems } from "../data/siteContent";
import { Container } from "../components/layout/Container";
import { PrimaryButton } from "../components/common/PrimaryButton";

export const Header = () => (
  <header className="site-header">
    <Container className="site-header__inner">
      <a className="brand" href="#home">
        usicly
      </a>
      <nav aria-label="Primary navigation" className="site-nav">
        {navItems.map((item) => (
          <a href={item.href} key={item.label}>
            {item.label}
          </a>
        ))}
      </nav>
      <PrimaryButton href="#contact">Login</PrimaryButton>
    </Container>
  </header>
);
