
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

function HomePage() {
  const { user, isAuthenticated } = useAuth();

  return (
    <main className="home-container">

      <section className="hero-section">
        <span className="hero-tag">READ. EXPLORE. CONNECT.</span>

        <h1>
          {isAuthenticated
            ? `Welcome back, ${user.username}!`
            : "Welcome to My Blog"}
        </h1>

        <p>
          Discover interesting stories, explore new ideas,
          and connect with others through meaningful conversations.
          Your next great read starts here.
        </p>

        <div className="hero-buttons">
          <Link to="/blog" className="hero-primary">
            Explore Blog →
          </Link>

          {!isAuthenticated && (
            <Link to="/login" className="hero-secondary">
              Login
            </Link>
          )}
        </div>
      </section>

      <section className="features-section">
        <h2>What You Can Explore</h2>

        <div className="features-grid">

          <article className="feature-card">
            <span className="feature-icon">📚</span>
            <h3>Discover Stories</h3>
            <p>
              Explore 100 blog posts and discover different
              topics, stories, and perspectives.
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">💬</span>
            <h3>Join the Conversation</h3>
            <p>
              Share your thoughts, leave comments, and
              engage with the blog community.
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">🌙</span>
            <h3>Make It Yours</h3>
            <p>
              Switch between light and dark mode for
              a personalized reading experience.
            </p>
          </article>

        </div>
      </section>

      <section className="home-cta">
        <h2>Ready to Start Exploring?</h2>

        <p>
          Find your next favorite post and become part
          of the conversation.
        </p>

        <Link
          to={isAuthenticated ? "/blog" : "/login"}
          className="hero-primary"
        >
          {isAuthenticated ? "Browse Posts" : "Get Started"}
        </Link>
      </section>

    </main>
  );
}

export default HomePage;
