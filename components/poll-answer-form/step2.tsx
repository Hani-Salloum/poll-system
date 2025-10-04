import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Step2Data, step2Schema } from "@/schemas/pollAnswerSchemas";
import { useFormStore } from "@/store/pollAnswerStore";
import Button from "../reusable/poll-btn";
import { Question } from "@/types/question";
import { useState } from "react";
import QuestionComponent from "../reusable/question";

export default function Step2({
  onNext,
  questions: allQuestions,
}: {
  onNext: () => void;
  questions: Array<Question>;
}) {
  const { formData, saveStepData, markStepComplete } = useFormStore();

  const [isError, setIsError] = useState(false);
  const [answers, setAnswers] = useState(
    allQuestions.map((item: Question) => ({
      questionId: item.id,
      answerId: "",
    }))
  );

  const {
    setValue,
    formState: { errors },
  } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: formData.step2,
  });

  const checkValidty = () => {
    for (let i = 0; i < answers.length; i++) {
      if (answers[i].answerId == "") {
        return false;
      }
    }
    return true;
  };

  const onSubmit = (data: Step2Data) => {
    if (!checkValidty()) {
      setIsError(true);
      return;
    }

    //@ts-expect-error important
    setValue("answers", answers);
    saveStepData(2, { ...data, answers });
    markStepComplete(2);
    onNext();
    setIsError(false);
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
  };

  return (
    <div className="space-y-8 flex flex-col h-full">
      <div className="overflow-y-scroll max-h-[91%] h-[91%] flex flex-col gap-12 px-8 no-scrollbar">
        {allQuestions.length &&
          allQuestions.map((item: Question) => (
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

      <div className="h-[9%]">
        <Button 
          title="التالي" 
          //@ts-expect-error important
          onClick={onSubmit} 
        />
      </div>
    </div>
  );
}
