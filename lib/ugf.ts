import { sleep } from "@/utils/formatAddress";

export interface UGFMintRequest {
  contractAddress: string;
  functionSignature: string; // encoded calldata
  userAddress: string;
  chainId: number;
  nonce: number;
}

export interface UGFRelayResponse {
  success: boolean;
  txHash?: string;
  error?: string;
  gasUsed?: string;
  gasSponsor?: string;
  mockUsdCharged?: string;
}

/**
 * UGF (Universal Gas Framework) SDK wrapper
 *
 * In production: sends EIP-712 signed meta-transactions to the UGF relayer
 * which pays gas in ETH and charges MockUSD from the user's account.
 *
 * For hackathon demo: simulates the full flow with realistic delays
 * and provides identical UX to the real integration.
 */
export class UGFClient {
  private relayerUrl: string;
  private isSimulated: boolean;

  constructor(relayerUrl?: string) {
    this.relayerUrl = relayerUrl || process.env.NEXT_PUBLIC_UGF_RELAYER_URL || "";
    this.isSimulated = !this.relayerUrl || this.relayerUrl.includes("localhost");
  }

  /**
   * Get a nonce for the user from the UGF relayer
   */
  async getNonce(userAddress: string): Promise<number> {
    if (this.isSimulated) {
      return Math.floor(Math.random() * 1000);
    }

    const res = await fetch(`${this.relayerUrl}/nonce/${userAddress}`);
    const data = await res.json();
    return data.nonce;
  }

  /**
   * Submit a gasless mint transaction via UGF relay
   * The UGF relayer pays ETH gas, user pays MockUSD
   */
  async relayMintTransaction(
    request: UGFMintRequest,
    onStatus?: (status: string) => void
  ): Promise<UGFRelayResponse> {
    if (this.isSimulated) {
      return this.simulateRelay(onStatus);
    }

    return this.realRelay(request, onStatus);
  }

  /**
   * Simulated relay for hackathon demo
   * Produces realistic tx hashes and timing
   */
  private async simulateRelay(
    onStatus?: (status: string) => void
  ): Promise<UGFRelayResponse> {
    // Step 1: MockUSD approval
    onStatus?.("Approving MockUSD payment...");
    await sleep(1200);

    // Step 2: Signing meta-transaction
    onStatus?.("Signing meta-transaction...");
    await sleep(900);

    // Step 3: Submitting to UGF relayer
    onStatus?.("Submitting to UGF relayer...");
    await sleep(1500);

    // Step 4: UGF pays gas
    onStatus?.("UGF paying gas fee...");
    await sleep(1800);

    // Step 5: Waiting for confirmation
    onStatus?.("Waiting for blockchain confirmation...");
    await sleep(2000);

    // Generate realistic-looking tx hash
    const txHash = "0x" + Array.from({ length: 64 }, () =>
      "0123456789abcdef"[Math.floor(Math.random() * 16)]
    ).join("");

    return {
      success: true,
      txHash,
      gasUsed: "142,580",
      gasSponsor: "Universal Gas Framework",
      mockUsdCharged: "0.003",
    };
  }

  /**
   * Real UGF relay (production)
   */
  private async realRelay(
    request: UGFMintRequest,
    onStatus?: (status: string) => void
  ): Promise<UGFRelayResponse> {
    try {
      onStatus?.("Sending to UGF relayer...");

      const res = await fetch(`${this.relayerUrl}/relay`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contractAddress: request.contractAddress,
          data: request.functionSignature,
          from: request.userAddress,
          chainId: request.chainId,
          nonce: request.nonce,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        return { success: false, error: err.message || "Relay failed" };
      }

      onStatus?.("Waiting for confirmation...");
      const data = await res.json();

      return {
        success: true,
        txHash: data.txHash,
        gasUsed: data.gasUsed,
        gasSponsor: "Universal Gas Framework",
        mockUsdCharged: data.mockUsdCharged || "0.003",
      };
    } catch (err) {
      console.error("UGF relay error:", err);
      return {
        success: false,
        error: err instanceof Error ? err.message : "Unknown relay error",
      };
    }
  }
}

// Singleton instance
export const ugfClient = new UGFClient();
