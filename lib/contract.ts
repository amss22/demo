// CampusPass ABI
export const CAMPUS_PASS_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function mintBadge(address to, string tokenURI_, string recipientName, string eventName, string achievementTitle) returns (uint256)",
  "function getTokensByOwner(address user) view returns (uint256[])",
  "function totalSupply() view returns (uint256)",
];

// MockUSD ABI
export const MOCK_USD_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function faucet(address to, uint256 amount) external",
];

export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000";
export const MOCKUSD_ADDRESS = process.env.NEXT_PUBLIC_MOCKUSD_ADDRESS || "0x0000000000000000000000000000000000000000";
export const UGF_RELAYER_URL = process.env.NEXT_PUBLIC_UGF_RELAYER_URL || "https://relayer.ugf.network/v1";
