import type {Metadata} from 'next';
import { Bodoni_Moda, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  variable: '--font-bodoni-moda',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta-sans',
});

export const metadata: Metadata = {
  title: 'AMOR EM PEDAÇOS BQ',
  description: 'Uma confeitaria de luxo com catálogo, compras, fidelidade e área administrativa.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR">
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${bodoniModa.variable} ${plusJakartaSans.variable} font-body-md text-on-surface bg-surface`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
