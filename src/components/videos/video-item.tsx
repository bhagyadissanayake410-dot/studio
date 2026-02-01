
"use client";
import React from 'react';
import { PlayCircle, ChevronRight } from 'lucide-react';
import type { Topic } from '@/lib/types';
import { Card } from '@/components/ui/card';

interface VideoItemProps {
  topic: Topic;
  unitTitle: string;
  onSelect: (topic: Topic) => void;
}

export const VideoItem: React.FC<VideoItemProps> = ({ topic, unitTitle, onSelect }) => {
  return (
    <Card
      onClick={() => onSelect(topic)}
      className="bg-card/80 backdrop-blur-sm rounded-[30px] shadow-sm border-none overflow-hidden transition-all duration-400 ease-jelly cursor-pointer hover:border-rose-500/20 hover:bg-card active:scale-[0.97]"
    >
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-rose-50 text-rose-500 flex-shrink-0">
            <PlayCircle size={20} />
          </div>
          <div>
            <h3 className="font-bold text-[#0f172a] font-headline">
              {topic.title}
            </h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase">
              {unitTitle}
            </p>
          </div>
        </div>
        <ChevronRight size={20} className="text-slate-300" />
      </div>
    </Card>
  );
};
