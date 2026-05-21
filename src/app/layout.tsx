import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://suioverflow-splitrail.veithly.workers.dev"),
  title: "SplitRail — One PTB, fifty payees, one receipt",
  description:
    "Sui-native payroll & split-bill rail. Upload a CSV, sign one PTB, settle 50 wallets in one digest. On-chain receipts, no batch loops.",
  openGraph: {
    title: "SplitRail — One PTB, fifty payees, one receipt",
    description:
      "Payroll, group dinners, DAO grants — settled in one Sui PTB with on-chain receipts for every payee.",
    images: ["/opengraph-image.png"],
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
