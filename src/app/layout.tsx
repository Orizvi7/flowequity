import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '1 Senderos Canyon · Bel Air',
  description:
    'A 263.89-acre Bel Air landholding and a proposed 17-lot estate enclave. Founding round for verified U.S. accredited investors. Not an offer to sell securities.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@300;400;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
