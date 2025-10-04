"use client";

import { loginUser } from "@/requests/auth";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Input } from "../reusable/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginData, loginSchema } from "@/schemas/loginSchema";
import { PasswordInput } from "../reusable/password-input";
import { Icon } from "@iconify/react";
import { useState } from "react";
import { toast } from "react-toastify";

export default function LoginView() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginData) => {
    try {
      setLoading(true);
      const result = await loginUser({ ...data, device_token: "string" });
      setLoading(false);

      if (result.success) {
        router.push("/dashboard/polls");
        router.refresh();
      } else {
        toast.error("كلمة المرور او الايميل خاطئ");
      }
    } catch (err) {
      toast.error("كلمة المرور او الايميل خاطئ");
    } finally {
      setLoading(true);
    }
  };

  return (
    <div className="h-[100vh] overflow-hidden w-full flex ">
      <div className="flex-1 max-sm:hidden h-full">
        <div className="w-full h-full overflow-hidden relative">
          <Image
            src={"/form-bg.jpg"}
            alt="background image"
            fill
            objectFit="cover"
          />
          <div className="w-full h-full absolute bg-gradient-to-t from-[#000d] to-[#0001]"></div>
          <div className="text-white w-full h-full absolute flex flex-col items-center justify-end px-8 pb-[80px]">
            <h2 className="text-4xl font-semibold">تسجيل الدخول</h2>
          </div>
        </div>
      </div>
      <div className="flex-1 h-full flex flex-col items-center justify-center gap-4 p-12">
        <h1 className="text-[#3F3F44] text-7xl mb-16 font-light text-end w-full">
          أهلاً بك
        </h1>
        <div className="w-full">
          <Input
            id="email"
            label="اسم المستخدم او الإيميل"
            labelPosition="top"
            rtl
            type="email"
            {...register("email")}
            error={errors.email && errors.email.message}
          />
        </div>
        <div className="w-full">
          <PasswordInput
            id="password"
            label="كلمة المرور"
            labelPosition="top"
            rtl
            {...register("password")}
            error={errors.password && errors.password.message}
          />
        </div>
        <div className="w-full">
          <button
            onClick={handleSubmit(onSubmit)}
            className="w-full cursor-pointer mt-5 bg-primary text-white text-3xl font-bold p-5"
          >
            {loading ? (
              <Icon icon={"lucide-loader"} className="size-8 mx-auto" />
            ) : (
              "تسجيل الدخول"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
