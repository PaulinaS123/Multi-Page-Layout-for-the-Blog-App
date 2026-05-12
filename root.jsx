import {
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

// Import the stylesheet with the ?url suffix required by React Router v7
import stylesheet from "./root.css?url";

// This function tells React Router to inject the CSS into the <head>
export const links = () => [{ rel: "stylesheet", href: stylesheet }];

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        {/* This tag renders the link from the links() function above */}
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            My Blog
          </Link>
          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link">
                About
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className="main-content">
        {/* This is where your Home, About, and Post pages render */}
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>© 2026 My Blog. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
