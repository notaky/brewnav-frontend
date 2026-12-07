import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import AnonymousUserBootstrap from './anonymous-user-bootstrap';
import './globals.css';
import './app.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'CalmDrip',
  description: 'レシピに沿ってハンドドリップの抽出工程を案内します。',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AnonymousUserBootstrap />
        {children}
      </body>
    </html>
  );
}
