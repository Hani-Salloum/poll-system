"use client";
import { useFormStore } from "@/store/pollAnswerStore";
import { Icon } from "@iconify/react";

export default function Stepper() {
  const { currentStep, completedSteps, setCurrentStep, canNavigateToStep } = useFormStore();

  const steps = [
    { number: 1, label: "المعلومات", icon: "fluent:form-24-regular" },
    { number: 2, label: "الأسئلة", icon: "lineicons:message-2-question" },
    { number: 3, label: "الموافقة", icon: "solar:bill-check-linear" },
  ];

  return (
    <div className="flex mb-8 w-full h-full items-center relative">
      <div className="flex w-2/3 absolute py-5 left-1/2 -translate-x-1/2 h-[calc(100% - 20px)]">
        {steps.map((step, idx) => (
          <div
            key={step.number}
            className="flex items-center flex-1 gap-4 px-4"
          >
            <button
              onClick={() => setCurrentStep(step.number)}
              disabled={!canNavigateToStep(step.number)}
              className={`w-10 h-10 flex items-center justify-center rounded-full font-semibold ${
                currentStep === step.number
                  ? "border-primary border-2 text-primary"
                  : completedSteps.has(step.number)
                  ? "border-primary border-2 text-primary"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
            >
              <Icon icon={step.icon} className="size-6" />
            </button>
            <span
              className={`md:block hidden ${
                currentStep === step.number
                  ? "text-primary"
                  : completedSteps.has(step.number)
                  ? " text-primary"
                  : " text-gray-600 cursor-not-allowed"
              }`}
            >
              {step.label}
            </span>
            {idx < steps.length - 1 && (
              <div
                className={`h-1 flex-1 ${
                  completedSteps.has(step.number) ? "bg-primary" : "bg-gray-300"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
