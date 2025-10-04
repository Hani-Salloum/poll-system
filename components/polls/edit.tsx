"use client";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Input } from "../reusable/input";
import Button from "../reusable/btn";
import { Poll } from "@/types/poll";
import { PollFormData, pollSchema } from "@/schemas/pollSchema";
import { QuestionField } from "./question-field";
import { updatePollById } from "@/requests/poll";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

interface EditPollFormProps {
  poll: Poll;
}

export default function EditPollForm({ poll }: EditPollFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PollFormData>({
    resolver: zodResolver(pollSchema),
    defaultValues: {
      title: poll.title,
      description: poll.description || "",
      questions: poll.questions,
    },
  });

  const {
    fields: questions,
    append: appendQuestion,
    remove: removeQuestion,
  } = useFieldArray({
    control,
    name: "questions",
  });

  const onSubmit = async (data: PollFormData) => {
    try {
      setLoading(true);
      await updatePollById(Number(poll.id), data as Poll);
      toast.success("تم تعديل الاستطلاع بنجاح");
      router.push("/dashboard/polls");
    } catch (err) {
      toast.success("حدث خطأ ما");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white py-12 space-y-8 flex flex-col h-full">
      <div className="overflow-y-scroll max-h-full flex flex-col gap-6 px-8 no-scrollbar">
        <div className="w-full">
          <Input
            label="عنوان الاستطلاع"
            labelPosition="top"
            rtl
            {...register("title")}
            error={errors.title?.message}
          />
        </div>

        <div className="w-full">
          <Input
            label="وصف الاستطلاع"
            labelPosition="top"
            rtl
            {...register("description")}
            error={errors.description?.message}
          />
        </div>

        <div className="w-[100%] mx-auto h-[2px] bg-[#777] my-5" />

        {questions.map((question, qIndex) => (
          <QuestionField
            key={question.id}
            qIndex={qIndex}
            register={register}
            control={control}
            errors={errors}
            onRemove={() => removeQuestion(qIndex)}
            canRemove={questions.length > 1}
          />
        ))}

        <div className="flex justify-start mt-12 gap-4">
          <Button
            variant="main"
            onClick={handleSubmit(onSubmit)}
            title="حفظ الاستطلاع"
            loading={loading}
          />
          <Button
            variant="main"
            title="إضافة سؤال"
            onClick={() => {
              appendQuestion({
                text: "",
                answers: [
                  { text: "", points: 0 },
                  { text: "", points: 0 },
                ],
              });
            }}
          />
        </div>
      </div>
    </div>
  );
}
