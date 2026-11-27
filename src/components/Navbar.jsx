
import { NavLink, useNavigate } from "react-router";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <nav className="navbar">
      <NavLink to="/" end>
        Home
      </NavLink>

      <NavLink to="/blog">
        Blog Posts
      </NavLink>

      <NavLink to="/post/1">
        First Post
      </NavLink>

      <NavLink to="/contact">
        Contact
      </NavLink>

      {isAuthenticated ? (
        <>
          <span className="nav-username">
            Hi, {user.username}!
          </span>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </>
      ) : (
        <NavLink to="/login" className="nav-login">
          Login
        </NavLink>
      )}

      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
      >
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>
    </nav>
  );
}

export default Navbar;
