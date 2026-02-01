"use client";

import React from 'react';
import { Accordion } from '@/components/ui/accordion';
import type { Topic, SyllabusUnit } from '@/lib/types';
import { SyllabusItem } from './syllabus-item';

interface SyllabusListProps {
  units: SyllabusUnit[];
  onContentSelect: (
    topic: Topic,
    mode: 'video' | 'theory' | 'short' | 'revision'
  ) => void;
  purchasedNotes: string[];
  onNotePurchase: (note: { topic: Topic; type: 'short' | 'revision' }) => void;
}

export const SyllabusList: React.FC<SyllabusListProps> = ({
  units,
  onContentSelect,
  purchasedNotes,
  onNotePurchase,
}) => {
  return (
    <Accordion type="single" collapsible className="w-full space-y-4">
      {units.map((unit) => (
        <SyllabusItem
          key={unit.id}
          unit={unit}
          onContentSelect={onContentSelect}
          purchasedNotes={purchasedNotes}
          onNotePurchase={onNotePurchase}
        />
      ))}
    </Accordion>
  );
};
