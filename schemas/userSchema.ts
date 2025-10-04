import { z } from "zod";

export const userSchema = z.object({
    name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل"),
    password: z.string().min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل"),
    email: z.string().email("البريد الإلكتروني غير صحيح"),
});

export type UserFormData = z.infer<typeof userSchema>;
