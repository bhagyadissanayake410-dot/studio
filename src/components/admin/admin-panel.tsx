"use client";

import React, { useState } from 'react';
import { Database, X, Image as ImageIcon } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SyllabusEditor } from './syllabus-editor';
import { TestEditor } from './test-editor';
import { ImageEditor } from './image-editor';

interface AdminPanelProps {
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('syllabus');

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-xl bg-card rounded-[40px] overflow-hidden shadow-2xl flex flex-col max-h-[90vh] p-0 gap-0 border-none">
        <DialogHeader className="p-6 bg-[#0f172a] text-white flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-3">
            <Database className="text-sky-400" />
            <DialogTitle className="font-bold font-headline text-white">
              System Admin
            </DialogTitle>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
          >
            <X size={20} />
          </button>
        </DialogHeader>

        <Tabs
          defaultValue="syllabus"
          onValueChange={setActiveTab}
          className="flex flex-col flex-grow overflow-hidden"
        >
          <div className="px-6 pt-6 flex-shrink-0">
            <TabsList className="grid w-full grid-cols-3 bg-muted rounded-2xl h-auto p-2">
              <TabsTrigger
                value="syllabus"
                className="py-3 text-sm font-bold rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-sm data-[state=active]:text-primary"
              >
                Syllabus
              </TabsTrigger>
              <TabsTrigger
                value="tests"
                className="py-3 text-sm font-bold rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-sm data-[state=active]:text-primary"
              >
                Tests
              </TabsTrigger>
              <TabsTrigger
                value="carousel"
                className="py-3 text-sm font-bold rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-sm data-[state=active]:text-primary"
              >
                Carousel
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-grow overflow-y-auto">
            <TabsContent value="syllabus" className="mt-0 p-6">
              <SyllabusEditor />
            </TabsContent>
            <TabsContent value="tests" className="mt-0 p-6">
              <TestEditor />
            </TabsContent>
            <TabsContent value="carousel" className="mt-0 p-6">
              <ImageEditor />
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
