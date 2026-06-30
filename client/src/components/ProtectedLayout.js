import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "./Navbar";

// A "layout route": it guards a whole group of pages at once.
// - If still checking storage -> show nothing yet.
// - If not logged in -> redirect to /login.
// - If logged in -> render the Navbar + the matched child page (<Outlet/>).
export default function ProtectedLayout() {
  const { user, loading } = useAuth();

  if (loading) return <p style={{ padding: 24 }}>Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
