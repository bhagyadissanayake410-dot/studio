"use client";

import React from 'react';
import type { Test } from '@/lib/types';
import { TestItem } from './test-item';

interface TestListProps {
  tests: Test[];
  purchasedTestIds: number[];
  onPurchase: (test: Test) => void;
}

export const TestList: React.FC<TestListProps> = ({
  tests,
  purchasedTestIds,
  onPurchase,
}) => {
  return (
    <div className="space-y-4">
      {tests.map((test) => (
        <TestItem
          key={test.id}
          test={test}
          isPurchased={purchasedTestIds.includes(test.id)}
          onPurchase={onPurchase}
        />
      ))}
    </div>
  );
};
