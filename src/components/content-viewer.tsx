"use client";

import React from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { X, FileText, Zap, RefreshCw } from 'lucide-react';
import type { Topic } from '@/lib/types';

type ActiveContent = Topic & {
  mode: 'video' | 'theory' | 'short' | 'revision';
};

interface ContentViewerProps {
  content: ActiveContent;
  onClose: () => void;
}

export const ContentViewer: React.FC<ContentViewerProps> = ({
  content,
  onClose,
}) => {
  const getUrl = () => {
    switch (content.mode) {
      case 'theory':
        return content.pdf;
      case 'short':
        return content.shortNote;
      case 'revision':
        return content.revisionNote;
      default:
        return '';
    }
  };

  const Icon = {
    theory: FileText,
    short: Zap,
    revision: RefreshCw,
  }[content.mode as 'theory' | 'short' | 'revision'];

  const colors = {
    theory: {
        bg: 'bg-emerald-50 dark:bg-emerald-500/10',
        text: 'text-emerald-500 dark:text-emerald-400',
        button: 'bg-emerald-500 hover:bg-emerald-600',
    },
    short: {
        bg: 'bg-sky-50 dark:bg-sky-500/10',
        text: 'text-sky-500 dark:text-sky-400',
        button: 'bg-sky-500 hover:bg-sky-600',
    },
    revision: {
        bg: 'bg-purple-50 dark:bg-purple-500/10',
        text: 'text-purple-500 dark:text-purple-400',
        button: 'bg-purple-500 hover:bg-purple-600',
    },
  };

  const theme = content.mode !== 'video' ? colors[content.mode] : null;


  return (
    <Sheet open={true} onOpenChange={onClose}>
      <SheetContent
        side="bottom"
        className="h-[80vh] bg-card rounded-t-[40px] p-8 flex flex-col shadow-[0_-20px_50px_rgba(0,0,0,0.1)] border-none"
      >
        <div className="flex justify-between items-center mb-6 border-b pb-6 flex-shrink-0">
          <div>
            <SheetTitle className="text-xl font-black font-headline">
              {content.title}
            </SheetTitle>
            <SheetDescription className="text-[10px] font-bold text-primary uppercase mt-1">
              {content.mode}
            </SheetDescription>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-muted rounded-full hover:bg-accent transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {content.mode === 'video' ? (
            <div className="aspect-video rounded-3xl overflow-hidden bg-black shadow-xl">
              <iframe
                src={
                  content.video.includes('youtube.com/watch?v=')
                    ? content.video.replace('watch?v=', 'embed/')
                    : content.video
                }
                className="w-full h-full"
                allowFullScreen
                title="Video Player"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full space-y-6 text-center">
              {Icon && theme && (
                 <div className={`p-8 rounded-[40px] ${theme.bg} ${theme.text}`}>
                    <Icon size={64}/>
                 </div>
              )}
              <h3 className="text-2xl font-bold font-headline">Download Your Note</h3>
              <p className="text-muted-foreground max-w-sm">Click the button below to open and download the PDF file for this topic.</p>
              {theme && (
                <a
                    href={getUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full max-w-sm py-6 rounded-[25px] text-center font-black text-white shadow-lg transition-colors ${theme.button}`}
                >
                    Open PDF
                </a>
              )}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
