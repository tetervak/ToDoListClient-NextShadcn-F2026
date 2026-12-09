import { z } from "zod";

// Form validation rules. They mirror the server's Bean Validation rules,
// so users get instant feedback; the server still checks everything.

export const loginSchema = z.object({
  username: z.string().trim().min(1, "Enter your username"),
  password: z.string().min(1, "Enter your password"),
});
export type LoginValues = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, "At least 3 characters")
      .max(50, "At most 50 characters")
      .regex(/^[A-Za-z0-9_.-]+$/, "Only letters, digits, dots, dashes and underscores"),
    password: z.string().min(8, "At least 8 characters").max(100, "At most 100 characters"),
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export type RegisterValues = z.infer<typeof registerSchema>;

const title = z.string().trim().min(1, "The title can't be empty").max(200, "At most 200 characters");

export const newTodoSchema = z.object({ title });
export type NewTodoValues = z.infer<typeof newTodoSchema>;

export const editTodoSchema = z.object({ title, completed: z.boolean() });
export type EditTodoValues = z.infer<typeof editTodoSchema>;
