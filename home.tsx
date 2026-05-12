// app/routes/home.tsx
import { Link } from "react-router";
import { posts } from "../data/posts"; // This imports the array you created in step 1

export default function Home() {
  return (
    <div className="home-container">
      <header style={{ marginBottom: "2rem" }}>
        <h1>Welcome to My Blog</h1>
        <p>Exploring React Router v7 and Multi-Page Layouts</p>
      </header>

      <section className="posts-feed">
        {posts.map((post) => (
          <article
            key={post.id}
            style={{
              border: "1px solid #eee",
              padding: "1.5rem",
              borderRadius: "8px",
              marginBottom: "1rem",
              boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
            }}
          >
            <h2 style={{ margin: "0 0 0.5rem 0" }}>{post.title}</h2>
            <p style={{ color: "#666" }}>{post.content.substring(0, 50)}...</p>
            {/* This Link uses the dynamic postId route */}
            <Link
              to={`/posts/${post.id}`}
              style={{
                color: "#007bff",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Read Full Post →
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
