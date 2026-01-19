import { useEffect, useState } from "react";
import BlogCard from "./BlogCard";
import "./blog.css";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/blogs")
      .then(res => res.json())
      .then(data => setBlogs(data));
  }, []);

  return (
    <>
      {/* Banner */}
      <div className="blog-banner">
        <div className="banner-box">
          <h1>Our Blog</h1>
          <p>Home &gt; <span>Blog</span></p>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="blog-wrapper">
        <div className="blog-grid">
          {blogs.map(blog => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

        <button className="load-more">Load More</button>
      </div>
    </>
  );
}
