"use client";

import { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import { BASE_SEPOLIA } from "@/utils/chainConfig";
import toast from "react-hot-toast";

export type WalletStatus =
  | "disconnected"
  | "connecting"
  | "connected"
  | "wrong-network"
  | "error";

export interface WalletState {
  address: string | null;
  chainId: number | null;
  status: WalletStatus;
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
  isConnected: boolean;
  isCorrectChain: boolean;
}

const INITIAL_STATE: WalletState = {
  address: null,
  chainId: null,
  status: "disconnected",
  provider: null,
  signer: null,
  isConnected: false,
  isCorrectChain: false,
};

declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
      on: (event: string, handler: (...args: unknown[]) => void) => void;
      removeListener: (event: string, handler: (...args: unknown[]) => void) => void;
      isMetaMask?: boolean;
    };
  }
}

export function useWallet() {
  const [state, setState] = useState<WalletState>(INITIAL_STATE);

  const updateState = useCallback((updates: Partial<WalletState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  }, []);

  // Switch or add Base Sepolia
  const switchToBaseSepolia = useCallback(async () => {
    if (!window.ethereum) return;

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: BASE_SEPOLIA.chainIdHex }],
      });
    } catch (err: unknown) {
      // Chain not added — add it
      const error = err as { code?: number };
      if (error.code === 4902) {
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: BASE_SEPOLIA.chainIdHex,
                chainName: BASE_SEPOLIA.chainName,
                nativeCurrency: BASE_SEPOLIA.nativeCurrency,
                rpcUrls: BASE_SEPOLIA.rpcUrls,
                blockExplorerUrls: BASE_SEPOLIA.blockExplorerUrls,
              },
            ],
          });
        } catch (addErr) {
          console.error("Failed to add chain:", addErr);
          toast.error("Failed to add Base Sepolia network");
        }
      }
    }
  }, []);

  // Connect wallet
  const connect = useCallback(async () => {
    if (!window.ethereum) {
      toast.error("MetaMask not found. Please install MetaMask!");
      window.open("https://metamask.io/download/", "_blank");
      return;
    }

    updateState({ status: "connecting" });

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = (await window.ethereum.request({
        method: "eth_requestAccounts",
      })) as string[];

      if (!accounts || accounts.length === 0) {
        updateState({ status: "disconnected" });
        return;
      }

      const network = await provider.getNetwork();
      const chainId = Number(network.chainId);
      const isCorrectChain = chainId === BASE_SEPOLIA.chainId;

      const signer = await provider.getSigner();

      updateState({
        address: accounts[0],
        chainId,
        provider,
        signer,
        status: isCorrectChain ? "connected" : "wrong-network",
        isConnected: true,
        isCorrectChain,
      });

      if (!isCorrectChain) {
        toast("Please switch to Base Sepolia network", {
          icon: "⚠️",
        });
        await switchToBaseSepolia();
      } else {
        toast.success("Wallet connected!");
      }
    } catch (err: unknown) {
      const error = err as { code?: number; message?: string };
      if (error.code === 4001) {
        toast.error("Connection rejected by user");
      } else {
        toast.error("Failed to connect wallet");
        console.error(err);
      }
      updateState({ status: "error" });
    }
  }, [updateState, switchToBaseSepolia]);

  // Disconnect wallet
  const disconnect = useCallback(() => {
    updateState(INITIAL_STATE);
    toast("Wallet disconnected", { icon: "👋" });
  }, [updateState]);

  // Handle account changes
  const handleAccountsChanged = useCallback(
    (accounts: unknown) => {
      const accountList = accounts as string[];
      if (accountList.length === 0) {
        updateState(INITIAL_STATE);
      } else if (state.isConnected) {
        updateState({ address: accountList[0] });
        toast("Account switched", { icon: "🔄" });
      }
    },
    [state.isConnected, updateState]
  );

  // Handle chain changes
  const handleChainChanged = useCallback(
    (chainIdHex: unknown) => {
      const chainId = parseInt(chainIdHex as string, 16);
      const isCorrectChain = chainId === BASE_SEPOLIA.chainId;

      updateState({
        chainId,
        isCorrectChain,
        status: state.isConnected
          ? isCorrectChain
            ? "connected"
            : "wrong-network"
          : "disconnected",
      });

      if (!isCorrectChain && state.isConnected) {
        toast("Please switch to Base Sepolia", { icon: "⚠️" });
      }
    },
    [state.isConnected, updateState]
  );

  // Check if already connected on mount
  useEffect(() => {
    const checkConnection = async () => {
      if (!window.ethereum) return;

      try {
        const accounts = (await window.ethereum.request({
          method: "eth_accounts",
        })) as string[];

        if (accounts && accounts.length > 0) {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const network = await provider.getNetwork();
          const chainId = Number(network.chainId);
          const isCorrectChain = chainId === BASE_SEPOLIA.chainId;
          const signer = await provider.getSigner();

          updateState({
            address: accounts[0],
            chainId,
            provider,
            signer,
            status: isCorrectChain ? "connected" : "wrong-network",
            isConnected: true,
            isCorrectChain,
          });
        }
      } catch {
        // Silently fail — user simply hasn't connected
      }
    };

    checkConnection();
  }, [updateState]);

  // Subscribe to MetaMask events
  useEffect(() => {
    if (!window.ethereum) return;

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum?.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum?.removeListener("chainChanged", handleChainChanged);
    };
  }, [handleAccountsChanged, handleChainChanged]);

  return {
    ...state,
    connect,
    disconnect,
    switchToBaseSepolia,
  };
}
