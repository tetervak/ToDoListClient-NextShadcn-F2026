"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { useMe } from "@/hooks/use-auth";

function FullPageSpinner() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <Spinner className="size-6 text-muted-foreground" />
    </div>
  );
}

function ServerDown() {
  return (
    <div className="mx-auto mt-16 w-full max-w-md px-4">
      <Alert variant="destructive">
        <AlertTitle>Can&apos;t reach the server</AlertTitle>
        <AlertDescription>Make sure the Spring Boot server is running on port 8080.</AlertDescription>
      </Alert>
    </div>
  );
}

/** Shows its children only to a logged-in user; everyone else goes to /login. */
export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { data: user, isError } = useMe();
  const router = useRouter();

  useEffect(() => {
    if (user === null) router.replace("/login");
  }, [user, router]);

  if (isError) return <ServerDown />;
  if (!user) return <FullPageSpinner />;
  return children;
}

/** For the login and register pages: a user who is already logged in goes to the list. */
export function RequireGuest({ children }: { children: React.ReactNode }) {
  const { data: user, isError } = useMe();
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace("/");
  }, [user, router]);

  if (isError) return <ServerDown />;
  if (user !== null) return <FullPageSpinner />;
  return children;
}
