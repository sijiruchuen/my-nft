// 1. 声明这是一个客户端组件
// Next.js (App Router) 默认是服务端渲染 (SSR)。
// 但因为连接钱包涉及到浏览器插件 (Window 对象) 和用户交互，
// 所以必须强制标记为 "use client"，否则会报错。
"use client";

import * as React from "react";

// 2. 引入 RainbowKit (UI 层)
// 它是你的“脸面”，负责显示漂亮的连接钱包弹窗、按钮和链切换器。
import {
  RainbowKitProvider,
  getDefaultConfig,
  darkTheme,
} from "@rainbow-me/rainbowkit";

// 3. 引入 Wagmi (逻辑层)
// 它是你的“大脑”，负责处理底层的区块链交互（签名、读合约、查余额）。
import { WagmiProvider } from "wagmi";

// 4. 引入支持的区块链网络
// mainnet: 以太坊主网 (真钱)
// sepolia: 测试网 (假币，开发调试用)
// base: Coinbase 推出的 Layer 2 网络 (便宜、快)
import {
  mainnet,
  sepolia,
  base,
} from "wagmi/chains";

// 5. 引入 React Query (状态管理层)
// 它是你的“记忆”，负责缓存区块链数据。
// 比如：查了一次余额，5秒内别再查了，直接用缓存，既快又省流量。
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

// 引入 RainbowKit 的默认样式文件，不引这个按钮会丑得没法看
import "@rainbow-me/rainbowkit/styles.css";

// --- 配置区域 ---

const config = getDefaultConfig({
  appName: "Frieren DApp", // 你的 DApp 名字，用户连接钱包时会看到：“Frieren DApp 请求连接”
  
  // ⚠️ 关键点：项目 ID
  // WalletConnect 协议需要一个中继服务器。
  // 你必须去 https://cloud.walletconnect.com/ 申请一个免费 ID 填在这里。
  // 如果用默认的或者留空，手机端钱包连接可能会失败，或者被限流。
  projectId: "YOUR_PROJECT_ID", 
  
  // 告诉 Wagmi 你的应用支持哪些链
  chains: [mainnet, sepolia, base],
  
  // 开启服务端渲染支持。
  // 它可以防止页面刷新时出现“水合错误 (Hydration Error)”，
  // 即服务端生成的 HTML 和客户端渲染的不一致导致的闪烁。
  ssr: false, 
});

// 初始化一个 QueryClient 实例，用于管理所有的数据请求缓存
const queryClient = new QueryClient();

// --- 组件区域 ---

export function Web3Provider({ children }: { children: React.ReactNode }) {
  return (
    // 第一层：WagmiProvider
    // 提供核心逻辑上下文。所有的 useAccount, useContractWrite 钩子都依赖它。
    <WagmiProvider config={config}>
      
      {/* 第二层：QueryClientProvider */}
      {/* 为 Wagmi 提供数据缓存能力。没有它，Wagmi 会不知道把查到的数据存哪儿。 */}
      <QueryClientProvider client={queryClient}>
        
        {/* 第三层：RainbowKitProvider */}
        {/* 提供 UI 主题和交互组件。darkTheme() 开启深色模式，不仅酷，还护眼。 */}
        <RainbowKitProvider theme={darkTheme()}>
          
          {/* 第四层：Children */}
          {/* 这里面就是你的整个应用 (<app/layout.tsx> 里的内容) */}
          {children}
          
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}