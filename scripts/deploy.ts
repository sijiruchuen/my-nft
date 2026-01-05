// 1. 改成默认引入 (兼容 ESM 和 CommonJS)
import hre from "hardhat";

async function main() {
  console.log("正在准备部署 MyNFT 合约...");

  // 2. 从 hre (Hardhat Runtime Environment) 里面拿 ethers
  const MyNFT = await hre.ethers.getContractFactory("MyNFT");

  // 3. 发起部署
  const myNFT = await MyNFT.deploy();

  console.log("交易已发送，正在等待网络确认...");

  // 4. 等待部署完成
  await myNFT.waitForDeployment();

  // 5. 获取地址
  const address = await myNFT.getAddress();

  console.log("🎉 成功！合约已部署到:", address);
  console.log("建议把这个地址保存下来！");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});