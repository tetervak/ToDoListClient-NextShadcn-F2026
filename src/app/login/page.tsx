"use client";

import { RequireGuest } from "@/components/auth-gates";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <RequireGuest>
      <main className="mx-auto w-full max-w-sm px-4 py-16">
        <LoginForm />
      </main>
    </RequireGuest>
  );
}
