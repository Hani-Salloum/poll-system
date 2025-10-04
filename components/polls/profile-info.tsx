import { Profile } from "@/types/poll-answer";

interface Props {
  data: Profile;
}

export default function ProfileInfo({ data }: Props) {
  return (
    <div className="bg-gradient-to-br from-primary/50 to-primary/60 rounded-xl p-5">
      <h3 className="text-lg font-bold text-gray-800 mb-4 text-right">
        معلومات المستخدم
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoItem label="الاسم" value={data.full_name} />
        <InfoItem label="البريد الإلكتروني" value={data.email} />
        <InfoItem label="الهاتف" value={data.phone} />
        <InfoItem label="الحالة الوظيفية" value={data.work_status} />
        <InfoItem label="التعليم" value={data.education} />
        <InfoItem
          label="الجنس"
          value={data.gender === "male" ? "ذكر" : "أنثى"}
        />
        <InfoItem label="العنوان" value={data.address} />
        <InfoItem
          label="تاريخ الميلاد"
          value={new Date(data.birth_date).toLocaleDateString("ar-EG")}
        />
      </div>
    </div>
  );
}

function InfoItem({
  label,
  value,
  className = "",
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={`${className}`}>
      <p className="text-sm text-gray-600 text-right mb-1">{label}</p>
      <p className="text-gray-800 font-medium text-right bg-white rounded-lg px-3 py-2">
        {value}
      </p>
    </div>
  );
}
