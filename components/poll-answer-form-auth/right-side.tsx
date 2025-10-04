"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Step2Data, step2Schema } from "@/schemas/pollAnswerSchemas";
import Button from "../reusable/poll-btn";
import { Question } from "@/types/question";
import { useState } from "react";
import { PollAnswerPayload } from "@/types/poll-answer";
import QuestionComponent from "../reusable/question";
import { addAuthUserAnswer } from "@/requests/poll-answer";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function RightSide({
  questions: allQuestions,
  pollId,
}: {
  questions: Array<Question>;
  pollId: number;
}) {
  const router = useRouter();

  const [isError, setIsError] = useState(false);
  const [answers, setAnswers] = useState(
    allQuestions.map((item: Question) => ({
      questionId: item.id,
      answerId: "",
    }))
  );

  const { handleSubmit, setValue } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {},
  });

  const checkValidty = () => {
    for (let i = 0; i < answers.length; i++) {
      if (answers[i].answerId == "") {
        return false;
      }
    }
    return true;
  };

  const onSubmit = async (data: Step2Data) => {
    if (!checkValidty()) {
      setIsError(true);
      return;
    }

    setIsError(false);

    //@ts-expect-error important
    setValue("answers", answers);

    try {
      await addAuthUserAnswer(pollId, data as unknown as PollAnswerPayload);
      toast.success("تم الإضافة  بنجاح");
      router.push(`/dashboard/polls/answers/${pollId}`);
    } catch (err) {
      toast.error("حدث خطأ ما");
    }
  };

  const handleChangeAnswer = (qId: number, aId: string) => {
    const temp = answers.map((item) => {
      if (item.questionId === qId)
        return { questionId: Number(qId), answerId: Number(aId) };
      return {
        questionId: Number(item.questionId),
        answerId: Number(item.answerId),
      };
    });
    //@ts-expect-error important
    setAnswers(temp);
    setValue("answers", temp);
    console.log(temp);
  };

  return (
    <div className="space-y-8 pt-12 flex flex-col h-full">
      <div className="overflow-y-scroll max-h-[92%] h-[92%] flex flex-col gap-12 px-8 no-scrollbar">
        {allQuestions.length &&
          allQuestions.map((item: Question, index) => (
            <QuestionComponent
              key={item.id}
              value={answers.find((i) => i.questionId === item.id)?.answerId}
              onChange={(value) =>
                handleChangeAnswer(item.id || 0, value.toString())
              }
              data={item}
            />
          ))}
        {isError && (
          <p className="text-red-500 mt-3 text-lg">
            You should answer all questions
          </p>
        )}
        <div></div>
      </div>

      <div className="h-[8%]">
        <Button onClick={handleSubmit(onSubmit)} title="تم" />
      </div>
    </div>
  );
}
