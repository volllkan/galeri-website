import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ankara Otomotiv Galerisi',
  description: 'Kalite, güven ve tasarımın buluştuğu araç platformu',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans bg-gradient-to-br from-dark to-slate-900 text-light min-h-screen">
        <div className="relative overflow-hidden">
          {/* Arkaplan parçacıkları */}
          <div className="fixed inset-0 -z-10">
            <div className="absolute inset-0 bg-[url('/images/banner1.jpg')] opacity-10"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark/80"></div>
          </div>
          
          <Navbar />
          <main className="pt-20">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
