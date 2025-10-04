"use client";

import { Icon } from "@iconify/react";
import { Input } from "../reusable/input";
import { useFieldArray, Control, FieldErrors, UseFormRegister } from "react-hook-form";
import Button from "../reusable/btn";

interface QuestionFieldProps {
  qIndex: number;
  register: UseFormRegister<any>;
  control: Control<any>;
  errors: FieldErrors<any>;
  onRemove: () => void;
  canRemove: boolean;
}

export function QuestionField({
  qIndex,
  register,
  control,
  errors,
  onRemove,
  canRemove,
}: QuestionFieldProps) {

  const {
    fields: answers,
    append: appendAnswer,
    remove: removeAnswer,
  } = useFieldArray({
    control,
    name: `questions.${qIndex}.answers`,
  });

  return (
    <div className="rounded-lg p-6 space-y-4 bg-gray-">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <Input
            labelPosition="right"
            rtl
            {...register(`questions.${qIndex}.text`)}
            error={errors.questions?.[qIndex]?.text?.message}
          />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-[18px] font-bold text-[#474747]">
            السؤال {qIndex + 1}
          </label>
          {canRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="text-red-500 hover:text-red-700 text-xl"
            >
              <Icon icon={"lucide:trash"} className="size-6 text-red-500" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3 mr-8">
        {answers.map((answer, aIndex) => (
          <div
            key={answer.id}
            className="flex items-center gap-4 flex-row-reverse"
          >
            <button
              type="button"
              onClick={() => removeAnswer(aIndex)}
              disabled={answers.length <= 2}
              className="text-red-500 hover:text-red-700 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Icon icon={"lucide:trash"} className="size-6 text-red-500" />
            </button>

            <label className="text-sm text-[#474747]">إجابة {aIndex + 1}</label>
            <Input
              placeholder="النقاط"
              type="number"
              width="100px"
              {...register(`questions.${qIndex}.answers.${aIndex}.points`, {
                valueAsNumber: true,
              })}
              error={
                errors.questions?.[qIndex]?.answers?.[aIndex]?.points?.message
              }
            />

            <Input
              placeholder="نص الإجابة"
              rtl
              width="60%"
              {...register(`questions.${qIndex}.answers.${aIndex}.text`)}
              error={
                errors.questions?.[qIndex]?.answers?.[aIndex]?.text?.message
              }
            />
          </div>
        ))}

        <div className="flex justify-end">
          <Button
            title=" + إضافة إجابة"
            onClick={() => appendAnswer({ text: "", points: 0 })}
            variant="light"
          />
        </div>
      </div>

      {errors.questions?.[qIndex]?.answers?.message && (
        <p className="text-red-500 text-sm text-right">
          {errors.questions[qIndex].answers.message}
        </p>
      )}
    </div>
  );
}