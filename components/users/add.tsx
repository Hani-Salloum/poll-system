"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../reusable/input";
import Button from "../reusable/btn";
import { useRouter } from "next/navigation";
import { UserFormData, userSchema } from "@/schemas/userSchema";
import { User } from "@/types/user";
import { addUser } from "@/requests/user";
import { PasswordInput } from "../reusable/password-input";
import { useState } from "react";
import { toast } from "react-toastify";

export default function AddUserForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: UserFormData) => {
    try {
      setLoading(true);
      await addUser({
        ...data,
        confirmed_email: true,
        user_type_ids: [2],
        active: true,
      } as User);
      toast.success("تم إضافة المستخدم بنجاح");
      router.push("/dashboard/users");
    } catch (err) {
      toast.error("حدث خطأ ما");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white py-12 space-y-8 flex flex-col h-full">
      <div className="overflow-y-scroll max-h-[91%] h-[91%] flex flex-col gap-6 px-8 no-scrollbar">
        <div className="w-full">
          <Input
            label="الاسم"
            labelPosition="top"
            rtl
            {...register("name")}
            error={errors.name?.message}
          />
        </div>

        <div className="w-full">
          <Input
            label="الإيميل"
            labelPosition="top"
            rtl
            type="email"
            {...register("email")}
            error={errors.email?.message}
          />
        </div>

        <div className="w-full">
          <PasswordInput
            label="كلمة المرور"
            labelPosition="top"
            rtl
            {...register("password")}
            error={errors.password?.message}
          />
        </div>

        <div className="flex justify-start mt-12 gap-4">
          <Button
            variant="main"
            onClick={handleSubmit(onSubmit)}
            title="حفظ المستخدم"
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}
