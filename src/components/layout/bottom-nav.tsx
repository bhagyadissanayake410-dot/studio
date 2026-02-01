"use client";

import React from 'react';
import { Home, PlayCircle, Trophy, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BottomNavProps {
  activeSection: 'syllabus' | 'tests';
  onSectionChange: (section: 'syllabus' | 'tests') => void;
  onAdminClick: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeSection,
  onSectionChange,
  onAdminClick,
}) => {
  const navItems = [
    { id: 'syllabus', icon: Home, action: () => onSectionChange('syllabus') },
    { id: 'notes', icon: PlayCircle, disabled: true },
    { id: 'tests', icon: Trophy, action: () => onSectionChange('tests') },
    { id: 'profile', icon: User, action: onAdminClick },
  ];
  return (
    <nav className="fixed bottom-0 left-0 right-0 p-2 z-40 sm:bottom-4 sm:left-1/2 sm:-translate-x-1/2 sm:w-auto">
      <div className="bg-[#0f172a] rounded-[28px] shadow-2xl flex items-center justify-around px-8 h-18 min-w-[320px] max-w-md mx-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={item.action}
            disabled={item.disabled}
            className="p-4"
          >
            <item.icon
              size={22}
              className={cn(
                'transition-colors',
                activeSection === item.id
                  ? 'text-sky-400'
                  : 'text-slate-500',
                item.disabled && 'cursor-not-allowed'
              )}
            />
          </button>
        ))}
      </div>
    </nav>
  );
};
