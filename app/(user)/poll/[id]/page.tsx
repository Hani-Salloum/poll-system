import PollAnswerForm from "@/components/poll-answer-form";
import { getPollByIdWithTempAuth } from "@/requests/temp-auth";
import { toast } from "react-toastify";

interface Props {
  params: Promise<{ id: string }>;
}

const getData = async (id: string) => {
  try {
    const res = await getPollByIdWithTempAuth(Number(id));
    return res;
  } catch (err) {
    toast.error("حدث خطأ ما");
  }
};

export default async function PollsManagement({ params }: Props) {
  const data = (await getData((await params).id)) || {
    title: "",
    description: "",
    questions: [],
  };

  return <PollAnswerForm data={data} />;
}
