import { Poll } from "@/types/poll";
import { PollAnswer } from "@/types/poll-answer";
import { api } from "@/utils/axios";
import { AxiosResponse } from "axios";
import { MetaType } from "@/types/meta";

export const getAllPolls = async (page?: number, pageSize?: number) => {
  try {
    const params = page && pageSize ? { page, page_size: pageSize } : {};
    const res = await api.get(`/admin/poll/`, { params });

    return {
      data: res.data.data,
      meta: res.data.meta,
    } as unknown as AxiosResponse<{ data: Poll[]; meta: MetaType }>;
  } catch (err) {
    throw err;
  }
};

export const getPollById = async (id: number) => {
  const res = await api.get(`/admin/poll/${id}`);

  return res.data as AxiosResponse<Poll>;
};

export const getSolutionsByPollId = async (id: number) => {
  const res = await api.get(`/admin/poll/${id}/solutions`);

  return {
    data: res.data.data,
    total: res.data.total,
  } as unknown as AxiosResponse<{ data: PollAnswer[]; total: number }>;
};

export const addPoll = async (data: Poll) => {
  try {
    await api.post(`/admin/poll/`, data);
  } catch (err) {
    throw err;
  }
};

export const updatePollById = async (id: number, data: Poll) => {
  try {
    await api.put(`/admin/poll/${id}`, data);
  } catch (err) {
    throw err;
  }
};

export const deletePollById = async (id: number) => {
  try {
    await api.delete(`/admin/poll/${id}`);
  } catch (err) {
    throw err;
  }
};
