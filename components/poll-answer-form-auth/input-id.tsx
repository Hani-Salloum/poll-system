"use client";

import { useState } from "react";
import { Input } from "../reusable/input";
import Button from "../reusable/btn";
import { redirect } from "next/navigation";

export default function InputId() {
  const [value, setValue] = useState("0");

  const handleClick = () => {
    redirect(`/dashboard/answer-poll/${value}`);
  };

  return (
    <div className="flex max-sm:flex-col-reverse bg-white py-8 px-12  gap-4">
      <div className="flex-1 flex justify-center items-center">
        <Button variant="main" onClick={handleClick} title="تم" />
      </div>
      <div className="flex-6">
        <Input
          label="قم بإدخال معرف الاستطلاع"
          rtl
          labelPosition="right"
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    </div>
  );
}
