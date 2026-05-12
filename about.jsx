// app/routes/about.jsx

export default function About() {
  return (
    <div
      className="about-container"
      style={{ padding: "2rem", lineHeight: "1.6" }}
    >
      <h1>About This Blog</h1>
      <div className="about-content">
        <p>
          Welcome to my tech blog! This is a space where I share insights, tips,
          and tutorials about modern web development with React and React
          Router.
        </p>
        <p>
          My mission is to help developers navigate the ever-changing landscape
          of frontend development with practical, easy-to-understand content.
        </p>

        <h2>What You'll Find Here</h2>
        <ul>
          <li>React best practices and tips</li>
          <li>State management strategies</li>
          <li>Routing and navigation patterns</li>
          <li>Modern web development trends</li>
        </ul>

        <h2>About the Developer</h2>
        <p>
          I'm a passionate frontend developer with experience in React,
          TypeScript, and modern JavaScript frameworks. I love building
          intuitive user interfaces and sharing knowledge with the community.
        </p>
      </div>
    </div>
  );
}
