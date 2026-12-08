import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import './globals.css';
import './transitions.css';
import './splash.css';
import './ambient.css';
import './sidebar.css';
import { AppProvider } from '@/lib/store';
import Shell from '@/components/Shell';
import { ViewTransitions } from 'next-view-transitions';

export const metadata: Metadata = {
  title: 'CampusFlow — Your campus, in sync.',
  description: 'Discover events, join clubs and plan your week on campus.',
  manifest: '/manifest.json',
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: 'CampusFlow', statusBarStyle: 'black' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#0A0F1E',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransitions>
      <html lang="en">
        <body className="font-sans">
          <AppProvider>
            <Shell>{children}</Shell>
          </AppProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
