import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./blogDetails.css";

export default function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/blogs/${id}`)
      .then(res => res.json())
      .then(data => setBlog(data));
  }, [id]);

  if (!blog) return null;

  return (
    <>
      <div className="blog-banner">
        <div className="banner-box">
          <h1>{blog.title}</h1>
          <p>Home &gt; <span>Blog Details</span></p>
        </div>
      </div>

      <div className="blog-details">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt={blog.title}
        />

        <h2>{blog.title}</h2>
        <p className="meta">
          By {blog.role} | {new Date(blog.created_at).toDateString()}
        </p>

        <p className="content">{blog.content}</p>
      </div>
    </>
  );
}
