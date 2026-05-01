import { BlogPost } from "../../types/content";

interface BlogCardProps {
  post: BlogPost;
}

export const BlogCard = ({ post }: BlogCardProps) => (
  <article className="blog-card">
    <img src={post.image} alt={post.title} className="blog-card__media card-img" />
    <div className="blog-card__content">
      <div className="blog-card__header">
        <h3>{post.title}</h3>
        <button aria-label={`Read ${post.title}`} className="icon-button" type="button">
          +
        </button>
      </div>
      <p>{post.description}</p>
    </div>
  </article>
);
