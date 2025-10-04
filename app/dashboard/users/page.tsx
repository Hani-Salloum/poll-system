import UserManagementView from "@/components/users";
import { getAllUsers } from "@/requests/user";
import { handleUnauthorized } from "@/utils/handleUnauthorized";

const getData = async (page: string) => {
  const data = await handleUnauthorized(getAllUsers, Number(page), 10);
  return data;
};

interface Params {
  searchParams: { [key: string]: string };
}

export default async function PollsManagement({ searchParams }: Params) {
  const { page } = searchParams;
  const { data, meta } = await getData(page);

  return <UserManagementView data={data} meta={meta} />;
}
