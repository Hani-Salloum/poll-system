import EditPollForm from "@/components/polls/edit";
import { getPollById } from "@/requests/poll";
import { Poll } from "@/types/poll";
import { handleUnauthorized } from "@/utils/handleUnauthorized";

interface Props {
  params: Promise<{ id: string }>;
}

const getData = async (id: string) => {
  try {
    const res = await handleUnauthorized(getPollById, Number(id));
    return res as unknown as Poll;
  } catch (err) {
    throw err;
  }
};

export default async function EditPolePage({ params }: Props) {
  const data = (await getData((await params).id)) || {
    title: "",
    description: "",
    questions: [],
  };

  return <EditPollForm poll={data} />;
}
