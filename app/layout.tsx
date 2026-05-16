import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ParticleBackground from "@/components/ParticleBackground";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "CampusPass — Gasless NFT Achievement Badges",
  description:
    "Mint NFT achievement badges without ETH using Universal Gas Framework. Pay with MockUSD, get your achievement on-chain instantly.",
  keywords: ["NFT", "gasless", "web3", "achievement", "badges", "UGF", "Base Sepolia"],
  openGraph: {
    title: "CampusPass — Gasless NFT Achievement Badges",
    description: "Mint NFTs without ETH. Powered by UGF.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-dark-900 text-white antialiased">
        <Providers>
          <ParticleBackground />
          <div className="relative z-10">
            <Navbar />
            <main>{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
