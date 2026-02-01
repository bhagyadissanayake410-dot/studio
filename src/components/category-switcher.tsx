
"use client";

import React from 'react';
import { BookText, Clapperboard, ClipboardCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CategorySwitcherProps {
  activeSection: 'syllabus' | 'videos' | 'tests';
  onSectionChange: (section: 'syllabus' | 'videos' | 'tests') => void;
}

export const CategorySwitcher: React.FC<CategorySwitcherProps> = ({
  activeSection,
  onSectionChange,
}) => {
  const categories = [
    {
      id: 'syllabus',
      label: 'න්‍යාය',
      icon: BookText,
      color: 'text-sky-600',
      bgColor: 'bg-sky-100',
      activeBgColor: 'bg-sky-600',
    },
    { id: 'videos', label: 'වීඩියෝ', icon: Clapperboard, color: 'text-rose-500', bgColor: 'bg-rose-100', activeBgColor: 'bg-rose-500' },
    { id: 'tests', label: 'පරීක්ෂණ', icon: ClipboardCheck, color: 'text-amber-500', bgColor: 'bg-amber-100', activeBgColor: 'bg-amber-500' },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 w-full">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSectionChange(cat.id as 'syllabus' | 'videos' | 'tests')}
          className={cn(
            'p-4 rounded-[28px] flex flex-col items-center justify-center gap-2 transition-all duration-300 bg-card border',
            'active:scale-95 shadow-sm',
            activeSection === cat.id
              ? 'border-primary/50 ring-2 ring-primary/20'
              : 'hover:bg-accent/50'
          )}
        >
          <div
            className={cn(
              'p-4 rounded-[20px] transition-colors',
              activeSection === cat.id ? `${cat.activeBgColor} text-white` : `${cat.bgColor} ${cat.color}`
            )}
          >
            <cat.icon />
          </div>
          <span className="text-xs font-bold text-foreground/80">{cat.label}</span>
        </button>
      ))}
    </div>
  );
};
