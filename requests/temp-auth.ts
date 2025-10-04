import { Poll } from "@/types/poll";
import { api } from "@/utils/axios";

export async function getPollByIdWithTempAuth(id: number) {
  try {
    const loginResponse = await api.post(`auth/login/`, {
      email: process.env.EMAIL,
      password: process.env.PASSWORD,
      device_token: process.env.DEVICE_TOKEN,
    });

    const { accessToken } = loginResponse.data;

    const pollData = await api.get(`/admin/poll/${id}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    await api
      .get(`auth/me/logout/`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .catch(console.error);

    return pollData.data as Poll;
  } catch (error) {
    throw error;
  }
}
