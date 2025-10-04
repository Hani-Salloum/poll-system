import PollManagementView from "@/components/polls";
import { getAllPolls } from "@/requests/poll";
import { handleUnauthorized } from "@/utils/handleUnauthorized";

const getData = async (page: string) => {
  const data = await handleUnauthorized(getAllPolls, Number(page || 1), 10);
  return data;
};

interface Params {
  searchParams: { [key: string]: string };
}

export default async function PollsManagement({ searchParams }: Params) {
  const { page } = searchParams;
  const { data, meta } = await getData(page);

  return <PollManagementView data={data} meta={meta} />;
}
