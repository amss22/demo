# CampusPass 🏆

> **Gasless NFT Achievement Badge Platform powered by Universal Gas Framework (UGF)**

A hackathon-quality Web3 dApp that lets students mint NFT achievement badges **without ever needing ETH**. Gas fees are handled transparently by UGF, and users pay with MockUSD.

---

## ✨ Features

- 🏆 **ERC-721 Achievement Badges** — Standard-compliant NFTs on Base Sepolia
- ⚡ **Gasless Minting via UGF** — Zero ETH required
- 💵 **MockUSD Payments** — Simple stablecoin UX
- 🎨 **On-chain SVG Badges** — Auto-generated holographic badge artwork
- 🦊 **MetaMask Integration** — One-click connect with auto chain switching
- 📱 **Mobile-First Design** — Cyberpunk aesthetic, glassmorphism, neon gradients
- 🌐 **IPFS Storage** — Pinata integration (or base64 fallback, zero config needed)

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

> **Zero config needed for demo!** The app works out of the box with:
> - Simulated UGF relay (identical UX to production)
> - Base64 data URI metadata (no Pinata key required)
> - Pre-configured Base Sepolia network

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔗 App Flow

```
Landing Page → Connect MetaMask → Fill Badge Form → Preview NFT → Mint with MockUSD → Success
```

1. **Home** — Hero section with animated NFT card, feature overview
2. **Mint** (`/mint`) — 3-step wizard: form → preview → gasless mint
3. **Collection** (`/collection`) — Grid of all minted badges

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + custom CSS |
| Animations | Framer Motion |
| Web3 | ethers.js v6, MetaMask |
| Network | Base Sepolia (chainId: 84532) |
| Gas Layer | UGF (Universal Gas Framework) |
| Storage | Pinata IPFS (+ base64 fallback) |
| Contract | Solidity ERC-721 |

---

## 📁 Project Structure

```
/app
  layout.tsx            # Root layout with Providers, Navbar, ParticleBackground
  page.tsx              # Landing page (Hero)
  providers.tsx         # Toast notifications provider
  /mint/page.tsx        # Badge Generator + Gasless Mint flow
  /collection/page.tsx  # My Badges collection

/components
  ParticleBackground.tsx  # Animated canvas particle system
  Navbar.tsx              # Glassmorphism nav with mobile menu
  HeroSection.tsx         # Landing hero with floating NFT
  WalletConnect.tsx       # MetaMask connect + states
  GlowCard.tsx            # Reusable neon glow card
  BadgeForm.tsx           # Badge detail form
  NFTPreviewCard.tsx      # Live SVG badge preview + fullscreen
  MintButton.tsx          # Mint CTA with 5-step progress
  SuccessScreen.tsx       # Confetti + tx hash display
  BadgeCollection.tsx     # Shimmer-loading badge grid

/contracts
  CampusPass.sol          # ERC-721 with EIP-2771 meta-tx support
  /scripts/deploy.ts      # Hardhat deploy script

/hooks
  useWallet.ts            # MetaMask state management
  useMint.ts              # Full mint orchestration
  useBadges.ts            # Badge collection loading

/lib
  contract.ts             # ABI + addresses
  ugf.ts                  # UGF SDK (production + simulation)
  pinata.ts               # IPFS upload (+ base64 fallback)

/utils
  chainConfig.ts          # Base Sepolia config + explorer URLs
  formatAddress.ts        # Address/date formatting
  generateMetadata.ts     # ERC-721 metadata JSON
  generateBadgeSVG.ts     # SVG badge artwork generator
```

---

## 🔧 Smart Contract Deployment

### Prerequisites

```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox @openzeppelin/contracts
```

### Deploy to Base Sepolia

```bash
# Set your private key in .env.local
echo "PRIVATE_KEY=your_private_key" >> .env.local

# Run deploy script
npx hardhat run contracts/scripts/deploy.ts --network baseSepolia
```

Copy the deployed address to `NEXT_PUBLIC_CONTRACT_ADDRESS` in `.env.local`.

### Get Base Sepolia ETH

Visit: [https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet](https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet)

---

## ⚡ UGF Integration

The gasless flow works as follows:

```
User signs EIP-712 meta-transaction
         ↓
Sent to UGF Relayer API
         ↓
UGF pays ETH gas on-chain
         ↓
Contract mints NFT to user wallet
         ↓
User pays MockUSD (no ETH touched)
```

Set `NEXT_PUBLIC_UGF_RELAYER_URL` to your UGF endpoint, or leave empty to use the built-in simulation.

---

## 🌐 Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Set environment variables in Vercel Dashboard → Settings → Environment Variables.

---

## 📸 Screenshots

| Landing | Mint Flow | Success |
|---|---|---|
| Floating NFT card, hero CTA | Form → Preview → Gasless mint | Confetti + tx hash |

---

## 🏆 Hackathon Notes

This project was built for a hackathon demonstrating:

- **ETH Abstraction**: Users never see or need ETH
- **UGF UX**: Gas payment is completely invisible
- **Premium Design**: Cyberpunk glassmorphism aesthetic
- **Mobile-First**: Fully responsive, tested on 375px
- **Zero Dependencies for Demo**: Works with no API keys

---

## 📄 License

MIT — Built with ❤️ for the Web3 community
