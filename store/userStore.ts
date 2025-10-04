import { create } from "zustand";
import { User } from "@/types/user";

interface UserState {
  users: User[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  hasMore: boolean;
  loading: boolean;
  error: string | null;
  setUsers: (users: User[], totalCount: number, page: number) => void;
  appendUsers: (users: User[], totalCount: number, page: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setPage: (page: number) => void;
  reset: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  totalCount: 0,
  currentPage: 1,
  pageSize: 10,
  hasMore: true,
  loading: false,
  error: null,

  setUsers: (users, totalCount, page) => {
    set({
      users,
      totalCount,
      currentPage: page,
      hasMore: users.length < totalCount,
      error: null,
    });
  },

  appendUsers: (newUsers, totalCount, page) => {
    const currentUsers = get().users;

    const userIds = new Set(currentUsers.map((p) => p.id));
    const uniqueNewUsers = newUsers.filter((p) => !userIds.has(p.id));

    const updatedUsers = [...currentUsers, ...uniqueNewUsers];

    set({
      users: updatedUsers,
      totalCount,
      currentPage: page,
      hasMore: updatedUsers.length < totalCount,
      error: null,
    });
  },

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error, loading: false }),

  setPage: (page) => set({ currentPage: page }),

  reset: () =>
    set({
      users: [],
      totalCount: 0,
      currentPage: 1,
      pageSize: 10,
      hasMore: true,
      loading: false,
      error: null,
    }),
}));
