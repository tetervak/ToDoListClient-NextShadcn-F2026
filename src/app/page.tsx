"use client";

import { LogOutIcon } from "lucide-react";

import { AddTodoForm } from "@/components/add-todo-form";
import { RequireAuth } from "@/components/auth-gates";
import { TodoList } from "@/components/todo-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useLogout, useMe } from "@/hooks/use-auth";
import { useTodos } from "@/hooks/use-todos";

export default function HomePage() {
  return (
    <RequireAuth>
      <main className="mx-auto w-full max-w-xl px-4 py-12">
        <TodoCard />
      </main>
    </RequireAuth>
  );
}

function TodoCard() {
  const { data: user } = useMe();
  const { data: todos } = useTodos();
  const logout = useLogout();
  const remaining = todos?.filter((t) => !t.completed).length;

  return (
    <Card className="gap-0 pb-0">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2 text-xl">
          My to-dos
          {remaining !== undefined && <Badge variant="secondary">{remaining} left</Badge>}
        </CardTitle>
        <CardDescription>Logged in as {user?.username}</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm" onClick={() => logout.mutate()} disabled={logout.isPending}>
            {logout.isPending ? <Spinner /> : <LogOutIcon />}
            Log out
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="border-b py-4">
        <AddTodoForm />
      </CardContent>
      <CardContent className="px-0">
        <TodoList />
      </CardContent>
    </Card>
  );
}
