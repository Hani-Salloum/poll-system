import { create } from "zustand";
import { Poll } from "@/types/poll";

interface PollState {
  polls: Poll[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  hasMore: boolean;
  loading: boolean;
  error: string | null;
  setPolls: (polls: Poll[], totalCount: number, page: number) => void;
  appendPolls: (polls: Poll[], totalCount: number, page: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setPage: (page: number) => void;
  deletePoll: (id: number) => void;
  reset: () => void;
}

export const usePollStore = create<PollState>((set, get) => ({
  polls: [],
  totalCount: 0,
  currentPage: 1,
  pageSize: 10,
  hasMore: true,
  loading: false,
  error: null,

  setPolls: (polls, totalCount, page) => {
    console.log("hi");
    set({
      polls,
      totalCount,
      currentPage: page,
      hasMore: polls.length < totalCount,
      error: null,
    });
  },

  appendPolls: (newPolls, totalCount, page) => {
    const currentPolls = get().polls;

    const pollIds = new Set(currentPolls.map((p) => p.id));
    const uniqueNewPolls = newPolls.filter((p) => !pollIds.has(p.id));

    const updatedPolls = [...currentPolls, ...uniqueNewPolls];

    set({
      polls: updatedPolls,
      totalCount,
      currentPage: page,
      hasMore: updatedPolls.length < totalCount,
      error: null,
    });
  },

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error, loading: false }),

  setPage: (page) => set({ currentPage: page }),

  deletePoll: (id) => set({ polls: get().polls.filter((p) => p.id != id) }),

  reset: () =>
    set({
      polls: [],
      totalCount: 0,
      currentPage: 1,
      pageSize: 10,
      hasMore: true,
      loading: false,
      error: null,
    }),
}));
