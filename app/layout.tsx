import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { Navbar } from "@/components/Navbar"; // 1. 引入 Navbar

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Frieren DApp",
  description: "Built by Mark for the future.",
};

export default function RootLayout({children,}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 给 body 加个深色背景，防止页面切换时闪白屏 */}
      <body className={`${inter.className} bg-zinc-950 text-zinc-100`}>
        <AppProviders>
          {/* 2. 把 Navbar 放在这里，它就变成了全局组件 */}
          <Navbar />
          
          {/* 3. children 是具体的页面内容（比如首页、市场页） */}
          {children}
        </AppProviders>
      </body>
    </html>
  );
}