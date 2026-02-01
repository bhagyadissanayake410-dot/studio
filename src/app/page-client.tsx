
"use client";

import React, { useState } from 'react';
import { useData } from '@/hooks/use-data';
import type { Topic, SyllabusUnit, Test } from '@/lib/types';
import { AppHeader } from '@/components/layout/app-header';
import { Watermark } from '@/components/layout/watermark';
import { CategorySwitcher } from '@/components/category-switcher';
import { SyllabusList } from '@/components/syllabus/syllabus-list';
import { TestList } from '@/components/tests/test-list';
import { VideoList } from '@/components/videos/video-list';
import { BottomNav } from '@/components/layout/bottom-nav';
import { AdminLoginModal } from '@/components/admin/admin-login-modal';
import { AdminPanel } from '@/components/admin/admin-panel';
import { ContentViewer } from '@/components/content-viewer';
import { Skeleton } from '@/components/ui/skeleton';
import { PaymentModal } from '@/components/payment/payment-modal';
import { HeroCarousel } from '@/components/hero-carousel';

type ActiveContent = Topic & {
  mode: 'video' | 'theory' | 'short' | 'revision';
};

export function PageClient() {
  const { units, tests, loading: dataLoading, ...dataActions } = useData();
  const [activeSection, setActiveSection] = useState<'syllabus' | 'videos' | 'tests'>(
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

  const filteredUnits = units.filter((i) => i.title?.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredTests = tests.filter((i) => i.title?.toLowerCase().includes(searchTerm.toLowerCase()));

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
    } else if (itemToPurchase?.type === 'note') {
        setPurchasedNotes(prev => [...prev, itemId as string]);
    }
    setItemToPurchase(null);
  };

  return (
    <div className="min-h-screen pb-28 font-sans relative overflow-x-hidden">
      <Watermark />

      <AppHeader
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
        onAdminClick={() => setShowAdminLogin(true)}
      />

      <div className="px-6 -mt-20 relative z-20">
        <div className="relative rounded-[32px] overflow-hidden shadow-lg">
            <HeroCarousel />
            <div className="absolute inset-0 flex items-center justify-center p-4">
                <CategorySwitcher
                    activeSection={activeSection}
                    onSectionChange={setActiveSection}
                />
            </div>
        </div>
      </div>

      <main className="px-6 mt-8 space-y-4 relative z-10">
        {dataLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-24 w-full rounded-[30px]" />
            <Skeleton className="h-24 w-full rounded-[30px]" />
            <Skeleton className="h-24 w-full rounded-[30px]" />
          </div>
        ) : activeSection === 'syllabus' ? (
          <SyllabusList
            units={filteredUnits}
            onContentSelect={handleContentSelect}
            purchasedNotes={purchasedNotes}
            onNotePurchase={handleNotePurchase}
          />
        ) : activeSection === 'videos' ? (
          <VideoList 
            units={units}
            searchTerm={searchTerm}
            onContentSelect={handleContentSelect} 
          />
        ) : (
          <TestList
            tests={filteredTests}
            purchasedTestIds={purchasedTests}
            onPurchase={handleTestPurchase}
          />
        )}
      </main>

      <BottomNav
        activeSection={activeSection}
        onSectionChange={setActiveSection}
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
            item={{
                id: itemToPurchase.id, 
                title: itemToPurchase.title, 
                price: itemToPurchase.price,
                type: itemToPurchase.type
            }}
            onClose={() => setItemToPurchase(null)}
            onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}
