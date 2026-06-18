import type { Metadata } from "next";
import { CustomerCursor } from "@/components/CustomerCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "DFIX TECH | Digital Experiences",
  description: "Thiết kế website, landing page, portfolio, bio cá nhân và hỗ trợ đồ án.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>
        {children}
        <CustomerCursor />
      </body>
    </html>
  );
}
