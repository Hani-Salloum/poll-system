import { PollAnswer } from "@/types/poll-answer";
import axios from "axios";
import { toast } from "react-toastify";
import { create } from "zustand";

interface FormStore {
  pollId: number | null;
  currentStep: number;
  completedSteps: Set<number>;
  formData: Record<string, unknown>;
  submitForm: (id: number) => void;
  setCurrentStep: (step: number) => void;
  setPollId: (id: number) => void;
  saveStepData: (step: number, data: unknown) => void;
  markStepComplete: (step: number) => void;
  canNavigateToStep: (step: number) => boolean;
}

export const useFormStore = create<FormStore>((set, get) => ({
  pollId: null,
  currentStep: 1,
  completedSteps: new Set(),
  formData: {
    step1: {},
    step2: {},
  },

  setCurrentStep: (step) => {
    if (get().canNavigateToStep(step)) {
      set({ currentStep: step });
    }
  },

  setPollId: (id) => {
    set({ pollId: id });
  },

  saveStepData: (step, data) => {
    set((state) => ({
      formData: { ...state.formData, [`step${step}`]: data },
    }));
  },

  submitForm: async (pollId) => {
    get().markStepComplete(3);
    const payload = {
      profile: get().formData.step1,
      pollId,
      //@ts-expect-error important
      answers: get().formData?.step2?.answers as Array<PollAnswer>,
    };
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_BAKEND_URL}/answer/`,
        payload
      );
      toast.success('تم ارسال الاجابة بنجاح')
    } catch (err) {
      throw err;
    }
  },

  markStepComplete: (step) => {
    set((state) => ({
      completedSteps: new Set([...state.completedSteps, step]),
    }));
  },

  canNavigateToStep: (step) => {
    const { currentStep, completedSteps } = get();

    if (step <= currentStep) return true;
    return completedSteps.has(step - 1);
  },
}));
