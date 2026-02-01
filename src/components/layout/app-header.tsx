"use client";

import React from 'react';
import { Search, Settings } from 'lucide-react';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { ThemeSwitcher } from '../theme-switcher';

interface AppHeaderProps {
  searchTerm: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAdminClick: () => void;
}

const logoUrl = 'https://raw.githubusercontent.com/skeducation/logo/main/logo.png';

export const AppHeader: React.FC<AppHeaderProps> = ({
  searchTerm,
  onSearchChange,
  onAdminClick,
}) => {
  return (
    <header className="bg-[#0f172a] pt-12 pb-24 px-6 rounded-b-[40px] relative z-10">
      <div className="flex justify-between items-center mb-8 text-white">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl overflow-hidden bg-white/10 p-1.5 border border-white/20">
            <Image
              src={logoUrl}
              alt="SK Logo"
              width={40}
              height={40}
              className="w-full h-full object-cover rounded-md"
            />
          </div>
          <div>
            <h2 className="text-sky-400 font-bold text-[10px] tracking-widest uppercase">
              S K Education
            </h2>
            <h1 className="text-xl font-black font-headline">Econ 2026</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <button
            onClick={onAdminClick}
            className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10 active:scale-90 transition-transform"
            >
            <Settings className="text-sky-300" size={20} />
            </button>
        </div>
      </div>
      <div className="relative">
        <Search
          className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          size={18}
        />
        <Input
          type="text"
          placeholder="පාඩම් සොයන්න..."
          value={searchTerm}
          onChange={onSearchChange}
          className="w-full bg-white dark:bg-card h-14 pl-14 pr-6 rounded-2xl shadow-xl outline-none font-medium border-transparent focus-visible:ring-2 focus-visible:ring-sky-500"
        />
      </div>
    </header>
  );
};
