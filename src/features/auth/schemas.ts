import { z } from "zod";

export const loginSchema = z.object({
  email: z.email().min(1),
  password: z.string().min(8),
});

export const registerSchema = z.object({
  name: z.string().min(1, "Name required."),
  email: z.email(),
  password: z.string().min(8, "Password required."),
});
