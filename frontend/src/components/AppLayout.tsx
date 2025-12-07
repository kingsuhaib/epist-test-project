'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import UserProfile from '@/components/UserProfile';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close navigation when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isNavOpen && navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsNavOpen(false);
      }
    };

    if (isNavOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isNavOpen]);

  // Close navigation when route changes
  useEffect(() => {
    setIsNavOpen(false);
  }, [pathname]);

  const navigationItems = [
    {
      name: 'Thoughts',
      href: '/',
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900">
      {/* Header */}
      <header className="w-full bg-white/80 backdrop-blur-sm dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-700 shadow-sm relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <button
            onClick={() => setIsNavOpen(!isNavOpen)}
            onMouseEnter={() => setIsLogoHovered(true)}
            onMouseLeave={() => setIsLogoHovered(false)}
            className="flex items-center gap-3 hover:opacity-80 transition-all cursor-pointer relative group"
            aria-label="Toggle navigation"
          >
            <div className="flex items-center gap-3">
              <div className="relative w-[50px] h-[50px]">
                {/* EPIST Logo */}
                <div className={`absolute inset-0 transition-opacity duration-500 ${isLogoHovered ? 'opacity-0' : 'opacity-100'}`}>
                  <Image
                    src="/EPIST-Logo.svg"
                    alt="EPIST Logo"
                    width={50}
                    height={50}
                    priority
                  />
                </div>
                {/* Hamburger Menu Icon */}
                <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${isLogoHovered ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="flex flex-col gap-1.5 w-7">
                    <div className="h-0.5 w-full bg-[#3498DB] rounded-full transition-all"></div>
                    <div className="h-0.5 w-full bg-[#3498DB] rounded-full transition-all"></div>
                    <div className="h-0.5 w-full bg-[#3498DB] rounded-full transition-all"></div>
                  </div>
                </div>
              </div>
              <h1 className="text-2xl font-bold text-[#3498DB]">
                EPIST
              </h1>
            </div>
          </button>
          <UserProfile />
        </div>
      </header>

      {/* Overlay */}
      {isNavOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
          style={{ top: '0' }}
        />
      )}

      {/* Left Navigation Sidebar */}
      <div
        ref={navRef}
        className={`fixed left-0 top-0 h-full w-80 bg-white dark:bg-gray-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Nav Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <Image
                src="/EPIST-Logo.svg"
                alt="EPIST Logo"
                width={40}
                height={40}
              />
              <h2 className="text-xl font-bold text-[#3498DB]">
                EPIST
              </h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Mapping the Belief Genome
            </p>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-2">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsNavOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                        isActive
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-semibold'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <span className={isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}>
                        {item.icon}
                      </span>
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Placeholder for future items */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <p className="px-4 text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">
                Coming Soon
              </p>
              <div className="mt-2 space-y-1">
                <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 dark:text-gray-600 cursor-not-allowed">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <span>Beliefs</span>
                </div>
                <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 dark:text-gray-600 cursor-not-allowed">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  <span>Topics</span>
                </div>
                <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 dark:text-gray-600 cursor-not-allowed">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <span>Feed</span>
                </div>
              </div>
            </div>
          </nav>

          {/* Nav Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              © 2025 EPIST Project
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex flex-1 w-full">
        {children}
      </main>
    </div>
  );
}

