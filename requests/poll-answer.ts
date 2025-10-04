import { PollAnswerPayload } from "@/types/poll-answer";
import { api } from "@/utils/axios";

export const addUnauthUserAnswer = async (data: PollAnswerPayload) => {
  try {
    await api.post(`/answer/`, data);
  } catch (err) {
    throw err;
  }
};

export const addAuthUserAnswer = async (
  pollId: number,
  data: PollAnswerPayload
) => {
  try {
    await api.post(`/auth/me/polls/${pollId}/solve`, data);
  } catch (err) {
    throw err;
  }
};
