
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
  ShoppingCart,
} from 'lucide-react';
import { Button } from '../ui/button';

interface SyllabusItemProps {
  unit: SyllabusUnit;
  onContentSelect: (
    topic: Topic,
    mode: 'video' | 'theory' | 'short' | 'revision'
  ) => void;
  purchasedNotes: string[];
  onNotePurchase: (note: { topic: Topic; type: 'short' | 'revision' }) => void;
}

export const SyllabusItem: React.FC<SyllabusItemProps> = ({
  unit,
  onContentSelect,
  purchasedNotes,
  onNotePurchase,
}) => {
  return (
    <AccordionItem
      value={`unit-${unit.id}`}
      className="bg-card/80 backdrop-blur-sm rounded-[30px] shadow-sm border-none overflow-hidden"
    >
      <AccordionTrigger className="p-6 text-left hover:no-underline transition-all duration-400 ease-jelly hover:bg-accent/50 active:scale-[0.97]">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg bg-muted text-muted-foreground flex-shrink-0">
            {unit.id}
          </div>
          <h3 className="font-bold text-foreground font-headline">{unit.title}</h3>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="p-4 pt-0 space-y-6">
          {unit.topics?.map((topic, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex items-center gap-2 px-2">
                <div className="w-1.5 h-6 bg-primary rounded-full" />
                <span className="text-sm font-black text-foreground">
                  {topic.id} - {topic.title}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {topic.video && (
                  <button
                    onClick={() => onContentSelect(topic, 'video')}
                    className="p-4 rounded-2xl flex items-center justify-between transition-all duration-200 ease-in-out text-left col-span-2 bg-muted/50 border hover:bg-rose-500/10 active:scale-95"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-500/10 text-rose-500">
                        <Video size={16} />
                      </div>
                      <span className="font-bold text-xs text-foreground">
                        පාඩම නැරඹීමට (Video)
                      </span>
                    </div>
                    <ChevronRight size={14} className="text-muted-foreground" />
                  </button>
                )}

                {topic.pdf && (
                  <button
                    onClick={() => onContentSelect(topic, 'theory')}
                    className="p-4 rounded-2xl flex flex-col gap-2 items-start transition-all duration-200 ease-in-out text-left bg-emerald-50/50 dark:bg-emerald-500/10 border hover:bg-emerald-500/10 active:scale-95"
                  >
                    <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                      <FileText size={16} />
                    </div>
                    <span className="font-bold text-[10px] uppercase text-foreground/80">
                      Theory Note
                    </span>
                  </button>
                )}

                {topic.shortNote && (() => {
                  const isPaid = topic.shortNoteStatus === 'Paid';
                  const isPurchased = purchasedNotes.includes(`${topic.id}-short`);
                  const canAccess = !isPaid || isPurchased;

                  if (canAccess) {
                    return (
                      <button
                        onClick={() => onContentSelect(topic, 'short')}
                        className="p-4 rounded-2xl flex flex-col gap-2 items-start transition-all duration-200 ease-in-out text-left bg-sky-50/50 dark:bg-sky-500/10 border hover:bg-sky-500/10 w-full active:scale-95"
                      >
                        <div className="flex items-center justify-between w-full">
                           <div className="p-2 rounded-lg bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400">
                              <Zap size={16} />
                           </div>
                           {isPurchased && <span className="text-[10px] font-bold px-2 py-1 rounded-md bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300">PURCHASED</span>}
                        </div>
                        <span className="font-bold text-[10px] uppercase text-foreground/80">
                          Short Note
                        </span>
                      </button>
                    )
                  } else {
                    return (
                      <Button
                        onClick={() => onNotePurchase({ topic, type: 'short' })}
                        className="bg-sky-600 hover:bg-sky-700 rounded-2xl h-auto font-bold px-4 py-3 text-xs w-full justify-between flex flex-col items-start text-left gap-2"
                      >
                        <div>
                          <div className="p-2 rounded-lg bg-white/20 text-white inline-block mb-1">
                            <Zap size={16} />
                          </div>
                          <div className="font-bold text-[10px] uppercase">Short Note</div>
                        </div>
                        <div className="flex items-center gap-2 text-white/80">
                          <ShoppingCart size={14} /> Buy for LKR {topic.shortNotePrice}
                        </div>
                      </Button>
                    )
                  }
                })()}
                
                {topic.revisionNote && (() => {
                  const isPaid = topic.revisionNoteStatus === 'Paid';
                  const isPurchased = purchasedNotes.includes(`${topic.id}-revision`);
                  const canAccess = !isPaid || isPurchased;
                  
                  if (canAccess) {
                    return (
                      <button
                        onClick={() => onContentSelect(topic, 'revision')}
                        className="p-4 rounded-2xl flex flex-col gap-2 items-start transition-all duration-200 ease-in-out text-left bg-purple-50/50 dark:bg-purple-500/10 border hover:bg-purple-500/10 w-full active:scale-95"
                      >
                        <div className="flex items-center justify-between w-full">
                           <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400">
                              <RefreshCw size={16} />
                           </div>
                           {isPurchased && <span className="text-[10px] font-bold px-2 py-1 rounded-md bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">PURCHASED</span>}
                        </div>
                        <span className="font-bold text-[10px] uppercase text-foreground/80">
                          Revision Note
                        </span>
                      </button>
                    )
                  } else {
                    return (
                       <Button
                        onClick={() => onNotePurchase({ topic, type: 'revision' })}
                        className="bg-purple-600 hover:bg-purple-700 rounded-2xl h-auto font-bold px-4 py-3 text-xs w-full justify-between flex flex-col items-start text-left gap-2"
                      >
                        <div>
                          <div className="p-2 rounded-lg bg-white/20 text-white inline-block mb-1">
                            <RefreshCw size={16} />
                          </div>
                          <div className="font-bold text-[10px] uppercase">Revision Note</div>
                        </div>
                        <div className="flex items-center gap-2 text-white/80">
                          <ShoppingCart size={14} /> Buy for LKR {topic.revisionNotePrice}
                        </div>
                      </Button>
                    )
                  }
                })()}

              </div>
            </div>
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
