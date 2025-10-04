import { MetaType } from "@/types/meta";
import { User, UserType } from "@/types/user";
import { api } from "@/utils/axios";
import { AxiosResponse } from "axios";

export const getAllUsers = async (page?: number, pageSize?: number) => {
  const params = page && pageSize ? { page, page_size: pageSize } : {};
  const res = await api.get(`/admin/user/`, { params });

  return {
    data: res.data.data,
    meta: res.data.meta,
  } as unknown as AxiosResponse<{ data: User[]; meta: MetaType }>;
};

export const getAllUserTypes = async () => {
  const res = await api.get(`/admin/user/user-type/`);

  return res.data as AxiosResponse<UserType[]>;
};

export const addUser = async (data: User) => {
  try {
    await api.post(`/admin/user/`, data);
  } catch (err) {
    throw err;
  }
};

export const updateUserById = async (id: number, data: User) => {
  try {
    await api.put(`/admin/user/${id}`, data);
  } catch (err) {
    throw err;
  }
};

export const deleteUserById = async (id: number) => {
  try {
    await api.delete(`/admin/user/${id}`);
  } catch (err) {
    throw err;
  }
};
