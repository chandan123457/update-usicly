import { Container } from "../components/layout/Container";
import { heroHighlights } from "../data/siteContent";
import guitarImg from "../assets/guitar/guitar.png";
import tutorImg from "../assets/our_tutors/Component 6.png";
import aboutImg from "../assets/about_usicly/unsplash_fS2hKXLejQI.png";

const CATEGORY_ICONS: Record<string, string> = {
  "Piano lessons": "🎹",
  "Live concerts": "🎵",
  "Guitar classes": "🎸",
};

const PinIcon = () => (
  <svg
    width="11"
    height="11"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const EyeIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const HeartIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export const HeroSection = () => (
  <section className="hero-v2" id="home">
    <Container className="hero-v2__inner">
      <div className="hero-v2__copy">
        <h1 className="hero-v2__heading">
          Discover artists. Learn music.
          <span className="hero-v2__heading-accent"> Create your journey.</span>
        </h1>
        <p className="hero-v2__sub">
          Discover top-tier musicians for your events or master your craft with expert teachers.
        </p>

        <form className="search-bar" onSubmit={(e) => e.preventDefault()}>
          <span className="search-bar__menu" aria-hidden="true">☰</span>
          <input
            aria-label="Search events, classes, or artists"
            className="search-bar__input"
            placeholder="Search events, classes, or artists..."
            type="text"
          />
          <button className="search-bar__btn" type="submit">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            Search
          </button>
        </form>

        <div className="hero-categories">
          <span className="hero-categories__label">Popular categories</span>
          <div className="hero-categories__list">
            {heroHighlights.map((h, i) => (
              <span className="hero-categories__item" key={h.label}>
                <span aria-hidden="true">{CATEGORY_ICONS[h.label]}</span>
                {h.label}
                {i < heroHighlights.length - 1 && (
                  <span className="hero-categories__sep" aria-hidden="true">|</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Three-card artist stack ── */}
      <div className="hero-v2__cards" aria-hidden="true">

        {/* Left card — Julian */}
        <div className="ac ac--left">
          <div className="ac__photo-wrap">
            <img src={guitarImg} alt="" className="ac__photo" />
            <div className="ac__badge">⭐ 4.9</div>
          </div>
          <div className="ac__body">
            <p className="ac__name">Julian Casablanca</p>
            <p className="ac__role">Guitar Teacher</p>
            <div className="ac__tags">
              <span>10+ YEARS EXP</span>
              <span>ADVANCED</span>
            </div>
            <p className="ac__bio">Specializing in indie rock and jazz fusion styles...</p>
            <div className="ac__meta">
              <span><EyeIcon /> 1.2K</span>
              <span><HeartIcon /> 482</span>
            </div>
          </div>
        </div>

        {/* Center card — Elena (front / largest) */}
        <div className="ac ac--center">
          <div className="ac__photo-wrap">
            <img src={tutorImg} alt="" className="ac__photo" />
            <div className="ac__badge ac__badge--gold">⭐ 5.0</div>
          </div>
          <div className="ac__body">
            <div className="ac__name-row">
              <p className="ac__name">Elena Rodriguez</p>
              <span className="ac__location"><PinIcon />Madrid, ES</span>
            </div>
            <p className="ac__role">Guitar Teacher</p>
            <div className="ac__tags">
              <span>BEGINNER FRIENDLY</span>
              <span>CLASSICAL</span>
            </div>
            <p className="ac__bio">Master of Spanish classical guitar with a focus on...</p>
            <div className="ac__meta">
              <span><EyeIcon /> 8.4K</span>
              <span><HeartIcon /> 1.1K</span>
            </div>
          </div>
        </div>

        {/* Right card — partially visible */}
        <div className="ac ac--right">
          <div className="ac__photo-wrap">
            <img src={aboutImg} alt="" className="ac__photo" />
          </div>
          <div className="ac__body">
            <div className="ac__name-row">
              <p className="ac__name">Michael Brooks</p>
              <span className="ac__location"><PinIcon />London, UK</span>
            </div>
            <p className="ac__role">Guitar Teacher</p>
            <div className="ac__tags">
              <span>BLUES</span>
              <span>FINGERSTYLE</span>
            </div>
            <p className="ac__bio">Acoustic and fingerstyle blues and folk traditions...</p>
            <div className="ac__meta">
              <span><EyeIcon /> 2.3K</span>
              <span><HeartIcon /> 189</span>
            </div>
          </div>
        </div>

      </div>
    </Container>
  </section>
);
