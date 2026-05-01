import { SectionIntro } from "../components/common/SectionIntro";
import { Container } from "../components/layout/Container";
import {
  stats,
  aboutImage1,
  aboutImage2,
  aboutImage3,
  guitarImage,
  blogImage1,
  blogImage2,
} from "../data/siteContent";

export const AboutSection = () => (
  <section className="section" id="about">
    <Container>
      <SectionIntro
        title="About "
        accent="Usicly"
        description=""
      />
      <div className="about-v2">
        <div className="about-v2__left">
          <div className="about-v2__story-copy">
            <span className="about-v2__eyebrow">OUR STORY →</span>
            <h3 className="about-v2__heading">
              Your Passion. Our Platform. Turn Music Into Experience.
            </h3>
            <p className="about-v2__accent-line">Build. Learn. Perform.</p>
            <p className="about-v2__body">
              Usicly connects artists, learners, and event hosts in one seamless platform. From
              booking live performers to mastering your craft, everything you need to grow in music
              lives here.
            </p>
          </div>
          <img
            src={aboutImage3}
            alt="Live performance"
            className="about-v2__hero-img"
          />
        </div>

        <div className="about-v2__right">
          <div className="about-v2__img-pair">
            <img src={aboutImage1} alt="Concert" className="about-v2__pair-img" />
            <img src={aboutImage2} alt="Music lesson" className="about-v2__pair-img" />
          </div>

          <p className="about-v2__desc">
            We're building a global ecosystem where musicians get discovered, learners get mentored,
            and events come alive with real talent. Whether you're starting out or scaling your
            career, Usicly gives you the tools to move forward.
          </p>

          <div className="about-v2__stats">
            {stats.map((stat) => (
              <div className="about-v2__stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="about-v2__avatars">
            {[guitarImage, blogImage1, blogImage2].map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                className="about-v2__avatar"
                aria-hidden="true"
              />
            ))}
            <div className="about-v2__avatar-more">+1</div>
          </div>
        </div>
      </div>
    </Container>
  </section>
);
