import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Wrap any page that should require login. If there's no user, we redirect
// to /login instead of rendering the protected page.
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // While we're still checking localStorage, don't flash the login page.
  if (loading) return <p style={{ padding: 24 }}>Loading...</p>;

  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;
