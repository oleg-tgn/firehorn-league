import * as z from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(1, "Required"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const emptyLoginValues: LoginFormValues = { email: "", password: "" };
