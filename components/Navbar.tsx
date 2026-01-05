"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link"; // 使用 Next.js 的 Link 组件

export function Navbar() {
  return (
    <nav className="relative z-50 w-full border-b border-white/5 bg-zinc-950/50 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        
        {/* 左侧：Logo 与 导航链接 */}
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100">
              <div className="h-3 w-3 rounded-full bg-zinc-900" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-zinc-100">
              MyMarket
            </span>
          </Link>

          {/* 导航菜单 (预留位置，方便以后扩展) */}
          <div className="hidden items-center gap-6 md:flex">
            <Link href="/" className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors">
              Dashboard
            </Link>
            <Link href="/market" className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors">
              Market
            </Link>
            <span className="text-sm font-medium text-zinc-600 cursor-not-allowed">
              Swap (Soon)
            </span>
          </div>
        </div>

        {/* 右侧：钱包按钮 */}
        <div>
          <ConnectButton 
            showBalance={false} 
            accountStatus="address" 
            chainStatus="icon" 
          />
        </div>
      </div>
    </nav>
  );
}