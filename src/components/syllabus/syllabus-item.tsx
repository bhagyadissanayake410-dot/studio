"use client";

import React from 'react';
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { Topic, SyllabusUnit } from '@/lib/types';
import {
  Video,
  FileText,
  Zap,
  RefreshCw,
  ChevronRight,
} from 'lucide-react';

interface SyllabusItemProps {
  unit: SyllabusUnit;
  onContentSelect: (
    topic: Topic,
    mode: 'video' | 'theory' | 'short' | 'revision'
  ) => void;
}

const resourceButtons = [
    {
        key: 'video',
        label: 'පාඩම නැරඹීමට (Video)',
        icon: Video,
        style: 'col-span-2 bg-slate-50 border hover:bg-rose-50',
        iconStyle: 'bg-rose-100 text-rose-500',
    },
    {
        key: 'pdf',
        label: 'Theory Note',
        icon: FileText,
        style: 'bg-emerald-50/50 border hover:bg-emerald-50 flex-col gap-2 items-start',
        iconStyle: 'bg-emerald-100 text-emerald-600',
    },
    {
        key: 'shortNote',
        label: 'Short Note',
        icon: Zap,
        style: 'bg-sky-50/50 border hover:bg-sky-50 flex-col gap-2 items-start',
        iconStyle: 'bg-sky-100 text-sky-600',
    },
    {
        key: 'revisionNote',
        label: 'Revision Note',
        icon: RefreshCw,
        style: 'bg-purple-50/50 border hover:bg-purple-50 flex-col gap-2 items-start',
        iconStyle: 'bg-purple-100 text-purple-600',
    }
]

export const SyllabusItem: React.FC<SyllabusItemProps> = ({
  unit,
  onContentSelect,
}) => {
  return (
    <AccordionItem
      value={`unit-${unit.id}`}
      className="bg-white/80 backdrop-blur-sm rounded-[30px] shadow-sm border border-slate-100 overflow-hidden"
    >
      <AccordionTrigger className="p-6 text-left hover:no-underline">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg bg-slate-100 text-slate-500 flex-shrink-0">
            {unit.id}
          </div>
          <h3 className="font-bold text-[#0f172a] font-headline">{unit.title}</h3>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="p-4 pt-0 space-y-6">
          {unit.topics?.map((topic, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex items-center gap-2 px-2">
                <div className="w-1.5 h-6 bg-sky-500 rounded-full" />
                <span className="text-sm font-black text-slate-800">
                  {topic.id} - {topic.title}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {resourceButtons.map(btn => {
                    const resourceLink = topic[btn.key as keyof Topic];
                    if (!resourceLink) return null;

                    return (
                        <button
                            key={btn.key}
                            onClick={() => onContentSelect(topic, btn.key as any)}
                            className={`p-4 rounded-2xl flex items-center justify-between transition-colors text-left ${btn.style}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${btn.iconStyle}`}>
                                    <btn.icon size={16}/>
                                </div>
                                <span className={`font-bold ${btn.key === 'video' ? 'text-xs' : 'text-[10px] uppercase'}`}>
                                    {btn.label}
                                </span>
                            </div>
                            {btn.key === 'video' && <ChevronRight size={14} className="text-slate-300" />}
                        </button>
                    );
                })}
              </div>
            </div>
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
