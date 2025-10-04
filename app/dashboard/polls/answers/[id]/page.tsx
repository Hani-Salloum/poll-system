import SinglePollAnswersView from "@/components/polls/answers";
import { getSolutionsByPollId } from "@/requests/poll";
import { handleUnauthorized } from "@/utils/handleUnauthorized";
import { toast } from "react-toastify";

interface Props {
  params: Promise<{ id: string }>;
}

const getData = async (id: string) => {
  try {
    const res = await handleUnauthorized(getSolutionsByPollId, Number(id));
    return res;
  } catch (err) {
    toast.error("حدث خطأ ما");
  }
};

export default async function ShowPollAnswersPage({ params }: Props) {
  const id = (await params).id;
  const { data, total } = (await getData(id)) || { data: [], total: 0 };

  return <SinglePollAnswersView data={data} total={total} id={Number(id)} />;
}
