import { Navigate } from "react-router-dom";
import { LoadingScreen } from "../components/layout/LoadingScreen";
import { useAuth } from "../features/auth/AuthProvider";

export function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (session) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
