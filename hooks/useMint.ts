"use client";

import { useState, useCallback } from "react";
import { ethers } from "ethers";
import { CAMPUS_PASS_ABI, CONTRACT_ADDRESS } from "@/lib/contract";
import { ugfClient } from "@/lib/ugf";
import { uploadImageToPinata, uploadMetadataToPinata } from "@/lib/pinata";
import { generateBadgeSVG } from "@/utils/generateBadgeSVG";
import type { BadgeFormData } from "@/utils/generateMetadata";
import toast from "react-hot-toast";

export type MintStatus =
  | "idle"
  | "uploading"
  | "approving"
  | "signing"
  | "relaying"
  | "confirming"
  | "success"
  | "error";

export interface MintResult {
  txHash: string;
  tokenId?: number;
  tokenURI: string;
  gasUsed?: string;
  gasSponsor?: string;
  mockUsdCharged?: string;
}

export function useMint() {
  const [status, setStatus] = useState<MintStatus>("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [result, setResult] = useState<MintResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);

  const resetMint = useCallback(() => {
    setStatus("idle");
    setStatusMessage("");
    setResult(null);
    setError(null);
    setProgress(0);
  }, []);

  const mint = useCallback(
    async (
      formData: BadgeFormData,
      signer: ethers.JsonRpcSigner,
      recipientAddress: string
    ) => {
      setStatus("uploading");
      setError(null);
      setResult(null);
      setProgress(10);

      try {
        // Step 1: Generate badge SVG
        setStatusMessage("Generating your badge artwork...");
        const svgDataUri = generateBadgeSVG(formData);
        setProgress(20);

        // Step 2: Upload image to IPFS (or use data URI)
        setStatusMessage("Uploading badge to IPFS...");
        const imageUri = await uploadImageToPinata(
          svgDataUri,
          `${formData.recipientName}-${Date.now()}`
        );
        setProgress(35);

        // Step 3: Upload metadata
        setStatusMessage("Storing badge metadata...");
        const tokenURI = await uploadMetadataToPinata(formData, imageUri);
        setProgress(50);

        // Step 4: Check MockUSD Balance & Approve
        setStatus("approving");
        setStatusMessage("Checking MockUSD balance...");
        setProgress(55);

        const mockUsdContract = new ethers.Contract(MOCKUSD_ADDRESS, MOCK_USD_ABI, signer);
        const balance = await mockUsdContract.balanceOf(recipientAddress);
        const cost = ethers.parseUnits("0.003", 18); // Example cost

        if (balance < cost) {
          // If balance is zero, automatically trigger the faucet for demo purposes
          setStatusMessage("Acquiring demo MockUSD from faucet...");
          const faucetTx = await mockUsdContract.faucet(recipientAddress, ethers.parseUnits("10", 18));
          await faucetTx.wait();
        }

        setStatusMessage("Approving MockUSD payment...");
        const allowance = await mockUsdContract.allowance(recipientAddress, CONTRACT_ADDRESS);
        if (allowance < cost) {
          const approveTx = await mockUsdContract.approve(CONTRACT_ADDRESS, ethers.MaxUint256);
          await approveTx.wait();
        }
        setProgress(65);

        // Step 5: UGF gasless relay
        setStatus("relaying");
        setStatusMessage("Signing meta-transaction...");
        const iface = new ethers.Interface(CAMPUS_PASS_ABI);
        const calldata = iface.encodeFunctionData("mintBadge", [
          recipientAddress,
          tokenURI,
          formData.recipientName,
          formData.eventName,
          formData.achievementTitle,
        ]);

        const nonce = await ugfClient.getNonce(recipientAddress);

        setStatus("relaying");
        setProgress(70);

        const relayResult = await ugfClient.relayMintTransaction(
          {
            contractAddress: CONTRACT_ADDRESS,
            functionSignature: calldata,
            userAddress: recipientAddress,
            chainId: 84532,
            nonce,
          },
          (statusMsg) => {
            setStatusMessage(statusMsg);
            setProgress((p) => Math.min(p + 8, 90));
          }
        );

        if (!relayResult.success || !relayResult.txHash) {
          throw new Error(relayResult.error || "Relay failed");
        }

        setStatus("confirming");
        setStatusMessage("Transaction confirmed on Base Sepolia!");
        setProgress(100);

        const mintResult: MintResult = {
          txHash: relayResult.txHash,
          tokenURI,
          gasUsed: relayResult.gasUsed,
          gasSponsor: relayResult.gasSponsor,
          mockUsdCharged: relayResult.mockUsdCharged,
        };

        // Save to localStorage for collection page
        saveBadgeToStorage(formData, mintResult);

        setResult(mintResult);
        setStatus("success");
        toast.success("Badge minted successfully! 🎉");
      } catch (err: unknown) {
        const msg =
          err instanceof Error ? err.message : "Minting failed. Please try again.";
        setError(msg);
        setStatus("error");
        setProgress(0);
        toast.error(msg.slice(0, 80));
      }
    },
    []
  );

  return {
    mint,
    status,
    statusMessage,
    result,
    error,
    progress,
    resetMint,
    isMinting: [
      "uploading",
      "approving",
      "signing",
      "relaying",
      "confirming",
    ].includes(status),
  };
}

// ─── Local Storage Helpers ────────────────────────────────────────────────────

export interface StoredBadge {
  id: string;
  recipientName: string;
  eventName: string;
  achievementTitle: string;
  txHash: string;
  tokenURI: string;
  mintedAt: number;
  svgDataUri?: string;
}

function saveBadgeToStorage(
  formData: BadgeFormData,
  mintResult: MintResult
): void {
  try {
    const existing = loadBadgesFromStorage();
    const svgDataUri = generateBadgeSVG(formData);

    const newBadge: StoredBadge = {
      id: mintResult.txHash,
      recipientName: formData.recipientName,
      eventName: formData.eventName,
      achievementTitle: formData.achievementTitle,
      txHash: mintResult.txHash,
      tokenURI: mintResult.tokenURI,
      mintedAt: Date.now(),
      svgDataUri,
    };

    const updated = [newBadge, ...existing].slice(0, 50); // Keep last 50
    localStorage.setItem("campuspass_badges", JSON.stringify(updated));
  } catch {
    // Silently fail if storage unavailable
  }
}

export function loadBadgesFromStorage(): StoredBadge[] {
  try {
    const raw = localStorage.getItem("campuspass_badges");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
