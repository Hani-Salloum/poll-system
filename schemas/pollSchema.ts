import { z } from "zod";

export const pollSchema = z.object({
  title: z.string().min(1, "العنوان مطلوب"),
  description: z.string().optional(),
  questions: z
    .array(
      z.object({
        text: z.string().min(1, "نص السؤال مطلوب"),
        answers: z
          .array(
            z.object({
              text: z.string().min(1, "نص الإجابة مطلوب"),
              points: z.number().min(0, "النقاط يجب أن تكون 0 أو أكثر"),
            })
          )
          .min(2, "يجب إضافة إجابتين على الأقل"),
      })
    )
    .min(1, "يجب إضافة سؤال واحد على الأقل"),
});

export type PollFormData = z.infer<typeof pollSchema>;
