import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'BRMH',
  description: 'Create and manage backend endpoints',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-900 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
