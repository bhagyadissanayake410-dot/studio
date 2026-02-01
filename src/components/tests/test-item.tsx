"use client";

import React from 'react';
import { Trophy, ChevronRight } from 'lucide-react';
import type { Test } from '@/lib/types';
import {
  Card
} from "@/components/ui/card"


interface TestItemProps {
  test: Test;
}

export const TestItem: React.FC<TestItemProps> = ({ test }) => {
  const handleTestClick = () => {
    if (test.link) {
      window.open(test.link, '_blank');
    }
  };

  return (
    <Card
      onClick={handleTestClick}
      className="bg-white/80 backdrop-blur-sm rounded-[30px] shadow-sm border border-slate-100 overflow-hidden cursor-pointer hover:border-primary/20 hover:bg-white transition-colors"
    >
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-50 text-blue-600 flex-shrink-0">
            <Trophy size={20} />
          </div>
          <div>
            <h3 className="font-bold text-[#0f172a] font-headline">{test.title}</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase">
              {test.sub}
            </p>
          </div>
        </div>
        <ChevronRight size={20} className="text-slate-300" />
      </div>
    </Card>
  );
};
