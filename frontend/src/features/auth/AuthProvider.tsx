import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { AuthSession } from "../../types/auth";
import * as authApi from "./authApi";

type AuthContextValue = {
  session: AuthSession | null;
  isLoading: boolean;
  error: string | null;
  loginWithCredentials: (email: string, password: string) => Promise<void>;
  loginWithDemo: () => Promise<void>;
  registerAccount: (input: Parameters<typeof authApi.register>[0]) => Promise<void>;
  logoutUser: () => Promise<void>;
  refreshSession: () => Promise<void>;
  hasPermission: (permission: string) => boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshSession = useCallback(async () => {
    setIsLoading(true);
    try {
      const nextSession = await authApi.getCurrentUser();
      setSession(nextSession);
      setError(null);
    } catch {
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const loginWithCredentials = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await authApi.login(email, password);
      setSession({ user: result.user, tenant: result.tenant, role: result.role, permissions: result.permissions });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loginWithDemo = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await authApi.demoLogin();
      setSession({ user: result.user, tenant: result.tenant, role: result.role, permissions: result.permissions });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Demo login failed.");
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const registerAccount = useCallback(async (input: Parameters<typeof authApi.register>[0]) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await authApi.register(input);
      setSession({ user: result.user, tenant: result.tenant, role: result.role, permissions: result.permissions });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logoutUser = useCallback(async () => {
    setIsLoading(true);
    try {
      await authApi.logout();
    } finally {
      setSession(null);
      setIsLoading(false);
    }
  }, []);

  const hasPermission = useCallback(
    (permission: string) => Boolean(session?.permissions.includes(permission)),
    [session]
  );

  const value = useMemo(
    () => ({
      session,
      isLoading,
      error,
      loginWithCredentials,
      loginWithDemo,
      registerAccount,
      logoutUser,
      refreshSession,
      hasPermission
    }),
    [session, isLoading, error, loginWithCredentials, loginWithDemo, registerAccount, logoutUser, refreshSession, hasPermission]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used within AuthProvider.");
  }
  return value;
}
