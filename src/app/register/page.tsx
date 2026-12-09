"use client";

import { RequireGuest } from "@/components/auth-gates";
import { RegisterForm } from "@/components/register-form";

export default function RegisterPage() {
  return (
    <RequireGuest>
      <main className="mx-auto w-full max-w-sm px-4 py-16">
        <RegisterForm />
      </main>
    </RequireGuest>
  );
}
