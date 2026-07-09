import React from 'react';
import { ThemeProvider } from '@uscis-journey/ui';
import './globals.css';

export const metadata = {
  title: 'USCIS-Journey',
  description: 'The secure portal guiding applicants through their U.S. immigration processes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="antialiased text-slate-900 bg-white dark:bg-slate-950 dark:text-slate-100 min-h-full flex flex-col">
        <ThemeProvider defaultTheme="system">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
