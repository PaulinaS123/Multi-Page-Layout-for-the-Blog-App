# Multi-Page-Layout-for-the-Blog-App

# React Router v7 Blog Application

A functional Multi-Page Application (MPA) built with **React Router v7** (formerly Remix). This project demonstrates modern frontend routing techniques, including file-based routing, persistent layouts, and dynamic content loading.

## 🚀 Features

- **Multi-Page Navigation**: Seamlessly transition between Home, About, and Post views.
- **Persistent Layout**: Uses the `<Outlet />` pattern to maintain a consistent Navigation Bar and Footer across all pages.
- **Dynamic Routing**: Uses dynamic URL parameters (`:postId`) to fetch and display specific blog post data.
- **Programmatic Navigation**: Implementation of the `useNavigate` hook for "Go Back" functionality.
- **Modern UI**: Styled with custom CSS featuring a dark-mode navbar and responsive card layouts.

## 🛠️ Tech Stack

- **Framework**: React Router v7 / Remix
- **Styling**: Standard CSS (root.css)
- **Language**: JavaScript / JSX

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/PaulinaS123/Multi-Page-Layout-for-the-Blog-App.git]
   cd blog-remix-app
   ```

2. Install dependencies:

```Bash
npm install
```
3. Run the development server:

```Bash
npm run dev
```
View the app:
Open http://localhost:5173 (or the port shown in your terminal) in your browser.

## 🧪 Test Cases
As required for the assignment, the following cases were tested during development:

### Normal Cases
Home Feed Rendering: Verified that all posts from app/data/posts.js appear as cards on the home page.

Navigation Links: Confirmed that clicking "About" and "Home" in the navbar switches views without a full page reload.

Post Selection: Clicking "Read Full Post" correctly routes to /posts/:id and displays the correct content.

### Edge Cases
Invalid Post ID: Navigating to a non-existent ID (e.g., /posts/999) displays a "Post Not Found" message with a button to return home.

Programmatic "Go Back": Verified that clicking the "Go Back" button on a post detail page correctly returns the user to their previous scroll position on the Home feed.

URL Direct Entry: Confirmed that typing /about directly into the browser address bar loads the About page correctly without 404 errors.

## 📁 Project Structure
app/root.jsx: The main layout and entry point.

app/routes/: Contains all page components (home.tsx, about.jsx, post.$postId.jsx).

app/data/posts.js: The central data source for blog content.

app/root.css: Global styles and UI personality.
