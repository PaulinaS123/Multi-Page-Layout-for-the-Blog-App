import { useParams, useNavigate } from "react-router";
import { posts } from "../data/posts";

export default function PostDetail() {
  const { postId } = useParams(); // 'postId' must match the filename and routes.ts
  const navigate = useNavigate();

  // Find the post by ID
  const post = posts.find((p) => p.id === parseInt(postId));

  if (!post) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>Post Not Found</h2>
        <button onClick={() => navigate("/")}>Return Home</button>
      </div>
    );
  }

  return (
    <div
      className="post-container"
      style={{ maxWidth: "800px", margin: "0 auto" }}
    >
      <button
        onClick={() => navigate(-1)}
        style={{ marginBottom: "1rem", cursor: "pointer" }}
      >
        ← Go Back
      </button>

      <article>
        <h1>{post.title}</h1>
        <hr />
        <p style={{ fontSize: "1.2rem", lineHeight: "1.6", marginTop: "1rem" }}>
          {post.content}
        </p>
      </article>
    </div>
  );
}
