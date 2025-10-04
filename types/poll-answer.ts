import { Answer } from "./answer";
import { Question } from "./question";

export interface Profile {
  id?: string;
  full_name: string;
  email: string;
  phone: string;
  work_status: string;
  education: string;
  birth_date: string;
  address: string;
  gender: string;
}

export interface PollAnswer {
  id?: number;
  profileId: number;
  questionId: number;
  answerId: number;
  createdAt: string;
  updatedAt: string;
  profile: Profile;
  question: Question;
  answer: Answer;
}

export interface PollAnswerPayload {
  pollId?: number;
  profile?: Profile;
  answers: Array<Answer>;
}
