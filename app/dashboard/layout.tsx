import "../globals.css";
import type { Metadata } from "next";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";

export const metadata: Metadata = {
  title: "Poll Admin Dashboard",
  description: "Admin Dashboard for the poll system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="flex">
        <div className="mr-[200px] max-sm:hidden">
          <Sidebar />
        </div>
        <div className="flex-1 bg-[#f7f7f7]">
          <Header />
          {children}
        </div>
      </div>
    </>
  );
}
