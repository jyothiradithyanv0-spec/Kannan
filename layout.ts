import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import DarkModeToggle from '@/components/ui/DarkModeToggle';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Jyothiradithyan V - BTech CS & DS | VIT Chennai',
  description: 'Code. Create. Elevate. Portfolio of Jyothiradithyan V (25MID1014)',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-cream dark:bg-truffle text-truffle dark:text-cream min-h-screen`}>
        <DarkModeToggle />
        {children}
      </body>
    </html>
  );
}
