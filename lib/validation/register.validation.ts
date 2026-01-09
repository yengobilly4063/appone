import { z } from "zod";

export const registerSchema = z.object({
    email: z.email("Invalid email"),
    password: z.string().min(6, { error: "Password must be min 6 characters" }),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
