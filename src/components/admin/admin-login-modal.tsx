"use client";

import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface AdminLoginProps {
  onLogin: () => void;
  onClose: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginProps> = ({
  onLogin,
  onClose,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'sk@2026') {
      onLogin();
    } else {
      setError('Invalid Username or Password');
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-sm bg-white rounded-[35px] overflow-hidden shadow-2xl p-8 border-none">
        <DialogHeader className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mb-4">
            <Lock className="text-sky-600" size={28} />
          </div>
          <DialogTitle className="text-2xl font-black text-[#0f172a] font-headline">
            Admin Login
          </DialogTitle>
          <DialogDescription className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">
            Authorized Access Only
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-4 h-auto bg-slate-100 rounded-2xl outline-none font-bold text-slate-700 border-transparent focus-visible:ring-sky-500"
            required
            autoComplete="username"
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 h-auto bg-slate-100 rounded-2xl outline-none font-bold text-slate-700 border-transparent focus-visible:ring-sky-500"
            required
            autoComplete="current-password"
          />
          {error && (
            <p className="text-rose-500 text-xs font-bold text-center">
              {error}
            </p>
          )}
          <Button
            type="submit"
            className="w-full py-4 h-auto bg-[#0f172a] text-white rounded-2xl font-black shadow-xl hover:bg-slate-800 transition-colors text-base"
          >
            Login Now
          </Button>
          <Button
            type="button"
            onClick={onClose}
            variant="link"
            className="w-full text-slate-400 text-xs font-bold uppercase py-2"
          >
            Cancel
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
