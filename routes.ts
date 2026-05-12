// app/routes.ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  // 1. Home Page (Points to your home.tsx)
  index("routes/home.tsx"),

  // 2. About Page (Points to your about.jsx)
  route("about", "routes/about.jsx"),

  // 3. Post Detail (Points to your post.$postId.jsx)
  // Ensure this matches the EXACT filename seen in image_9eac9c.jpg
  route("posts/:postId", "routes/post.$postId.jsx"),
] satisfies RouteConfig;
