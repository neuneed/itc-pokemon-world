import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'IT Consultis',
  description: 'Welcome to Pokemon world',
  keywords: ['Pokemon', 'Pokedex', 'Pokemon List', 'Pokemon Types'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
