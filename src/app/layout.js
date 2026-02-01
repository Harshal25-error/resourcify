import './globals.css';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar'; 

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Resourcify - Campus Sharing',
  description: 'Borrow and share items with students.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />  
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
      </body>
    </html>
  );
}