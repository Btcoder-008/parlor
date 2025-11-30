import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import StyledComponentsRegistry from './registry';
import ClientLayout from './ClientLayout';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Glow Studio - Premium Beauty Salon',
  description:
    'Experience premium beauty services at Glow Studio. Expert hair styling, makeup, nail art, and spa treatments. Book your appointment today.',
  keywords: ['beauty salon', 'hair styling', 'makeup', 'nail art', 'spa', 'wellness'],
  openGraph: {
    title: 'Glow Studio - Premium Beauty Salon',
    description: 'Experience premium beauty services at Glow Studio.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable}`}>
        <StyledComponentsRegistry>
          <ClientLayout>{children}</ClientLayout>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
