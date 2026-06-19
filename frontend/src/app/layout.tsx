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
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var saved=localStorage.getItem('dfix-theme');var theme=saved||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=theme;}catch(e){document.documentElement.dataset.theme='dark';}})();`,
          }}
        />
      </head>
      <body>
        {children}
        <CustomerCursor />
      </body>
    </html>
  );
}
