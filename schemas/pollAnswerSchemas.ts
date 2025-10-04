import { z } from "zod";

export const step1Schema = z.object({
  full_name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل"),
  phone: z.string().min(9, "رقم الهاتف يجب أن يكون 9 أرقام على الأقل"),
  email: z.string().email("البريد الإلكتروني غير صحيح"),
  work_status: z.string().min(1, "الحالة الوظيفية مطلوبة"),
  education: z.string().min(3, "التعليم يجب أن يكون 3 أحرف على الأقل"),
  gender: z.string().min(1, "الجنس مطلوب"),
  birth_date: z.string().refine((val) => {
    const birthDate = new Date(val);
    const today = new Date();
    const twelveYearsAgo = new Date(
      today.getFullYear() - 12,
      today.getMonth(),
      today.getDate()
    );
    return birthDate <= twelveYearsAgo;
  }, "يجب أن يكون العمر 12 سنة على الأقل"),
  address: z.string().min(3, "العنوان يجب أن يكون 3 أحرف على الأقل"),
});

const pollAnswer = z.object({
  questionId: z.number(),
  answerId: z.number(),
});

export const step2Schema = z.object({
  answers: z.array(pollAnswer),
});

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
