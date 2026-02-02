
"use client";

import React from 'react';
import { Home, PlayCircle, Trophy, Info, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface BottomNavProps {
  activeSection: 'syllabus' | 'videos' | 'tests';
  onSectionChange: (section: 'syllabus' | 'videos' | 'tests') => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeSection,
  onSectionChange,
}) => {
  const pathname = usePathname();

  const mainNavItems = [
    { id: 'syllabus', icon: Home, action: () => onSectionChange('syllabus') },
    { id: 'videos', icon: PlayCircle, action: () => onSectionChange('videos') },
    { id: 'tests', icon: Trophy, action: () => onSectionChange('tests') },
  ];

  const isAboutActive = pathname.startsWith('/about') || pathname.startsWith('/privacy');
  const isAIBuddyActive = pathname === '/ai-buddy';

  return (
    <nav className="fixed bottom-0 left-0 right-0 p-2 z-40 sm:bottom-4 sm:left-1/2 sm:-translate-x-1/2 sm:w-auto">
      <div className="bg-[#0f172a] rounded-[28px] shadow-2xl flex items-center justify-around px-4 h-18 min-w-[320px] max-w-md mx-auto">
        {mainNavItems.map((item) => (
          <button
            key={item.id}
            onClick={item.action}
            className="p-4 transition-transform duration-200 ease-jelly active:scale-90"
          >
            <item.icon
              size={22}
              className={cn(
                'transition-colors',
                activeSection === item.id && pathname === '/'
                  ? 'text-sky-400'
                  : 'text-slate-500'
              )}
            />
          </button>
        ))}
        <Link href="/ai-buddy" className="p-4 transition-transform duration-200 ease-jelly active:scale-90">
            <Bot
                size={22}
                className={cn(
                    'transition-colors',
                    isAIBuddyActive ? 'text-sky-400' : 'text-slate-500'
                )}
            />
        </Link>
        <Link href="/about" className="p-4 transition-transform duration-200 ease-jelly active:scale-90">
          <Info
            size={22}
            className={cn(
              'transition-colors',
              isAboutActive ? 'text-sky-400' : 'text-slate-500'
            )}
          />
        </Link>
      </div>
    </nav>
  );
};
