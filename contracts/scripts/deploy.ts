import { ethers } from "hardhat";
import fs from "fs";
import path from "path";

async function main() {
  console.log("\n🚀 Starting Dual Deployment on Base Sepolia...\n");

  const [deployer] = await ethers.getSigners();
  console.log("📝 Deployer:", deployer.address);

  // 1. Deploy MockUSD
  console.log("📦 Deploying MockUSD...");
  const MockUSD = await ethers.getContractFactory("MockUSD");
  const mockUSD = await MockUSD.deploy();
  await mockUSD.waitForDeployment();
  const mockUsdAddress = await mockUSD.getAddress();
  console.log("✅ MockUSD deployed to:", mockUsdAddress);

  // 2. Deploy CampusPass
  const TRUSTED_FORWARDER = process.env.UGF_FORWARDER_ADDRESS || "0x0000000000000000000000000000000000000001";
  console.log("📦 Deploying CampusPass...");
  const CampusPass = await ethers.getContractFactory("CampusPass");
  const campusPass = await CampusPass.deploy(TRUSTED_FORWARDER);
  await campusPass.waitForDeployment();
  const campusPassAddress = await campusPass.getAddress();
  console.log("✅ CampusPass deployed to:", campusPassAddress);

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log(`NEXT_PUBLIC_CONTRACT_ADDRESS=${campusPassAddress}`);
  console.log(`NEXT_PUBLIC_MOCKUSD_ADDRESS=${mockUsdAddress}`);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  // Save to deployments
  const deploymentInfo = {
    network: "baseSepolia",
    campusPass: campusPassAddress,
    mockUSD: mockUsdAddress,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
  };

  const outDir = path.join(process.cwd(), "deployments");
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "baseSepolia.json"), JSON.stringify(deploymentInfo, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
