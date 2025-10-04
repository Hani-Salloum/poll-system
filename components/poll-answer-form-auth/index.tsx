import { Poll } from "@/types/poll";
import LeftSide from "../poll-answer-form/leftside";
import RightSide from "./right-side";

interface Props {
  data: Poll;
}

export default function PollAnswerFormAuth({ data }: Props) {
  const { title, description, questions, id } = data;

  return (
    <div className="fixed inset-0 z-50 bg-white">
      <div className="h-[100vh] overflow-hidden w-full flex max-sm:flex-col">
        <div className="basis-[30%]  h-full max-md:hidden">
          <LeftSide title={title} description={description} />
        </div>
        <div className="basis-[70%] h-full flex flex-col max-md:basis-[100%]">
          <RightSide questions={questions} pollId={Number(id)} />
        </div>
      </div>
    </div>
  );
}
