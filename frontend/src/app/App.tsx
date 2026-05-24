import { Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "../features/auth/LoginPage";
import { RegisterPage } from "../features/auth/RegisterPage";
import { AccessDeniedPage } from "../features/dashboard/AccessDeniedPage";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { RoleListPage } from "../features/roles/RoleListPage";
import { UserEditPage } from "../features/users/UserEditPage";
import { UserListPage } from "../features/users/UserListPage";
import { SettingsPage } from "../features/settings/SettingsPage";
import { PermissionGate } from "../routes/PermissionGate";
import { ProtectedRoute } from "../routes/ProtectedRoute";
import { PublicOnlyRoute } from "../routes/PublicOnlyRoute";

export function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <RegisterPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <PermissionGate permission="dashboard.view">
              <DashboardPage />
            </PermissionGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/users"
        element={
          <ProtectedRoute>
            <PermissionGate permission="users.view">
              <UserListPage />
            </PermissionGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/users/:id"
        element={
          <ProtectedRoute>
            <PermissionGate permission="users.view">
              <UserEditPage />
            </PermissionGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/roles"
        element={
          <ProtectedRoute>
            <PermissionGate permission="roles.view">
              <RoleListPage />
            </PermissionGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <PermissionGate permission="settings.view">
              <SettingsPage />
            </PermissionGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/access-denied"
        element={
          <ProtectedRoute>
            <AccessDeniedPage />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
