"use client";

import React, { useState } from 'react';
import { useData } from '@/hooks/use-data';
import type { Topic, SyllabusUnit, Test } from '@/lib/types';
import { AppHeader } from '@/components/layout/app-header';
import { Watermark } from '@/components/layout/watermark';
import { CategorySwitcher } from '@/components/category-switcher';
import { SyllabusList } from '@/components/syllabus/syllabus-list';
import { TestList } from '@/components/tests/test-list';
import { BottomNav } from '@/components/layout/bottom-nav';
import { AdminLoginModal } from '@/components/admin/admin-login-modal';
import { AdminPanel } from '@/components/admin/admin-panel';
import { ContentViewer } from '@/components/content-viewer';
import { Skeleton } from '@/components/ui/skeleton';
import { PaymentModal } from '@/components/payment/payment-modal';

type ActiveContent = Topic & {
  mode: 'video' | 'theory' | 'short' | 'revision';
};

export function PageClient() {
  const { units, tests, loading: dataLoading, ...dataActions } = useData();
  const [activeSection, setActiveSection] = useState<'syllabus' | 'tests'>(
    'syllabus'
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [activeContent, setActiveContent] = useState<ActiveContent | null>(
    null
  );
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [purchasedTests, setPurchasedTests] = useState<number[]>([]);
  const [purchasedNotes, setPurchasedNotes] = useState<string[]>([]);

  const [itemToPurchase, setItemToPurchase] = useState<{ id: string | number; title: string; price: number; type: 'test' | 'note' } | null>(null);

  const filteredItems = (
    activeSection === 'syllabus' ? units : tests
  ).filter((i) => i.title?.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleAdminLoginSuccess = () => {
    setShowAdminLogin(false);
    setShowAdmin(true);
  };
  
  const handleContentSelect = (topic: Topic, mode: ActiveContent['mode']) => {
    setActiveContent({ ...topic, mode });
  };

  const handleTestPurchase = (test: Test) => {
    if(test.price && test.status === 'Paid') {
      setItemToPurchase({ id: test.id, title: test.title, price: test.price, type: 'test' });
    }
  };

  const handleNotePurchase = (note: { topic: Topic; type: 'short' | 'revision' }) => {
    const price = note.type === 'short' ? note.topic.shortNotePrice : note.topic.revisionNotePrice;
    if (price) {
        setItemToPurchase({
            id: `${note.topic.id}-${note.type}`,
            title: `${note.topic.title} - ${note.type === 'short' ? 'Short Note' : 'Revision Note'}`,
            price: price,
            type: 'note'
        });
    }
  };

  const handlePaymentSuccess = (itemId: string | number) => {
    if (itemToPurchase?.type === 'test') {
        setPurchasedTests(prev => [...prev, itemId as number]);
        const test = tests.find(t => t.id === itemId);
        if (test?.link) {
            window.open(test.link, '_blank');
        }
    } else if (itemToPurchase?.type === 'note') {
        setPurchasedNotes(prev => [...prev, itemId as string]);
        const [topicId, noteType] = (itemId as string).split('-');
        const unit = units.find(u => u.topics.some(t => t.id === topicId));
        const topic = unit?.topics.find(t => t.id === topicId);
        if (topic) {
            const url = noteType === 'short' ? topic.shortNote : topic.revisionNote;
            if (url) {
                if (noteType === 'short') {
                    setActiveContent({ ...topic, mode: 'short' });
                } else {
                    setActiveContent({ ...topic, mode: 'revision' });
                }
            }
        }
    }
    setItemToPurchase(null);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-28 font-sans relative overflow-x-hidden">
      <Watermark />

      <AppHeader
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
        onAdminClick={() => setShowAdminLogin(true)}
      />

      <div className="px-6 -mt-10 relative z-20">
        <CategorySwitcher
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
      </div>

      <main className="px-6 mt-12 space-y-4 relative z-10">
        {dataLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-24 w-full rounded-[30px]" />
            <Skeleton className="h-24 w-full rounded-[30px]" />
            <Skeleton className="h-24 w-full rounded-[30px]" />
          </div>
        ) : activeSection === 'syllabus' ? (
          <SyllabusList
            units={filteredItems as SyllabusUnit[]}
            onContentSelect={handleContentSelect}
            purchasedNotes={purchasedNotes}
            onNotePurchase={handleNotePurchase}
          />
        ) : (
          <TestList
            tests={filteredItems as Test[]}
            purchasedTestIds={purchasedTests}
            onPurchase={handleTestPurchase}
          />
        )}
      </main>

      <BottomNav
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onAdminClick={() => setShowAdminLogin(true)}
      />

      {showAdminLogin && (
        <AdminLoginModal
          onLogin={handleAdminLoginSuccess}
          onClose={() => setShowAdminLogin(false)}
        />
      )}
      
      {showAdmin && <AdminPanel onClose={() => setShowAdmin(false)} />}

      {activeContent && (
        <ContentViewer
          content={activeContent}
          onClose={() => setActiveContent(null)}
        />
      )}

      {itemToPurchase && (
        <PaymentModal 
            item={{id: itemToPurchase.id, title: itemToPurchase.title, price: itemToPurchase.price}}
            onClose={() => setItemToPurchase(null)}
            onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}
