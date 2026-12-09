"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api, type Todo } from "@/lib/api";
import type { EditTodoValues, NewTodoValues } from "@/lib/schemas";

const todosKey = ["todos"] as const;

/** The logged-in user's to-dos. The server decides whose list this is from the session. */
export function useTodos() {
  return useQuery({
    queryKey: todosKey,
    queryFn: () => api<Todo[]>("/todos"),
  });
}

export function useCreateTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: NewTodoValues) => api<Todo>("/todos", "POST", values),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: todosKey }),
  });
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...values }: EditTodoValues & { id: number }) =>
      api<Todo>(`/todos/${id}`, "PUT", values),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: todosKey }),
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api<void>(`/todos/${id}`, "DELETE"),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: todosKey }),
  });
}
