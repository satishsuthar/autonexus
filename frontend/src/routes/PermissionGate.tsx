import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/AuthProvider";

export function PermissionGate({
  permission,
  children
}: {
  permission: string;
  children: React.ReactNode;
}) {
  const { hasPermission } = useAuth();

  if (!hasPermission(permission)) {
    return <Navigate to="/access-denied" replace />;
  }

  return children;
}
