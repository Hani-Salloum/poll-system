"use client";

import React from "react";
import Stepper from "./steps";
import LeftSide from "./leftside";
import Step1 from "./step1";
import Step2 from "./step2";
import { useFormStore } from "@/store/pollAnswerStore";
import Step3 from "./step3";
import { Poll } from "@/types/poll";

interface Props {
  data: Poll;
}

export default function PollAnswerForm({ data }: Props) {
  const { currentStep, setCurrentStep, completedSteps } = useFormStore();
  const { title, description, questions, id } = data;

  return (
    <div className="h-[100vh] overflow-hidden w-full flex max-sm:flex-col">
      <div className="basis-[30%]  h-full max-md:hidden">
        <LeftSide
          currentStep={currentStep}
          completedSteps={completedSteps.size}
          title={title}
          description={description}
        />
      </div>
      <div className="basis-[70%] h-full flex flex-col max-md:basis-[100%]">
        <div className="h-2/12 w-full flex">
          <Stepper />
        </div>
        <div className="h-10/12">
          {currentStep === 1 && (<Step1 onNext={() => setCurrentStep(2)} />)}
          {currentStep === 2 && (<Step2 onNext={() => setCurrentStep(3)} questions={questions} />)}
          {currentStep === 3 && (<Step3 description={description} pollId={Number(id)} />)}
        </div>
      </div>
    </div>
  );
}
