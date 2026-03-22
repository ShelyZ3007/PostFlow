import type { Metadata } from 'next';
import { Heebo } from 'next/font/google';
import { Providers } from '@/components/Providers';
import './globals.css';

const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-heebo',
});

export const metadata: Metadata = {
  title: 'PostFlow — Post Production Management',
  description: 'Post-production workflow management for episodic video content',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
