import Image from "next/image";
import Link from "next/link";

const routes = [
  { path: "/dashboard/polls", label: "الاستطلاعات" },
  { path: "/dashboard/users", label: "المستخدمين" },
  { path: "/dashboard/answer-poll/undefined", label: "الإجابة على استطلاع" },
];

export default function Sidebar() {
  return (
    <div className="w-[200px] fixed max-md:hidden h-[100vh]">
      <div className="w-full h-full overflow-hidden relative">
        <Image
          src={"/form-bg.jpg"}
          alt="background image"
          fill
          objectFit="cover"
          className="z-10"
        />
        <div className="w-full z-20 h-full absolute bg-gradient-to-t from-[#000d] to-[#0001]"></div>

        <div className="absolute z-30 inset-0 flex flex-col p-6 gap-3">
          {routes.map((route) => (
            <Link
              key={route.path}
              href={route.path}
              className="text-white text-lg hover:bg-white/20 px-4 py-3 rounded-lg transition-colors text-right"
            >
              {route.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
