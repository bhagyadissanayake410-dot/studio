'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  ChevronLeft,
  Bot,
  User,
  Send,
  Loader2,
  Sparkles,
} from 'lucide-react';
import {
  askAIBuddy,
  type Message,
  type AIBuddyOutput,
} from '@/ai/flows/ai-buddy-flow';
import { cn } from '@/lib/utils';
import { Watermark } from '@/components/layout/watermark';

const logoUrl =
  'https://raw.githubusercontent.com/skeducation/logo/main/logo.png';

export function AIBuddyClient() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content:
        'Hello! I am EconBuddy. How can I help you with your economics studies today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }

    const lastMessage = messages[messages.length - 1];
    if (
      lastMessage?.role === 'model' &&
      lastMessage.audio &&
      audioRef.current
    ) {
      if (audioRef.current.src !== lastMessage.audio) {
        audioRef.current.src = lastMessage.audio;
        audioRef.current
          .play()
          .catch((e) => console.error('Audio playback failed', e));
      }
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];

    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response: AIBuddyOutput = await askAIBuddy(newMessages);
      const botMessage: Message = {
        role: 'model',
        content: response.text,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('AI Buddy Error:', error);
      const errorMessage: Message = {
        role: 'model',
        content:
          'Sorry, something went wrong. I am unable to respond at the moment.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Watermark />
      <header className="bg-card p-4 shadow-sm sticky top-0 z-10 flex items-center border-b">
        <Button asChild variant="ghost" size="icon">
          <Link href="/">
            <ChevronLeft />
          </Link>
        </Button>
        <div className="flex items-center gap-3 mx-auto">
          <Sparkles className="text-primary" />
          <h1 className="text-lg font-bold font-headline">AI Buddy</h1>
        </div>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 flex flex-col p-0 overflow-hidden">
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="p-6 space-y-8">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  'flex items-start gap-4',
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {message.role === 'model' && (
                  <Avatar className="w-8 h-8 border-2 border-primary/20">
                    <AvatarImage src={logoUrl} alt="EconBuddy" />
                    <AvatarFallback>
                      <Bot />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-md p-4 rounded-[25px] text-sm font-medium shadow-sm',
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-lg'
                      : 'bg-card text-card-foreground rounded-bl-lg border'
                  )}
                >
                  <p>{message.content}</p>
                </div>
                {message.role === 'user' && (
                  <Avatar className="w-8 h-8 border-2">
                    <AvatarFallback>
                      <User />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-4 justify-start">
                <Avatar className="w-8 h-8 border-2 border-primary/20">
                  <AvatarImage src={logoUrl} alt="EconBuddy" />
                  <AvatarFallback>
                    <Bot />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-card text-card-foreground p-4 rounded-[25px] rounded-bl-lg border shadow-sm flex items-center space-x-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm font-medium text-muted-foreground">
                    EconBuddy is thinking...
                  </span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 border-t bg-background/80 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="flex items-center gap-4">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about economics..."
              className="flex-1 h-12 bg-card rounded-full px-6 text-base"
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              className="w-12 h-12 rounded-full"
              disabled={isLoading || !input.trim()}
            >
              {isLoading ? <Loader2 className="animate-spin" /> : <Send />}
            </Button>
          </form>
        </div>
      </main>
      <audio ref={audioRef} className="hidden" />
    </div>
  );
}
