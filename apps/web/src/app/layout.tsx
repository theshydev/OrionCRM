import type { Metadata } from 'next';
import '@fontsource/geist-sans';
import './globals.css';
import Sidebar from '@/components/Sidebar';

export const metadata: Metadata = {
  title: 'Orion CRM',
  description: 'A modern CRM platform for managing leads and sales opportunities',
  keywords: ['CRM', 'sales', 'leads', 'opportunities'],
  authors: [{ name: 'Orion CRM Team' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body>
        <div className="flex h-screen bg-[#0a0f1e]">
          <Sidebar />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}