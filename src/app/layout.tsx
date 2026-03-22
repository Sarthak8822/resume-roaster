import type { Metadata } from 'next';
import { Syne, Space_Mono } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-space-mono',
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'RoastMyCV — Brutally Honest AI Resume Feedback',
  description: 'Upload your resume and get brutally honest AI feedback. Free roast. Paid rewrite.',
  keywords: ['resume roast', 'AI resume review', 'resume feedback', 'RoastMyCV'],
  openGraph: {
    title: 'RoastMyCV 🔥',
    description: 'Your resume will be destroyed. Upload it.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${spaceMono.variable}`}>
      <head>
        <script src="https://checkout.razorpay.com/v1/checkout.js" async />
      </head>
      <body className="bg-ash-900 text-ash-50 font-display antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#111113',
              color: '#F0EDE8',
              border: '1px solid rgba(255,69,0,0.3)',
              fontFamily: 'var(--font-space-mono)',
              fontSize: '13px',
            },
          }}
        />
      </body>
    </html>
  );
}
