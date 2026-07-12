import type { Session, SpaceKind, SpaceRole } from "@mythings/api-client";
import * as Linking from "expo-linking";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { parseAuthDeepLink } from "../lib/auth-deep-link";
import { isMobileSupabaseConfigured, mobileSupabase } from "../lib/supabase";

export interface MobileAccountSpace {
  readonly id: string;
  readonly kind: SpaceKind;
  readonly name: string;
  readonly role: SpaceRole;
}

export interface MobileAccount {
  readonly activeSpaceId: string | null;
  readonly displayName: string;
  readonly initials: string;
  readonly spaces: readonly MobileAccountSpace[];
  readonly userId: string;
}

interface AuthSessionContextValue {
  readonly account: MobileAccount | null;
  readonly accountLoading: boolean;
  readonly authError: string | null;
  readonly configured: boolean;
  readonly initializing: boolean;
  readonly recoveryReady: boolean;
  readonly session: Session | null;
  readonly changeActiveSpace: (spaceId: string) => Promise<MobileAccountSpace>;
  readonly clearAuthError: () => void;
  readonly refreshAccount: () => Promise<void>;
  readonly setRecoveryReady: (ready: boolean) => void;
  readonly signOut: () => Promise<void>;
}

const AuthSessionContext = createContext<AuthSessionContextValue | undefined>(undefined);

function initialsFor(displayName: string) {
  return (
    displayName
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "MT"
  );
}

export function AuthSessionProvider({ children }: { readonly children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [account, setAccount] = useState<MobileAccount | null>(null);
  const [initializing, setInitializing] = useState(isMobileSupabaseConfigured);
  const [accountLoading, setAccountLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [recoveryReady, setRecoveryReady] = useState(false);

  const refreshAccount = useCallback(async () => {
    if (mobileSupabase === null || session === null) {
      setAccount(null);
      return;
    }

    setAccountLoading(true);
    const { data: claimsData, error: claimsError } =
      await mobileSupabase.auth.getClaims();
    const userId = claimsData?.claims?.sub;
    if (claimsError !== null || typeof userId !== "string") {
      setAccount(null);
      setAccountLoading(false);
      setAuthError("No se pudo verificar la sesión.");
      return;
    }

    const [profileResult, membershipsResult] = await Promise.all([
      mobileSupabase
        .from("profiles")
        .select("display_name, active_space_id")
        .eq("id", userId)
        .single(),
      mobileSupabase
        .from("space_members")
        .select("role, spaces!inner(id, name, kind)")
        .eq("user_id", userId)
        .eq("status", "active"),
    ]);

    if (profileResult.error !== null || membershipsResult.error !== null) {
      setAccount(null);
      setAccountLoading(false);
      setAuthError("No se pudieron cargar tus espacios.");
      return;
    }

    const displayName = profileResult.data.display_name;
    setAccount({
      activeSpaceId: profileResult.data.active_space_id,
      displayName,
      initials: initialsFor(displayName),
      spaces: membershipsResult.data.map(({ role, spaces: space }) => ({
        id: space.id,
        kind: space.kind as SpaceKind,
        name: space.name,
        role: role as SpaceRole,
      })),
      userId,
    });
    setAuthError(null);
    setAccountLoading(false);
  }, [session]);

  useEffect(() => {
    if (mobileSupabase === null) {
      setInitializing(false);
      return;
    }

    let active = true;
    void mobileSupabase.auth.getSession().then(({ data }) => {
      if (active) {
        if (data.session !== null) setAccountLoading(true);
        setSession(data.session);
        setInitializing(false);
      }
    });
    const { data } = mobileSupabase.auth.onAuthStateChange((_event, nextSession) => {
      if (nextSession !== null) setAccountLoading(true);
      setSession(nextSession);
      setInitializing(false);
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    void refreshAccount();
  }, [refreshAccount]);

  const handleUrl = useCallback(async (url: string) => {
    if (mobileSupabase === null) return;
    const parsed = parseAuthDeepLink(url);
    if (parsed.error !== null) {
      setAuthError("El enlace no es válido o ha caducado.");
      return;
    }
    if (parsed.payload === null) return;

    const { error } = await mobileSupabase.auth.setSession({
      access_token: parsed.payload.accessToken,
      refresh_token: parsed.payload.refreshToken,
    });
    if (error !== null) {
      setAuthError("No se pudo recuperar la sesión desde el enlace.");
      return;
    }

    setRecoveryReady(parsed.payload.type === "recovery");
    setAuthError(null);
  }, []);

  useEffect(() => {
    void Linking.getInitialURL().then((url) => {
      if (url !== null) void handleUrl(url);
    });
    const subscription = Linking.addEventListener("url", ({ url }) => {
      void handleUrl(url);
    });
    return () => subscription.remove();
  }, [handleUrl]);

  const changeActiveSpace = useCallback(
    async (spaceId: string) => {
      if (mobileSupabase === null || account === null) {
        throw new Error("Authentication required");
      }
      const target = account.spaces.find((space) => space.id === spaceId);
      if (target === undefined) throw new Error("Unknown space");

      const { error } = await mobileSupabase
        .from("profiles")
        .update({ active_space_id: spaceId })
        .eq("id", account.userId);
      if (error !== null) throw error;

      setAccount({ ...account, activeSpaceId: spaceId });
      return target;
    },
    [account],
  );

  const signOut = useCallback(async () => {
    if (mobileSupabase !== null) await mobileSupabase.auth.signOut();
    setAccount(null);
    setRecoveryReady(false);
  }, []);

  const value = useMemo<AuthSessionContextValue>(
    () => ({
      account,
      accountLoading,
      authError,
      changeActiveSpace,
      clearAuthError: () => setAuthError(null),
      configured: isMobileSupabaseConfigured,
      initializing,
      recoveryReady,
      refreshAccount,
      session,
      setRecoveryReady,
      signOut,
    }),
    [
      account,
      accountLoading,
      authError,
      changeActiveSpace,
      initializing,
      recoveryReady,
      refreshAccount,
      session,
      signOut,
    ],
  );

  return (
    <AuthSessionContext.Provider value={value}>{children}</AuthSessionContext.Provider>
  );
}

export function useAuthSession() {
  const context = useContext(AuthSessionContext);
  if (context === undefined) {
    throw new Error("useAuthSession must be used inside AuthSessionProvider.");
  }
  return context;
}
