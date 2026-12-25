import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Type Garden",
  description: "Type, and a garden grows from your letters. Space cuts the stems, backspace withers them.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

      </head>
      <body>{children}</body>
    </html>
  );
}
