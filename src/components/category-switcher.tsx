"use client";

import React from 'react';
import { BookOpen, PlayCircle, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CategorySwitcherProps {
  activeSection: 'syllabus' | 'tests';
  onSectionChange: (section: 'syllabus' | 'tests') => void;
}

export const CategorySwitcher: React.FC<CategorySwitcherProps> = ({
  activeSection,
  onSectionChange,
}) => {
  const categories = [
    {
      id: 'syllabus',
      label: 'න්‍යාය',
      icon: BookOpen,
      color: 'bg-[#0f172a]',
    },
    { id: 'notes', label: 'සටහන්', icon: PlayCircle, color: 'bg-sky-500', disabled: true },
    { id: 'tests', label: 'පරීක්ෂණ', icon: Trophy, color: 'bg-blue-600' },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => !cat.disabled && onSectionChange(cat.id as 'syllabus' | 'tests')}
          disabled={cat.disabled}
          className={cn(
            'p-5 rounded-[32px] shadow-xl flex flex-col items-center gap-2 transition-all duration-300',
            activeSection === cat.id
              ? 'bg-white'
              : 'bg-slate-50 opacity-60',
            cat.disabled && 'opacity-40 cursor-not-allowed'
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
