import { Navigate, Outlet } from "react-router-dom";
import { getStoredUser } from "../services/api";

export default function ProtectedRoute({ user, children }) {
  const currentUser = user ?? getStoredUser();

  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  return children ?? <Outlet />;
}