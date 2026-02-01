import './globals.css';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar'; // <--- 1. Import it here

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'UniLend - Campus Sharing',
  description: 'Borrow and share items with students.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />  {/* <--- 2. Place it here */}
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
      </body>
    </html>
  );
}