'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl">🚀</div>
            <span className="text-xl font-bold text-gray-900">
              Experiences Over Toys
            </span>
          </Link>

          <div className="flex items-center space-x-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-blue-600' : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Home
            </Link>
            <Link
              href="/discover"
              className={`text-sm font-medium transition-colors ${
                isActive('/discover') ? 'text-blue-600' : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Discover
            </Link>
            <Link
              href="/profile"
              className={`text-sm font-medium transition-colors ${
                isActive('/profile') ? 'text-blue-600' : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              My Profile
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
