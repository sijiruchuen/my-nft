"use client";

import dynamic from "next/dynamic";
import React from "react";

// 1. 在这里定义动态加载
// 这里的 { ssr: false } 是合法的，因为当前文件由于 "use client" 已经是客户端环境了
const Web3Provider = dynamic(
  () => import("./Web3Provider").then((mod) => mod.Web3Provider),
  { ssr: false }
);

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <Web3Provider>
      {children}
    </Web3Provider>
  );
}