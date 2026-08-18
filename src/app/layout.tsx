import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#090D16',
};

export const metadata: Metadata = {
  title: 'OmniViz AI · Enterprise Data Intelligence & Autonomous Visualization Agent',
  description:
    'Turn raw CSV, Excel, and JSON datasets into executive dashboards, statistical anomalies discovery, and multi-model AI insights powered by Groq, Gemini 2.0 Flash, Mistral, and DeepSeek.',
  keywords: [
    'AI Data Visualization',
    'Executive Dashboard',
    'Data Science Agent',
    'Groq Llama 3.3',
    'Gemini 2.0 Flash',
    'Next.js Vercel',
  ],
  authors: [{ name: 'OmniViz Intelligence Team' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-slate-100 antialiased selection:bg-brand-500 selection:text-white`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
