export interface BadgeMetadata {
  name: string;
  description: string;
  image: string; // IPFS URI or base64 data URI
  external_url?: string;
  attributes: Array<{
    trait_type: string;
    value: string | number;
  }>;
}

export interface BadgeFormData {
  recipientName: string;
  eventName: string;
  achievementTitle: string;
}

/**
 * Generate ERC-721 compliant metadata JSON for a badge
 */
export function generateMetadata(
  formData: BadgeFormData,
  imageUri: string,
  tokenId?: number
): BadgeMetadata {
  const mintDate = new Date().toISOString().split("T")[0];

  return {
    name: `CampusPass: ${formData.achievementTitle}`,
    description: `Achievement badge awarded to ${formData.recipientName} for "${formData.achievementTitle}" at ${formData.eventName}. Minted gaslessly via Universal Gas Framework (UGF) on Base Sepolia.`,
    image: imageUri,
    external_url: "https://campuspass.xyz",
    attributes: [
      {
        trait_type: "Recipient",
        value: formData.recipientName,
      },
      {
        trait_type: "Event",
        value: formData.eventName,
      },
      {
        trait_type: "Achievement",
        value: formData.achievementTitle,
      },
      {
        trait_type: "Mint Date",
        value: mintDate,
      },
      {
        trait_type: "Gas Sponsor",
        value: "Universal Gas Framework (UGF)",
      },
      {
        trait_type: "Network",
        value: "Base Sepolia",
      },
      {
        trait_type: "Badge Type",
        value: "Achievement",
      },
      ...(tokenId !== undefined
        ? [{ trait_type: "Token ID", value: tokenId }]
        : []),
    ],
  };
}

/**
 * Convert metadata object to base64 data URI (no IPFS needed)
 */
export function metadataToDataUri(metadata: BadgeMetadata): string {
  const json = JSON.stringify(metadata);
  const base64 = btoa(unescape(encodeURIComponent(json)));
  return `data:application/json;base64,${base64}`;
}
