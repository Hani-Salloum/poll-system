"use client";
import { User } from "@/types/user";
import { Column, Table } from "../reusable/table";
import { useUserStore } from "@/store/userStore";
import { useEffect, useState } from "react";
import { deleteUserById } from "@/requests/user";
import { MetaType } from "@/types/meta";
import { useRouter } from "next/navigation";
import Button from "../reusable/btn";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { ConfirmDialog } from "../reusable/dialog";
import { exportToExcel } from "@/utils/functions";
import { toast } from "react-toastify";

interface Props {
  data: Array<User>;
  meta: MetaType;
}

export default function UserManagementView({ data, meta }: Props) {
  const router = useRouter();
  const [showDialog, setShowDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(0);
  const [loadingDelete, setLoadingDelete] = useState(false);

  const {
    users,
    totalCount,
    currentPage,
    pageSize,
    loading,
    hasMore,
    setUsers,
    appendUsers,
    setPage,
  } = useUserStore();

  const handleExport = () => {
    const exportData = users.map((user) => ({
      ID: user.id,
      name: user.name,
      email: user.email,
    }));

    exportToExcel(exportData, "users");
  };

  const handleDelete = async () => {
    try {
      setLoadingDelete(true);
      
      await deleteUserById(deleteId);

      setShowDialog(false);
      toast.success("تم حذف المستخدم بنجاح");
      setPage(1);
      router.push(`/dashboard/users`);
    } catch (err) {
      toast.error("حدث خطأ ما");
    } finally {
      setLoadingDelete(false);
    }
  };

  useEffect(() => {
    if (users.length > 0 && currentPage == 1) setUsers(data, meta.total, 1);
    else appendUsers(data, meta.total, 1);
  }, []);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      setPage(currentPage + 1);
      router.push(`/dashboard/users?page=${currentPage + 1}`);
    }
  };

  const columns: Column<User>[] = [
    { key: "name", header: "الاسم" },
    { key: "email", header: "الإيميل" },
    {
      key: "action",
      header: "الإجراءات",
      render: (user) => (
        <div className="flex gap-3">
          <button
            onClick={() => {
              setDeleteId(Number(user.id));
              setShowDialog(true);
            }}
          >
            <Icon icon={"lucide:trash"} className="size-5 text-red-500" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex items-center h-[100vh] flex-col gap-3 w-full pb-8">
      <div className="rounded-2xl bg-white  p-4 w-[92%] max-sm:w-full m-5">
        <div className="mb-5 flex justify-between items-center max-sm:flex-col-reverse">
          <div className="flex gap-3">
            <Button
              variant="main"
              onClick={() => {
                router.push("/dashboard/users/add");
              }}
              title="اضافة"
            />
            <Button
              variant="light"
              onClick={handleExport}
              title="تصدير لاكسل"
            />
          </div>
          <h4 className="text-secondary text-xl">المستخدمين</h4>
        </div>
        <Table
          data={users}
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
      <ConfirmDialog
        isOpen={showDialog}
        onClose={() => setShowDialog(false)}
        onConfirm={handleDelete}
        loading={loadingDelete}
        title="حذف المستخدم"
        message="هل أنت متأكد من حذف هذا المستخدم؟"
      />
    </div>
  );
}
