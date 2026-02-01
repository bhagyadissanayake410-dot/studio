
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
      color: 'bg-sky-600',
    },
    { id: 'videos', label: 'වීඩියෝ', icon: Clapperboard, color: 'bg-rose-500' },
    { id: 'tests', label: 'පරීක්ෂණ', icon: ClipboardCheck, color: 'bg-amber-500' },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 w-full">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSectionChange(cat.id as 'syllabus' | 'videos' | 'tests')}
          className={cn(
            'p-4 rounded-[28px] flex flex-col items-center justify-center gap-2 transition-all duration-300 backdrop-blur-md bg-white/20 border border-white/30',
            'active:scale-95',
            activeSection === cat.id
              ? 'ring-2 ring-white/70 bg-white/30'
              : 'hover:bg-white/30'
          )}
        >
          <div
            className={cn(
              'text-white p-4 rounded-[20px] shadow-lg',
              cat.color
            )}
          >
            <cat.icon />
          </div>
          <span className="text-xs font-bold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]">{cat.label}</span>
        </button>
      ))}
    </div>
  );
};
