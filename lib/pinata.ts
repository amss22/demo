import { generateMetadata, metadataToDataUri } from "@/utils/generateMetadata";
import type { BadgeFormData } from "@/utils/generateMetadata";

const PINATA_JWT = process.env.NEXT_PUBLIC_PINATA_JWT;
const PINATA_API = "https://api.pinata.cloud";

/**
 * Upload a file (SVG/image) to Pinata IPFS
 * Falls back to base64 data URI if no Pinata JWT is configured
 */
export async function uploadImageToPinata(
  svgDataUri: string,
  name: string
): Promise<string> {
  if (!PINATA_JWT) {
    // No Pinata configured — return the data URI directly
    return svgDataUri;
  }

  try {
    // Convert data URI to blob
    const response = await fetch(svgDataUri);
    const blob = await response.blob();

    const formData = new FormData();
    formData.append("file", blob, `${name}.svg`);
    formData.append(
      "pinataMetadata",
      JSON.stringify({ name: `CampusPass - ${name}` })
    );
    formData.append("pinataOptions", JSON.stringify({ cidVersion: 1 }));

    const res = await fetch(`${PINATA_API}/pinning/pinFileToIPFS`, {
      method: "POST",
      headers: { Authorization: `Bearer ${PINATA_JWT}` },
      body: formData,
    });

    if (!res.ok) throw new Error(`Pinata error: ${res.statusText}`);
    const data = await res.json();
    return `ipfs://${data.IpfsHash}`;
  } catch (err) {
    console.warn("Pinata upload failed, falling back to data URI:", err);
    return svgDataUri;
  }
}

/**
 * Upload metadata JSON to Pinata IPFS
 * Falls back to base64 data URI if no Pinata JWT is configured
 */
export async function uploadMetadataToPinata(
  formData: BadgeFormData,
  imageUri: string
): Promise<string> {
  const metadata = generateMetadata(formData, imageUri);

  if (!PINATA_JWT) {
    // Return base64 encoded JSON data URI
    return metadataToDataUri(metadata);
  }

  try {
    const res = await fetch(`${PINATA_API}/pinning/pinJSONToIPFS`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${PINATA_JWT}`,
      },
      body: JSON.stringify({
        pinataContent: metadata,
        pinataMetadata: {
          name: `CampusPass-${formData.recipientName}-${Date.now()}`,
        },
      }),
    });

    if (!res.ok) throw new Error(`Pinata error: ${res.statusText}`);
    const data = await res.json();
    return `ipfs://${data.IpfsHash}`;
  } catch (err) {
    console.warn("Pinata metadata upload failed, falling back to data URI:", err);
    return metadataToDataUri(metadata);
  }
}
