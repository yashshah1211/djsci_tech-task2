import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'CYBER_RUNNER 2026 | 24-Hour Flagship College Hackathon by DJCSI',
  description:
    'Join CYBER_RUNNER 2026 — the premier 24-hour cyberpunk college hackathon hosted by DJCSI. Compete for $10,000+ in rewards, AI & Web3 tracks, top mentors, free food, and swag kits.',
  keywords: [
    'Hackathon',
    'DJCSI',
    'College Hackathon',
    'Cyberpunk Hackathon',
    'CodeShastra',
    'Pixel Paranoia',
    'AI Agents',
    'Web3',
    'Smart Campus',
    'Mumbai Hackathon',
  ],
  openGraph: {
    title: 'CYBER_RUNNER 2026 | 24-Hour College Hackathon',
    description: 'Code the future in 24 non-stop hours. $10,000+ Prize Pool, top industry judges, free swag & food.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#07090e] text-slate-100 antialiased selection:bg-[#ff0055] selection:text-white">
        {children}
      </body>
    </html>
  );
}
