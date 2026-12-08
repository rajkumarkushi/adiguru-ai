
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check whether the student is already logged in
  async function checkAuth() {
    try {
      const response = await fetch(
        "http://localhost:5000/api/users/profile",
        {
          credentials: "include",
        }
      );

      if (!response.ok) {
        setUser(null);
        return;
      }

      const data = await response.json();
      setUser(data.user);

    } catch (error) {
      console.log("Authentication check failed:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  // Check login status when the application starts
  useEffect(() => {
    checkAuth();
  }, []);

  // Logout function
  async function logout() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/users/logout",
      {
        method: "POST",
        credentials: "include",
      }
    );

    if (!response.ok) {
      throw new Error("Logout failed");
    }

    setUser(null);

  } catch (error) {
    console.log("Logout error:", error);
  }
}

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to access authentication data
export function useAuth() {
  return useContext(AuthContext);
}
