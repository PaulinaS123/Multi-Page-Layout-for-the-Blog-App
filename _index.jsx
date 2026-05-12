import { Link } from "react-router";
import { posts } from "../data/posts";

export default function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to My Blog</h1>
      <p className="subtitle">Explore our latest posts on web development</p>

      <div className="posts-grid">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <h2>{post.title}</h2>
            <p className="post-preview">{post.content.substring(0, 100)}...</p>
            <Link to={`/post/${post.id}`} className="read-more-btn">
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
