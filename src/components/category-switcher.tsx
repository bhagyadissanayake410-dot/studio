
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
    <div className="grid grid-cols-3 gap-4">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSectionChange(cat.id as 'syllabus' | 'videos' | 'tests')}
          className={cn(
            'p-5 rounded-[32px] flex flex-col items-center gap-2 transition-all duration-300 bg-background',
            'active:scale-95',
            activeSection === cat.id
              ? 'shadow-[5px_5px_10px_hsl(var(--border)),_-5px_-5px_10px_hsl(var(--card))]'
              : 'shadow-[inset_4px_4px_8px_hsl(var(--border)),_inset_-4px_-4px_8px_hsl(var(--card))] opacity-80'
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
          <span className="text-xs font-bold text-slate-700">{cat.label}</span>
        </button>
      ))}
    </div>
  );
};
