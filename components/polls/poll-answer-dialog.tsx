import { PollAnswer } from "@/types/poll-answer";
import { Icon } from "@iconify/react";
import Button from "../reusable/poll-btn";
import ProfileInfo from "./profile-info";

interface PollAnswerDialogProps {
  isOpen: boolean;
  onClose: () => void;
  data?: PollAnswer;
}

export function PollAnswerDialog({
  isOpen,
  onClose,
  data,
}: PollAnswerDialogProps) {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="bg-[#efefef] flex items-center justify-between p-6 border-b-0">
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            <Icon icon={"lucide:x"} className="size-5" />
          </button>
          <h2 className="text-2xl font-bold text-primary">تفاصيل الإجابة</h2>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)] no-scrollbar">
          <div className="p-6 space-y-6">
            <ProfileInfo data={data.profile} />

            <div className="bg-gradient-to-br from-secondary/50 to-secondary/60 rounded-xl p-5">
              <h3 className="text-lg font-bold text-white mb-3 text-right">
                السؤال
              </h3>
              <p className="text-white text-right leading-relaxed">
                {data.question.text}
              </p>
            </div>

            <div className="bg-gradient-to-br from-secondary/50 to-secondary/60 rounded-xl p-5">
              <h3 className="text-lg font-bold text-white mb-3 text-right">
                الإجابة
              </h3>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-green-600">
                    {data.answer.points}
                  </span>
                  <span className="text-sm text-white">نقطة</span>
                </div>
                <p className="text-white text-right flex-1">
                  {data.answer.text}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t-0">
          <Button onClick={onClose} title="إغلاق" />
        </div>
      </div>
    </div>
  );
}
