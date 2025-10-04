import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step1Schema, Step1Data } from "@/schemas/pollAnswerSchemas";
import { useFormStore } from "@/store/pollAnswerStore";
import { Input } from "../reusable/input";
import Button from "../reusable/poll-btn";
import { Radio } from "../reusable/radio";
import { useEffect, useState } from "react";
import { Datepicker } from "../reusable/date-picker";
import { calculateAge } from "@/utils/functions";

export default function Step1({ onNext }: { onNext: () => void }) {
  const { formData, saveStepData, markStepComplete } = useFormStore();

  const {
    register,
    getValues,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: formData.step1,
  });

  const [workStatus, setWorkStatus] = useState(getValues().work_status || "");
  const [gender, setGender] = useState(getValues().gender || "");
  const [birthdate, setBirthdate] = useState(getValues().birth_date || "");

  useEffect(() => {
    setValue("work_status", workStatus);
    setValue("gender", gender);
    setValue("birth_date", birthdate);
  }, [workStatus, gender, birthdate]);

  const onSubmit = (data: Step1Data) => {
    saveStepData(1, data);
    markStepComplete(1);
    onNext();
  };

  return (
    <div className="space-y-8 flex flex-col h-full">
      <div className="overflow-y-scroll flex flex-col gap-6 max-h-[91%] h-[91%] px-8 no-scrollbar">
        <div className="flex items-center justify-between gap-4 w-full">
          <Input
            labelPosition="right"
            rtl
            width="80%"
            {...register("full_name")}
            error={errors.full_name && errors.full_name.message}
          />
          <label
            htmlFor="email"
            className="text-[18px] font-bold text-[#474747]"
          >
            الاسم
          </label>
        </div>
        <div className="flex items-center justify-between gap-4 w-full">
          <Input
            labelPosition="right"
            rtl
            width="80%"
            {...register("phone")}
            error={errors.phone && errors.phone.message}
          />
          <label
            htmlFor="email"
            className="text-[18px] font-bold text-[#474747]"
          >
            رقم الهاتف
          </label>
        </div>
        <div className="flex items-center justify-between gap-4 w-full">
          <Input
            id="email"
            labelPosition="right"
            rtl
            width="80%"
            {...register("email")}
            error={errors.email && errors.email.message}
          />
          <label
            htmlFor="email"
            className="text-[18px] font-bold text-[#474747]"
          >
            البريد الإلكتروني
          </label>
        </div>
        <div className="w-[90%] mx-auto h-[3px] bg-[#F1F1F2] my-3" />
        <div className="w-full">
          <Radio
            label="الحالة الوظيفية"
            labelPosition="right"
            options={[
              { label: "طالب", value: "student" },
              { label: "موظف", value: "employee" },
              { label: "صاحب عمل", value: "Business Owner" },
            ]}
            value={workStatus}
            onChange={(value) => setWorkStatus(value)}
            error={errors.work_status && "Work Status is required"}
          />
        </div>
        <div className="w-[90%] mx-auto h-[3px] bg-[#F1F1F2] my-3" />
        <div className="flex items-center justify-between gap-4 w-full">
          <Input
            labelPosition="right"
            rtl
            width="80%"
            {...register("education")}
            error={errors.education && errors.education.message}
          />
          <label
            htmlFor="email"
            className="text-[18px] font-bold text-[#474747]"
          >
            التعليم
          </label>
        </div>
        <div className="flex gap-6 flex-row-reverse max-md:flex-col">
          <div className="flex-2">
            <Datepicker
              label="تاريخ الولادة "
              value={birthdate}
              onChange={(e) => setBirthdate(e.target.value)}
              labelPosition="right"
              className="xl:mr-24 mr-4"
              rtl
              error={errors.birth_date && errors.birth_date.message}
            />
          </div>
          <div className="flex-1">
            <Input
              label="العمر"
              labelPosition="right"
              rtl
              disabled
              value={calculateAge(birthdate)}
            />
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 w-full">
          <Input
            labelPosition="right"
            rtl
            width="80%"
            {...register("address")}
            error={errors.address && errors.address.message}
          />
          <label
            htmlFor="email"
            className="text-[18px] font-bold text-[#474747]"
          >
            عنوان السكن
          </label>
        </div>
        <div className="w-[90%] mx-auto h-[3px] bg-[#F1F1F2] my-3" />
        <div className="w-full">
          <Radio
            label="الجنس"
            labelPosition="right"
            options={[
              { label: "ذكر", value: "male" },
              { label: "انثى", value: "female" },
            ]}
            value={gender}
            onChange={(value) => setGender(value)}
            error={errors.gender && "Gender is required"}
          />
        </div>
      </div>

      <div className="h-[9%]">
        <Button
          title="التالي"
          onClick={handleSubmit(onSubmit)}
        />
      </div>
    </div>
  );
}
