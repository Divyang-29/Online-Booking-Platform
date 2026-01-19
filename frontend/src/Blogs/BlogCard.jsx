import { useNavigate } from "react-router-dom";

export default function BlogCard({ blog }) {
  const navigate = useNavigate();

  // static Unsplash images for demo
  const image =
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";

  const date = new Date(blog.created_at);

  return (
    <div className="blog-card">
      <div className="blog-image">
        <img src={image} alt={blog.title} />
        <span className="date">
          {date.getDate()} <br /> {date.toLocaleString("default", { month: "short" })}
        </span>
      </div>

      <div className="blog-content">
        <div className="meta">
          <span>{blog.role}</span>
          <span>0 Comments</span>
        </div>

        <h3>{blog.title}</h3>
        <p>{blog.content}</p>

        <button onClick={() => navigate(`/blog/${blog.id}`)}>
          Read More →
        </button>
      </div>
    </div>
  );
}
