
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("blogUser");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = Boolean(user);

  function login(username, password) {
    if (!username.trim() || !password.trim()) {
      return {
        success: false,
        message: "Please enter your username and password."
      };
    }

    if (password.length < 6) {
      return {
        success: false,
        message: "Password must be at least 6 characters."
      };
    }

    const userData = {
      username: username.trim()
    };

    setUser(userData);
    localStorage.setItem("blogUser", JSON.stringify(userData));

    return {
      success: true
    };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("blogUser");
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
