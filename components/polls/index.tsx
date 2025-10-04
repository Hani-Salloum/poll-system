"use client";
import { Poll } from "@/types/poll";
import { Column, Table } from "../reusable/table";
import { usePollStore } from "@/store/pollsStore";
import { useEffect, useState } from "react";
import { deletePollById } from "@/requests/poll";
import { MetaType } from "@/types/meta";
import { useRouter } from "next/navigation";
import Button from "../reusable/btn";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { ConfirmDialog } from "../reusable/dialog";
import { exportToExcel } from "@/utils/functions";
import { toast } from "react-toastify";
import StatsGrid from "../reusable/stats-grid";

interface Props {
  data: Array<Poll>;
  meta: MetaType;
}

export default function PollManagementView({ data, meta }: Props) {
  const router = useRouter();
  const [showDialog, setShowDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(0);
  const [loadingDelete, setLoadingDelete] = useState(false);

  const {
    polls,
    totalCount,
    currentPage,
    pageSize,
    loading,
    hasMore,
    setPolls,
    appendPolls,
    setPage,
    deletePoll
  } = usePollStore();

  const handleExport = () => {
    const exportData = polls.map((poll) => ({
      ID: poll.id,
      العنوان: poll.title,
      الوصف: poll.description,
      "عدد الأسئلة": poll.questions.length,
    }));

    exportToExcel(exportData, "polls");
  };

  const handleDelete = async () => {
    try {
      setLoadingDelete(true);

      await deletePollById(deleteId);
      deletePoll(deleteId);

      setShowDialog(false);
      toast.success("تم حذف الاستطلاع بنجاح");
      router.refresh();
    } catch (err) {
      toast.error("حدث خطأ ما");
    } finally {
      setLoadingDelete(false);
    }
  };

  useEffect(() => {
    if (polls.length > 0 && currentPage == 1) setPolls(data, meta.total, 1);
    else appendPolls(data, meta.total, 1);
  }, []);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      setPage(currentPage + 1);
      router.push(`/dashboard/polls?page=${currentPage + 1}`);
    }
  };

  const columns: Column<Poll>[] = [
    { key: "title", header: "العنوان" },
    { key: "description", header: "الوصف" },
    {
      key: "questions",
      header: "عدد الأسئلة",
      render: (poll) => <span>{poll.questions.length}</span>,
    },
    {
      key: "detail",
      header: "التفاصيل",
      render: (poll) => (
        <Link
          href={`/dashboard/polls/answers/${poll.id}`}
          className="hover:text-primary"
        >
          عرض
        </Link>
      ),
    },
    {
      key: "action",
      header: "الإجراءات",
      render: (poll) => (
        <div className="flex gap-3">
          <button
            onClick={() => {
              setDeleteId(Number(poll.id));
              setShowDialog(true);
            }}
          >
            <Icon icon={"lucide:trash"} className="size-5 text-red-500" />
          </button>
          <Link href={`/dashboard/polls/edit/${poll.id}`}>
            <Icon icon={"lucide:pen"} className="size-5 text-primary" />
          </Link>
        </div>
      ),
    },
  ];
  
  return (
    <>
      <div className="flex items-center h-[100vh] flex-col gap-4 w-full pb-8">
        <div className="w-full px-12">
          <StatsGrid />
        </div>
        <div className="rounded-2xl bg-white  p-4 w-[92%] max-sm:w-full m-5">
          <div className="mb-5 flex justify-between items-center max-sm:flex-col-reverse">
            <div className="flex gap-3">
              <Button
                variant="main"
                onClick={() => {
                  router.push("/dashboard/polls/add");
                }}
                title="اضافة"
              />
              <Button
                variant="light"
                onClick={handleExport}
                title="تصدير لاكسل"
              />
            </div>
            <h4 className="text-secondary text-xl">الاستطلاعات</h4>
          </div>
          <Table
            data={polls}
            columns={columns}
            totalCount={totalCount}
            page={currentPage}
            pageSize={pageSize}
            onPageChange={handleLoadMore}
            loading={loading}
            hasMore={hasMore}
            rtl={true}
          />
        </div>
      </div>
      <ConfirmDialog
        isOpen={showDialog}
        onClose={() => setShowDialog(false)}
        onConfirm={handleDelete}
        loading={loadingDelete}
        title="حذف الاستطلاع"
        message="هل أنت متأكد من حذف هذا الاستطلاع؟"
      />
    </>
  );
}
