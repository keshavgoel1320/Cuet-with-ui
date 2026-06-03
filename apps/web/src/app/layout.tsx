import type { Metadata, Viewport } from 'next';
import './globals.css';
import LayoutWrapper from '@/components/LayoutWrapper';
import ThemeProvider from '@/components/ThemeProvider';
import AuthProvider from '@/components/AuthProvider';

export const metadata: Metadata = {
  title: 'CUET Prep — Practice Questions & AI Study',
  description:
    'Chapter-wise practice questions, AI-powered NCERT explanations, and analytics for CUET UG entrance exam preparation. Free, fast, and built for serious aspirants.',
  manifest: '/manifest.json',
  keywords: [
    'CUET',
    'CUET UG',
    'CUET preparation',
    'CUET Practice Questions',
    'Previous Year Questions',
    'NCERT',
    'entrance exam',
    'NTA',
  ],
  authors: [{ name: 'CUET Prep Team' }],
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'CUET Prep',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0d14' },
    { media: '(prefers-color-scheme: light)', color: '#f5f6fa' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body>
        <AuthProvider>
          <ThemeProvider>
            <LayoutWrapper>{children}</LayoutWrapper>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
