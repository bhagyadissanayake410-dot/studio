
"use client";

import React from 'react';
import { Trophy, ChevronRight, ShoppingCart } from 'lucide-react';
import type { Test } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface TestItemProps {
  test: Test;
  isPurchased: boolean;
  onPurchase: (test: Test) => void;
}

export const TestItem: React.FC<TestItemProps> = ({
  test,
  isPurchased,
  onPurchase,
}) => {
  const isFree = test.status === 'Free';
  const canAccess = isFree || isPurchased;

  const handleCardClick = () => {
    if (canAccess && test.link) {
      window.open(test.link, '_blank');
    }
  };

  return (
    <Card
      onClick={handleCardClick}
      className={`bg-card/80 backdrop-blur-sm rounded-[30px] shadow-sm border-none overflow-hidden transition-all duration-400 ease-jelly ${
        canAccess ? 'cursor-pointer hover:border-primary/20 hover:bg-card active:scale-[0.97]' : ''
      }`}
    >
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-50 text-blue-600 flex-shrink-0">
            <Trophy size={20} />
          </div>
          <div>
            <h3 className="font-bold text-[#0f172a] font-headline">
              {test.title}
            </h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase">
              {test.sub}
            </p>
          </div>
        </div>
        {canAccess ? (
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold px-2 py-1 rounded-md ${
                isFree
                  ? 'bg-green-100 text-green-700'
                  : 'bg-sky-100 text-sky-700'
              }`}
            >
              {isFree ? 'Free' : 'Purchased'}
            </span>
            <ChevronRight size={20} className="text-slate-300" />
          </div>
        ) : (
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onPurchase(test);
            }}
            className="bg-blue-600 hover:bg-blue-700 rounded-xl h-auto font-bold px-4 py-3 text-xs shrink-0"
          >
            <ShoppingCart size={14} className="mr-2" />
            Buy for LKR {test.price}
          </Button>
        )}
      </div>
    </Card>
  );
};
