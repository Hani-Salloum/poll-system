import PollAnswerFormAuth from "@/components/poll-answer-form-auth";
import InputId from "@/components/poll-answer-form-auth/input-id";
import { getPollById } from "@/requests/poll";
import { handleUnauthorized } from "@/utils/handleUnauthorized";
import { toast } from "react-toastify";

interface Props {
  params: Promise<{ id: string }>;
}

const getData = async (id: string) => {
  try {
    const res = await handleUnauthorized(getPollById, Number(id));
    return res;
  } catch (err) {
    toast.error("حدث خطأ ما");
  }
};

export default async function PollAnswerAuthPage({ params }: Props) {
  const id = (await params).id;

  if (id == "undefined") {
    return <InputId />;
  }

  const data = (await getData(id)) || {
    title: "",
    description: "",
    questions: [],
  };

  return <PollAnswerFormAuth data={data} />;
}
