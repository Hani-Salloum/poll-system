import Image from "next/image";
import React from "react";

interface Props {
  title: string;
  description: string;
  completedSteps?: number;
  currentStep?: number;
}

export default function LeftSide({
  title,
  description,
  completedSteps,
  currentStep,
}: Props) {
  const steps = ["الخطوة الأولى", "الخطوة الثانية", "الخطوة الثالثة"];
  const progress = Math.floor((Number(completedSteps) / 3) * 100);

  return (
    <div className="h-full">
      <div className="w-full h-full overflow-hidden relative">
        <Image
          src={"/form-bg.jpg"}
          alt="background image"
          fill
          objectFit="cover"
        />
        <div className="w-full h-full absolute bg-gradient-to-t from-[#000d] to-[#0001]"></div>
        <div className="text-white w-full h-full absolute flex flex-col items-end justify-end px-8 pb-[80px]">
          <h2 className="text-4xl font-semibold">{title}</h2>
          <p className="mt-4 text-[18px] font-medium text-[#C9C9C9]">
            {description}
          </p>
          {currentStep != undefined && (
            <div className="flex flex-col mt-8 items-end w-full">
              <h5 className="font-semibold text-sm text-[#C9C9C9]">
                {steps[currentStep - 1]}
              </h5>
              <p className="mt-2 font-bold text-lg">تم استكمال %{progress}</p>
              <div className="mt-4 bg-white rounded-full h-4 w-full flex justify-end">
                <div
                  className="bg-primary h-full rounded-full duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
