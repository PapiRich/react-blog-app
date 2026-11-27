
import { useState } from "react";
import { useNavigate, Navigate, Link } from "react-router";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const result = login(username, password);

    if (result.success) {
      navigate("/blog", { replace: true });
    } else {
      setError(result.message);
    }
  }

  if (isAuthenticated) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <main className="login-container">
      <div className="login-card">
        <h1>Welcome Back!</h1>

        <p>Log in to explore our blog and join the conversation.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>

            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="login-button">
            Login
          </button>
        </form>

        <div className="demo-credentials">
          <h3>Demo Login</h3>
          <p>Username: demo</p>
          <p>Password: blog123</p>
        </div>

        <Link to="/" className="back-link">
          ← Back to Homepage
        </Link>
      </div>
    </main>
  );
}

export default LoginPage;
