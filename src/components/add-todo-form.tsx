"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useCreateTodo } from "@/hooks/use-todos";
import { newTodoSchema, type NewTodoValues } from "@/lib/schemas";

export function AddTodoForm() {
  const createTodo = useCreateTodo();
  const form = useForm<NewTodoValues>({
    resolver: zodResolver(newTodoSchema),
    defaultValues: { title: "" },
  });

  const onSubmit = (values: NewTodoValues) =>
    createTodo.mutate(values, {
      onSuccess: () => form.reset(),
      onError: (error) => toast.error(error.message),
    });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <Controller
        name="title"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="new-todo" className="sr-only">
              New to-do
            </FieldLabel>
            <div className="flex gap-2">
              <Input
                {...field}
                id="new-todo"
                placeholder="What needs to be done?"
                autoComplete="off"
                aria-invalid={fieldState.invalid}
              />
              <Button type="submit" disabled={createTodo.isPending}>
                {createTodo.isPending ? <Spinner /> : <PlusIcon />}
                Add
              </Button>
            </div>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
    </form>
  );
}
