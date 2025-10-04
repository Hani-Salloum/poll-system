import { Question } from "@/types/question";
import React from "react";
import { Radio } from "./radio";

interface Props {
  value?: string;
  onChange: (value: string) => void;
  data: Question;
}

export default function QuestionComponent({ value, onChange, data }: Props) {
  const { answers, text } = data;

  return (
    <div>
      <h4 className="text-2xl text-[#1B1B1B] font-bold text-end border-b-2 border-b-[#D6D8DB] pb-3 mb-5">
        {text}
      </h4>
      <div className="w-full">
        <Radio
          labelPosition="right"
          options={
            answers?.map((item) => ({
              label: item.text,
              value: item.id,
            })) as []
          }
          value={value}
          onChange={(val) => onChange(val)}
        />
      </div>
    </div>
  );
}
