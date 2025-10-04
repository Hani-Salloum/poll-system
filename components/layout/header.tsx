"use client";
import { Icon } from "@iconify/react";
import SearchRoutes from "./search-routes";
import Dropdown from "../reusable/dropdown";
import { useState } from "react";
import { logoutFromAllOtherDevices, logoutUser } from "@/requests/auth";
import { toast } from "react-toastify";

const routes = [
  { path: "/dashboard/polls", label: "الاستطلاعات" },
  { path: "/dashboard/polls/add", label: "إضافة استطلاع" },
  { path: "/dashboard/users", label: "المستخدمين" },
  { path: "/dashboard/users/add", label: "إضافة مستخدم" },
  { path: "/dashboard/answer-poll/undefined", label: "الإجابة على استطلاع" },
  { path: "/dashboard/reset-password", label: "تغيير كلمة السر" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const logout = async () => {
    try {
      await logoutUser();
    } catch (err) {
      toast.error("حدث خطأ ما");
    }
  };

  const logoutAll = async () => {
    try {
      await logoutFromAllOtherDevices();
    } catch (err) {
      throw err;
    }
  };

  return (
    <div className="py-6 px-12 flex items-center gap-8 max-sm:flex-col-reverse max-sm:items-stretch">
      <div className="flex-2">
        <SearchRoutes routes={routes} />
      </div>
      <div className="flex-1 flex gap-8 items-center justify-end">
        <div className="justify-self-end relative size-10 border text-end border-[#D7DBE7] flex justify-center items-center rounded-full">
          <div className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 bg-red-500 text-white size-4 flex justify-center items-center rounded-full text-xs">
            2
          </div>
          <Icon icon={"hugeicons:notification-01"} className="size-6" />
        </div>
        <div className="relative w-full">
          <div
            className="cursor-pointer text-end"
            onClick={() => setOpen(!open)}
          >
            <h3 className="font-semibold text-secondary text-2xl mb-3">
              اسم المدير
            </h3>
            <h3 className="font-medium text-[#71778E] text-lg">اهلا بك</h3>
          </div>
          <Dropdown isOpen={open} onClose={() => setOpen(false)}>
            <button
              onClick={logout}
              className="w-full px-4 py-2 hover:bg-gray-100"
            >
              تسجيل الخروج
            </button>
            <button
              onClick={logoutAll}
              className="w-full px-4 py-2 hover:bg-gray-100"
            >
              تسجيل الخروج من جميع الأجهزة
            </button>
          </Dropdown>
        </div>
      </div>
    </div>
  );
}
