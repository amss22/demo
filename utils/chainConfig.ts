import { ethers } from "ethers";

export interface ChainConfig {
  chainId: number;
  chainIdHex: string;
  chainName: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  rpcUrls: string[];
  blockExplorerUrls: string[];
}

export const BASE_SEPOLIA: ChainConfig = {
  chainId: 84532,
  chainIdHex: "0x14A34",
  chainName: "Base Sepolia Testnet",
  nativeCurrency: {
    name: "Ethereum",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: [
    "https://sepolia.base.org",
    "https://base-sepolia-rpc.publicnode.com",
  ],
  blockExplorerUrls: ["https://sepolia.basescan.org"],
};

export const SUPPORTED_CHAINS: Record<number, ChainConfig> = {
  84532: BASE_SEPOLIA,
};

export function getBlockExplorerTxUrl(txHash: string, chainId = 84532): string {
  const chain = SUPPORTED_CHAINS[chainId];
  if (!chain) return `https://sepolia.basescan.org/tx/${txHash}`;
  return `${chain.blockExplorerUrls[0]}/tx/${txHash}`;
}

export function getBlockExplorerNFTUrl(
  contractAddress: string,
  tokenId: string,
  chainId = 84532
): string {
  const chain = SUPPORTED_CHAINS[chainId];
  if (!chain) return `https://sepolia.basescan.org/token/${contractAddress}?a=${tokenId}`;
  return `${chain.blockExplorerUrls[0]}/token/${contractAddress}?a=${tokenId}`;
}

export function isChainSupported(chainId: number): boolean {
  return chainId in SUPPORTED_CHAINS;
}

export function formatEther(value: bigint | string): string {
  return ethers.formatEther(value);
}
