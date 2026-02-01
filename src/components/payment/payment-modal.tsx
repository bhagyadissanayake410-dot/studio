"use client";

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CreditCard, Loader2 } from 'lucide-react';

interface PaymentModalProps {
  item: { id: string | number; title: string; price: number };
  onPaymentSuccess: (itemId: string | number) => void;
  onClose: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  item,
  onPaymentSuccess,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    onPaymentSuccess(item.id);
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-sm bg-white rounded-[35px] overflow-hidden shadow-2xl p-8 border-none">
        <DialogHeader className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CreditCard className="text-green-600" size={28} />
          </div>
          <DialogTitle className="text-2xl font-black text-[#0f172a] font-headline">
            Secure Payment
          </DialogTitle>
          <DialogDescription className="text-slate-400 text-sm font-bold mt-1">
            Complete your purchase for "{item.title}"
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 my-8">
          <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
            <span className="font-bold text-slate-600">Total Amount</span>
            <span className="text-2xl font-black text-[#0f172a]">
              LKR {item.price}.00
            </span>
          </div>
          <Input
            placeholder="Card Number"
            className="w-full p-4 h-auto bg-slate-100 rounded-2xl outline-none font-bold text-slate-700 border-transparent focus-visible:ring-sky-500"
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              placeholder="MM/YY"
              className="w-full p-4 h-auto bg-slate-100 rounded-2xl outline-none font-bold text-slate-700 border-transparent focus-visible:ring-sky-500"
            />
            <Input
              placeholder="CVC"
              className="w-full p-4 h-auto bg-slate-100 rounded-2xl outline-none font-bold text-slate-700 border-transparent focus-visible:ring-sky-500"
            />
          </div>
        </div>

        <DialogFooter className="flex-col gap-2">
          <Button
            onClick={handlePayment}
            disabled={loading}
            className="w-full py-4 h-auto bg-green-600 text-white rounded-2xl font-black shadow-xl hover:bg-green-700 transition-colors text-base"
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              `Pay LKR ${item.price}`
            )}
          </Button>
          <Button
            type="button"
            onClick={onClose}
            variant="link"
            className="w-full text-slate-400 text-xs font-bold uppercase py-2"
          >
            Cancel Payment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
