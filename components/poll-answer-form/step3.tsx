import { useFormStore } from "@/store/pollAnswerStore";
import Button from "../reusable/poll-btn";
import Image from "next/image";

export default function Step3({
  description,
  pollId,
}: {
  description: string;
  pollId: number;
}) {
  const { submitForm } = useFormStore();

  const onSubmit = async () => {
    await submitForm(pollId);
  };

  return (
    <div className="space-y-8 flex flex-col h-full">
      <div className="overflow-y-scroll max-h-[91%] h-[91%] flex items-center justify-center flex-col gap-4 px-8 no-scrollbar">
        <div className="w-[70%] h-[60%] relative">
          <Image
            src={"/poll-done.jpg"}
            alt="poll done"
            fill
            objectFit="contain"
          />
        </div>
        <p className="mt-0 text-5xl text-primary font-semibold">تم الانتهاء</p>
        <p className="mt-4 text-lg text-black font-medium">{description}</p>
      </div>

      <div className="h-[9%]">
        <Button onClick={onSubmit} title="تم" />
      </div>
    </div>
  );
}
