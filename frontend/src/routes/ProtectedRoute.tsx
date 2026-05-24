import { Navigate, useLocation } from "react-router-dom";
import { LoadingScreen } from "../components/layout/LoadingScreen";
import { useAuth } from "../features/auth/AuthProvider";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { session, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
