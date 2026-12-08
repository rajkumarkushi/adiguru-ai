
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // Wait until authentication check finishes
  if (loading) {
    return <p className="p-8 text-center">Checking authentication...</p>;
  }

  // If not logged in, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If logged in, display the requested page
  return children;
}

export default ProtectedRoute;
