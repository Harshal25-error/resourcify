'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const navLinkStyle = (path) =>
    pathname === path
      ? "text-indigo-600 font-bold bg-indigo-50 px-4 py-2 rounded-full transition-all"
      : "text-gray-600 hover:text-indigo-600 font-medium px-4 py-2 transition-all";

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-indigo-600 text-white p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
              🎓
            </div>
            <span className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Resourcify
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-2">
            <Link href="/" className={navLinkStyle('/')}>
              Explore
            </Link>
            
            <Link href="/dashboard" className={navLinkStyle('/dashboard')}>
              Dashboard
            </Link>

            <Link href="/items/create" className={navLinkStyle('/items/create')}>
              + Post Item
            </Link>
          </div>

          <Link 
            href="/login" 
            className="bg-gray-900 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-gray-800 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
}