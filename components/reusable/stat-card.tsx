import { Icon } from "@iconify/react";

interface StatCardProps {
  title: string;
  description: string;
  dateLabel?: string;
  icon?: string;
  value?: string | number;
  bgColor?: string;
  textColor?: string;
}

export default function StatCard({
  title,
  description,
  dateLabel = "التاريخ",
  icon,
  bgColor = "bg-white",
  textColor = "text-gray-900",
}: StatCardProps) {
  return (
    <div
      dir="rtl"
      className={`rounded-4xl p-5 shadow-lg flex flex-col justify-between hover:scale-[1.02] transition-transform duration-200 ${bgColor}`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex flex-col">
          <h3 className={`font-light text-lg ${textColor}`}>{title}</h3>
        </div>
        {icon && (
          <div className={`text-2xl ${textColor}`}>
            <Icon icon={icon} className="size-6" />
          </div>
        )}
      </div>
      <p
        className={`text-sm opacity-80 flex items-center font-light mb-3 gap-2 ${textColor}`}
      >
        <Icon icon={"tabler:clock-filled"} className="size-4" />
        {dateLabel}
      </p>

      <div className="flex justify-between items-end">
        <p
          className={`text-sm flex items-center gap-3 opacity-90 font-light ${textColor}`}
        >
          {" "}
          <Icon icon={"gridicons:user"} className="size-4" />
          {description}
        </p>
      </div>
    </div>
  );
}
