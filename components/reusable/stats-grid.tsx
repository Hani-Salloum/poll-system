import React from "react";
import StatCard from "./stat-card";

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <StatCard
        textColor="text-white"
        bgColor="bg-primary"
        dateLabel="2-6-2025"
        icon="solar:notebook-bookmark-broken"
        title="نسبة النتائج"
        description="10% زيادة أسبوعية "
      />
      <StatCard
        textColor="text-white"
        bgColor="bg-[#2A2828]"
        dateLabel="2-6-2025"
        icon="solar:notebook-bookmark-broken"
        title="عدد الأستطلاعات المنتهية"
        description="23344"
      />
      <StatCard
        textColor="text-primary"
        bgColor="bg-[#E9EDF5]"
        dateLabel="2-6-2025"
        icon="solar:chart-bold-duotone"
        title="عدد المشاركين"
        description="23344"
      />
    </div>
  );
}
