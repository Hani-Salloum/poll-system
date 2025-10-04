import { Question } from "./question";

export interface Poll {
  id?: number;
  title: string;
  description: string;
  questions: Array<Question>;
}
