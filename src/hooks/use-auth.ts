"use client";

import { type QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api, ApiError, type User } from "@/lib/api";
import type { LoginValues, RegisterValues } from "@/lib/schemas";

export const meKey = ["me"] as const;

/** The logged-in user, or null when nobody is logged in. */
export function useMe() {
  return useQuery({
    queryKey: meKey,
    queryFn: async () => {
      try {
        return await api<User>("/auth/me");
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return null;
        throw error;
      }
    },
  });
}

/** Records who is logged in now and forgets data cached for the previous user. */
function setCurrentUser(queryClient: QueryClient, user: User | null) {
  queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== meKey[0] });
  queryClient.setQueryData(meKey, user); // <RequireAuth>/<RequireGuest> react and redirect
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: LoginValues) => api<User>("/auth/login", "POST", values),
    onSuccess: (user) => setCurrentUser(queryClient, user),
  });
}

/** Creates the account, then logs straight in. */
export function useRegister() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ username, password }: RegisterValues) => {
      await api<User>("/auth/register", "POST", { username, password });
      return api<User>("/auth/login", "POST", { username, password });
    },
    onSuccess: (user) => setCurrentUser(queryClient, user),
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api<void>("/auth/logout", "POST"),
    onSettled: () => setCurrentUser(queryClient, null),
  });
}
