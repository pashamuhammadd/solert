import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Solert — Real-time Solana wallet intelligence',
  description:
    'Solert is an AI-powered Telegram assistant that monitors Solana wallets and turns raw on-chain activity into instant, plain-language alerts.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
