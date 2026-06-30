"use client";

import { useCallback, useState } from "react";
import {
  signInEmail,
  signUpEmail,
  signInWithGoogle,
  signOutCurrent,
} from "@/services/auth.service";
import { useAuthStore } from "@/store";
import type { UserProfile } from "@/types";

export function useAuthActions() {
  const setUser = useAuthStore((s) => s.setUser);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleError = useCallback((err: unknown, fallback: string) => {
    if (err instanceof Error) {
      setError(err.message);
    } else {
      setError(fallback);
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      setBusy(true);
      setError(null);
      try {
        const profile: UserProfile = await signInEmail(email, password);
        setUser(profile);
        return profile;
      } catch (err) {
        handleError(err, "Đăng nhập thất bại");
        return null;
      } finally {
        setBusy(false);
      }
    },
    [handleError, setUser],
  );

  const register = useCallback(
    async (email: string, password: string, name: string) => {
      setBusy(true);
      setError(null);
      try {
        const profile = await signUpEmail(email, password, name);
        setUser(profile);
        return profile;
      } catch (err) {
        handleError(err, "Đăng ký thất bại");
        return null;
      } finally {
        setBusy(false);
      }
    },
    [handleError, setUser],
  );

  const google = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      const profile = await signInWithGoogle();
      setUser(profile);
      return profile;
    } catch (err) {
      handleError(err, "Đăng nhập Google thất bại");
      return null;
    } finally {
      setBusy(false);
    }
  }, [handleError, setUser]);

  const logout = useCallback(async () => {
    setBusy(true);
    try {
      await signOutCurrent();
      setUser(null);
    } finally {
      setBusy(false);
    }
  }, [setUser]);

  return { login, register, google, logout, busy, error };
}
