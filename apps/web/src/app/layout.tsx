import type { Metadata } from 'next';
import '@fontsource/geist-sans';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import DemoToast from '@/components/DemoToast';

export const metadata: Metadata = {
  title: 'Orion CRM',
  description: 'A modern CRM platform for managing leads and sales opportunities',
  keywords: ['CRM', 'sales', 'leads', 'opportunities'],
  authors: [{ name: 'Orion CRM Team' }],
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.png',
    apple: [{ url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body>
        <div className="workspace-layout flex h-screen">
          <Sidebar />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
        <DemoToast />
      </body>
    </html>
  );
}


