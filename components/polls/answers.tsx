"use client";
import { Column, Table } from "../reusable/table";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "../reusable/btn";
import { exportToExcel } from "@/utils/functions";
import { PollAnswer } from "@/types/poll-answer";
import { PollAnswerDialog } from "./poll-answer-dialog";

interface Props {
  data: Array<PollAnswer>;
  total: number;
  id: number;
}

export default function SinglePollAnswersView({ data, total, id }: Props) {
  const router = useRouter();
  const [showDialog, setShowDialog] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<PollAnswer>();

  const handleExport = () => {
    const exportData = data.map((answer) => ({
      الاسم: answer.profile.full_name,
      الإيميل: answer.profile.email,
      السؤال: answer.question.text,
      الإجابة: answer.answer.text,
    }));

    exportToExcel(exportData, `poll_${id}_answers`);
  };

  const handleShowAnswer = (answer: PollAnswer) => {
    setSelectedAnswer(answer);
    setShowDialog(true);
  };

  const columns: Column<PollAnswer>[] = [
    {
      key: "name",
      header: "الاسم",
      render: (answer) => <span>{answer.profile.full_name}</span>,
    },
    {
      key: "email",
      header: "الإيميل",
      render: (answer) => <span>{answer.profile.email}</span>,
    },
    {
      key: "question",
      header: "السؤال",
      render: (answer) => <span>{answer.question.text}</span>,
    },
    {
      key: "answer",
      header: "الإجابة",
      render: (answer) => <span>{answer.answer.text}</span>,
    },

    {
      key: "detail",
      header: "التفاصيل",
      render: (answer) => (
        <span
          className="hover:text-primary cursor-pointer"
          onClick={() => handleShowAnswer(answer)}
        >
          عرض
        </span>
      ),
    },
  ];
  
  return (
    <>
      <div className="flex h-[100vh] items-center flex-col gap-3 w-full pb-8">
        <div className="rounded-2xl bg-white  p-4 w-[92%] max-sm:w-full m-5">
          <div className="mb-5 flex justify-between items-center max-sm:flex-col-reverse">
            <div className="flex gap-3">
              <Button
                variant="main"
                onClick={() => {
                  router.push(`/dashboard/answer-poll/${id}`);
                }}
                title="اضافة"
              />
              <Button
                variant="light"
                onClick={handleExport}
                title="تصدير لاكسل"
              />
            </div>
            <h4 className="text-secondary text-xl">إجابات الاستطلاع</h4>
          </div>
          <Table
            data={data}
            columns={columns}
            totalCount={total}
            page={1}
            pageSize={100}
            onPageChange={() => {}}
            rtl={true}
            hasMore={false}
          />
        </div>
      </div>
      <PollAnswerDialog
        isOpen={showDialog}
        onClose={() => setShowDialog(false)}
        data={selectedAnswer}
      />
    </>
  );
}
