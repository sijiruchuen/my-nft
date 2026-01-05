"use client";

import { useAccount, useBalance } from "wagmi";
// 注意：这里不需要再引入 Navbar 了

export default function Home() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({
    address: address,
  });

  return (
    // 这里的 padding-top (pt-12) 可以适当保留或调整，因为 Navbar 是 fixed 或 sticky 的话可能会遮挡内容
    // 但我们的 Navbar 目前是相对定位的，所以其实不用特别担心，保持原样即可
    <main className="relative min-h-screen w-full overflow-hidden bg-zinc-950 text-zinc-100 font-sans selection:bg-zinc-800">
      
      {/* 环境光保留 */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
      
      {/* ⚠️ 这里的 <Navbar /> 已经被删除了，因为它现在由 Layout 统一管理 */}

      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-12">
        
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4 text-white">
            Dashboard
          </h1>
          <p className="text-zinc-400 text-lg max-w-lg">
            概览你的资产状况。
          </p>
        </div>

        {/* ... 下面的代码保持不变 ... */}
        {!isConnected ? (
          <div className="w-full h-64 border border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center bg-zinc-900/30">
            <p className="text-zinc-500">连接钱包以解锁数据面板</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* ... 你的卡片代码保持不变 ... */}
            
            {/* 卡片 1: 余额 */}
            <div className="col-span-1 md:col-span-2 p-8 rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm hover:border-zinc-700 transition-colors group">
              <h3 className="text-zinc-500 text-sm font-medium mb-1 uppercase tracking-wider">Total Balance</h3>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-bold text-white tracking-tighter group-hover:text-indigo-200 transition-colors">
                  {balance ? Number(balance.formatted).toFixed(4) : "0.0000"}
                </span>
                <span className="text-xl text-zinc-500">{balance?.symbol}</span>
              </div>
              <div className="mt-8 h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-white/10 rounded-full" />
              </div>
            </div>

            {/* 卡片 2: 身份 */}
            <div className="col-span-1 p-8 rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm hover:border-zinc-700 transition-colors flex flex-col justify-between">
              <div>
                <h3 className="text-zinc-500 text-sm font-medium mb-2 uppercase tracking-wider">Identity</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                  <span className="text-zinc-300 text-sm">Online</span>
                </div>
              </div>
              <div className="mt-4">
                <p className="font-mono text-zinc-400 text-xs break-all border border-zinc-800 p-2 rounded bg-zinc-950">
                  {address}
                </p>
              </div>
            </div>

            {/* 卡片 3: 收藏品占位 */}
            <div className="col-span-1 md:col-span-3 p-8 rounded-2xl border border-zinc-800 bg-zinc-900/30 backdrop-blur-sm flex items-center justify-between">
               <div>
                  <h3 className="text-zinc-100 font-medium">Your Collection</h3>
                  <p className="text-zinc-500 text-sm">你暂无 NFT 资产</p>
               </div>
               <div className="h-10 w-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-500 transition-colors hover:bg-zinc-800 cursor-pointer">
                 +
               </div>
            </div>
            
          </div>
        )}
      </div>
    </main>
  );
}