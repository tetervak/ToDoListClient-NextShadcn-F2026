"use client";

import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

import { Toaster } from "@/components/ui/sonner";
import { meKey } from "@/hooks/use-auth";
import { ApiError } from "@/lib/api";

function isUnauthorized(error: unknown) {
  return error instanceof ApiError && error.status === 401;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => {
    // If the session expires, any request may come back 401. Mark the user as
    // logged out and <RequireAuth> takes them to the login page.
    const onError = (error: Error) => {
      if (isUnauthorized(error)) client.setQueryData(meKey, null);
    };
    const client: QueryClient = new QueryClient({
      queryCache: new QueryCache({ onError }),
      mutationCache: new MutationCache({ onError }),
      defaultOptions: {
        queries: {
          // Retrying won't fix a 4xx error (401, 403, 404...), so only retry other failures.
          retry: (failureCount, error) =>
            !(error instanceof ApiError && error.status < 500) && failureCount < 2,
        },
      },
    });
    return client;
  });

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster richColors position="top-center" />
    </QueryClientProvider>
  );
}
