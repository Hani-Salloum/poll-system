import { z } from "zod";

export const loginSchema = z.object({
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل"),
  email: z.string().email("البريد الإلكتروني غير صحيح"),
});

export type LoginData = z.infer<typeof loginSchema>;
