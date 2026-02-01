"use client";

import React from 'react';
import type { Test } from '@/lib/types';
import { TestItem } from './test-item';

interface TestListProps {
  tests: Test[];
}

export const TestList: React.FC<TestListProps> = ({ tests }) => {
  return (
    <div className="space-y-4">
      {tests.map((test) => (
        <TestItem key={test.id} test={test} />
      ))}
    </div>
  );
};
