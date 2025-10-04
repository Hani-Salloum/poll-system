import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import ToastProvider from "@/utils/toastProvider";

const cairo = Cairo({
  weight: '700',
  subsets: ['latin', 'arabic']
});


export const metadata: Metadata = {
  title: "Poll Form",
  description: "Poll form for everybody to submit",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cairo.className} antialiased`}
      >
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
