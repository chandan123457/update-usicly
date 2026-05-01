import { BlogCard } from "../components/cards/BlogCard";
import { SectionIntro } from "../components/common/SectionIntro";
import { Container } from "../components/layout/Container";
import { blogPosts } from "../data/siteContent";

export const BlogsSection = () => (
  <section className="section" id="blogs">
    <Container>
      <SectionIntro
        title="Latest "
        accent="Blogs"
        description="Discover expert tips, guides, and insights to grow your musical journey with confidence."
      />
      <div className="blog-grid">
        {blogPosts.map((post) => (
          <BlogCard key={post.title} post={post} />
        ))}
      </div>
    </Container>
  </section>
);
