# CampusPass — Gasless NFT Achievement Badge Platform

## Overview

CampusPass is a hackathon-quality Web3 dApp that lets university students mint NFT achievement badges **without needing ETH**. Gas fees are handled transparently by UGF (Universal Gas Framework), and users pay with MockUSD. The design language is cyberpunk/futuristic with glassmorphism, neon purple gradients, and smooth Framer Motion animations.

---

## Stack Summary

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS v3 + CSS custom properties |
| Animations | Framer Motion |
| UI Primitives | Shadcn/UI (Button, Dialog, Toast, Card) |
| Web3 | ethers.js v6, MetaMask |
| Network | Base Sepolia testnet |
| Storage | Pinata IPFS (via REST API) |
| Smart Contract | Solidity ERC-721 (Hardhat) |
| Deployment | Vercel |

---

## Proposed Folder Structure

```
/app
  layout.tsx          # root layout, providers
  page.tsx            # Landing page (Hero)
  mint/page.tsx       # Badge Generator + Mint flow
  collection/page.tsx # My Badges collection

/components
  ui/                 # Shadcn primitives
  Navbar.tsx
  HeroSection.tsx
  WalletConnect.tsx
  BadgeForm.tsx
  NFTPreviewCard.tsx
  MintButton.tsx
  SuccessScreen.tsx
  BadgeCollection.tsx
  GlowCard.tsx
  ParticleBackground.tsx
  LoadingSpinner.tsx
  ToastNotification.tsx

/contracts
  CampusPass.sol      # ERC-721 smart contract
  hardhat.config.ts
  scripts/deploy.ts

/hooks
  useWallet.ts        # MetaMask connection, chain detection
  useMint.ts          # UGF gasless mint flow
  useBadges.ts        # Fetch user NFT collection

/lib
  pinata.ts           # Upload metadata to IPFS
  ugf.ts              # UGF SDK wrapper (gasless relay)
  contract.ts         # Contract ABI + address constants

/utils
  formatAddress.ts
  generateMetadata.ts
  chainConfig.ts      # Base Sepolia config

/styles
  globals.css         # Tailwind + CSS custom vars + neon effects
```

---

## Proposed Changes

### Phase 1 — Scaffold & Config

#### [NEW] `package.json` + deps
- next 15, react 19, typescript, tailwindcss, framer-motion, ethers, @radix-ui, shadcn components, lucide-react, react-hot-toast, axios

#### [NEW] `tailwind.config.ts`
- Custom neon color palette (purple, cyan, pink)
- Custom `glow` box-shadow utilities
- `glassmorphism` utility class

#### [NEW] `styles/globals.css`
- Dark background (#080810)
- CSS vars for all neon colors
- Custom scrollbar, font import (Space Grotesk)

---

### Phase 2 — Smart Contract

#### [NEW] `contracts/CampusPass.sol`
```solidity
// ERC-721 with:
// - mintBadge(address to, string tokenURI)
// - ownerOf / tokenURI overrides
// - events: BadgeMinted
// Supports EIP-2771 meta-transactions for gasless minting
```

#### [NEW] `contracts/scripts/deploy.ts`
- Hardhat deploy script targeting Base Sepolia

---

### Phase 3 — Web3 Hooks & Lib

#### [NEW] `hooks/useWallet.ts`
- MetaMask connect/disconnect
- Auto switch to Base Sepolia (chainId: 84532)
- Persist connection state

#### [NEW] `hooks/useMint.ts`
- Constructs mint transaction
- Calls UGF relay endpoint with MockUSD payment
- Tracks tx hash and status

#### [NEW] `lib/ugf.ts`
- UGF SDK wrapper (simulated for hackathon)
- Sends signed EIP-712 meta-transaction to UGF relayer
- Returns tx receipt

#### [NEW] `lib/pinata.ts`
- Uploads badge JSON metadata + SVG image to IPFS
- Returns IPFS URI for tokenURI

---

### Phase 4 — UI Components

#### [NEW] `components/ParticleBackground.tsx`
- Animated floating particles / starfield using canvas

#### [NEW] `components/HeroSection.tsx`
- Animated headline, subheadline, floating NFT card mockup
- CTA button linking to `/mint`

#### [NEW] `components/WalletConnect.tsx`
- Connect/disconnect button
- Shows truncated address with Identicon
- Chain mismatch warning

#### [NEW] `components/BadgeForm.tsx`
- Full Name, Event Name, Achievement Title inputs
- Validates and triggers NFT preview generation

#### [NEW] `components/NFTPreviewCard.tsx`
- Real-time rendered SVG badge card
- Neon border, gradient background, profile silhouette
- Framer Motion hover animation

#### [NEW] `components/MintButton.tsx`
- "Mint with MockUSD" CTA
- Progress states: idle → approving → relaying → confirming → done
- Shows "Gas Paid by UGF" and "No ETH Needed" badges

#### [NEW] `components/SuccessScreen.tsx`
- Confetti / particle burst animation
- Shows NFT card, tx hash link to BaseScan
- "View in Wallet" and "Share Achievement" buttons

#### [NEW] `components/BadgeCollection.tsx`
- Grid of minted badges fetched from chain
- Shimmer loading state

---

### Phase 5 — Pages

#### [NEW] `app/page.tsx` — Landing / Hero
- Full-screen dark hero
- Floating animated NFT card
- Connect wallet prompt

#### [NEW] `app/mint/page.tsx` — Mint Flow
- Step-by-step wizard: Form → Preview → Mint → Success

#### [NEW] `app/collection/page.tsx` — My Badges
- Wallet-gated badge grid

---

### Phase 6 — Deployment & Docs

#### [NEW] `.env.example`
```
NEXT_PUBLIC_CONTRACT_ADDRESS=
NEXT_PUBLIC_UGF_RELAYER_URL=
NEXT_PUBLIC_PINATA_JWT=
NEXT_PUBLIC_CHAIN_ID=84532
```

#### [NEW] `README.md`
- Project overview, setup, deploy instructions

---

## UGF Gasless Mint Flow

```
User fills form → Generates badge SVG → Uploads to Pinata IPFS
     ↓
User clicks "Mint with MockUSD"
     ↓
App constructs EIP-712 signed meta-transaction
     ↓
Sends to UGF Relayer API (off-chain)
     ↓
UGF pays gas in ETH on behalf of user
     ↓
Contract mints NFT to user wallet
     ↓
Success screen with tx hash
```

> **Note for hackathon:** UGF SDK will be simulated with a mock relayer service that demonstrates the concept. The contract will be deployed on Base Sepolia. The core flow works end-to-end.

---

## Verification Plan

### Build Verification
- `npm run build` must pass with 0 TS errors
- `npm run dev` for local testing

### Manual Verification
1. Open app in mobile viewport (375px)
2. Connect MetaMask to Base Sepolia
3. Fill badge form → see live preview card
4. Click Mint → watch progress states
5. See success screen with tx hash
6. Visit `/collection` to see badge grid

---

## Open Questions

> [!IMPORTANT]
> **UGF SDK**: Do you have access to actual UGF SDK credentials/API keys, or should I simulate the gasless relay flow for the hackathon demo? I'll build a realistic simulation either way that clearly demonstrates the concept.

> [!IMPORTANT]
> **Pinata API Key**: Do you have a Pinata JWT token for IPFS uploads? If not, I'll use a base64 data URI for the NFT metadata so the demo works without external API keys.

> [!NOTE]
> **Contract Deployment**: I'll provide the Solidity contract + Hardhat deploy script. Do you want me to include deployment steps for a pre-deployed contract address, or leave it as a placeholder?
