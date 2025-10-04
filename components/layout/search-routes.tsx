"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react";
import Dropdown from "@/components/reusable/dropdown";

interface Route {
  path: string;
  label: string;
}

interface SearchRoutesProps {
  routes: Route[];
}

export default function SearchRoutes({ routes }: SearchRoutesProps) {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const filteredRoutes = routes.filter(
    (route) =>
      route.label.toLowerCase().includes(search.toLowerCase()) ||
      route.path.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (path: string) => {
    router.push(path);
    setSearch("");
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-md">
      <input
        ref={inputRef}
        type="text"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setIsOpen(e.target.value.length > 0);
        }}
        placeholder="بحث"
        className="focus:outline-0 border-2 border-[#D7DBE7] px-3 py-2 rounded-3xl w-full text-end"
      />

      <Icon
        icon={"lucide:search"}
        className="absolute left-3 top-1/2 -translate-y-1/2"
      />
      <Dropdown
        isOpen={isOpen && search.length > 0}
        onClose={() => setIsOpen(false)}
        //@ts-expect-error important
        triggerRef={inputRef as unknown}
      >
        {filteredRoutes.length > 0 ? (
          filteredRoutes.map((route, index) => (
            <button
              key={index}
              onClick={() => handleSelect(route.path)}
              className="w-full px-4 py-3 text-right hover:bg-gray-100 transition-colors"
            >
              <div className="font-medium text-gray-600">{route.label}</div>
              <div className="text-sm text-gray-400">{route.path}</div>
            </button>
          ))
        ) : (
          <div className="p-4">
            <p className="text-center text-gray-500">لا توجد نتائج</p>
          </div>
        )}
      </Dropdown>
    </div>
  );
}
