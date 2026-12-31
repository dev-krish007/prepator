import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name is too short").max(80),
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters").max(100),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

export const problemRunSchema = z.object({
  code: z.string().min(1).max(20000),
  language: z.enum(["cpp", "python", "java"]),
  stdin: z.string().max(10000).optional().default(""),
});

export const submissionSchema = problemRunSchema.extend({
  problemId: z.string().min(1),
});
