import { Answer } from "./answer";

export interface Question {
  id?: number;
  text: string;
  pollId?: number;
  answers?: Array<Answer>;
}
