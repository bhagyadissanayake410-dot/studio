"use client";

import React, { useState, useEffect, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CreditCard, Loader2 } from 'lucide-react';
import { getPayhereData } from '@/app/actions/payhere';
import type { PayhereData } from '@/app/actions/payhere';

interface PaymentModalProps {
  item: { id: string | number; title: string; price: number; type: 'test' | 'note' };
  onPaymentSuccess: (itemId: string | number) => void;
  onClose: () => void;
}

const PAYHERE_SANDBOX_URL = "https://sandbox.payhere.lk/pay/checkout";
// const PAYHERE_LIVE_URL = "https://www.payhere.lk/pay/checkout";

export const PaymentModal: React.FC<PaymentModalProps> = ({
  item,
  onPaymentSuccess,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentData, setPaymentData] = useState<PayhereData | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const generatePaymentData = async () => {
      setLoading(true);
      setError(null);
      try {
        const order_id = `${item.type || 'item'}-${item.id}-${Date.now()}`;
        const data = await getPayhereData({
          order_id,
          items: item.title,
          amount: item.price,
          currency: 'LKR',
        });

        if (data.error) {
            setError(data.error);
        } else {
            setPaymentData(data as PayhereData);
        }

      } catch (e) {
        console.error(e);
        setError("Could not connect to the payment gateway. Please check the server configuration.");
      } finally {
        setLoading(false);
      }
    };
    generatePaymentData();
  }, [item]);
  
  const handlePayment = () => {
    // This is an optimistic update for prototyping purposes.
    // In a production app, you would rely on the PayHere notify_url callback
    // to update the database and confirm the purchase.
    onPaymentSuccess(item.id);

    if (formRef.current) {
        formRef.current.submit();
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-sm bg-card rounded-[35px] overflow-hidden shadow-2xl p-8 border-none">
        <DialogHeader className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CreditCard className="text-green-600" size={28} />
          </div>
          <DialogTitle className="text-2xl font-black text-foreground font-headline">
            Complete Your Purchase
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-xs font-bold mt-1">
            You will be redirected to PayHere to complete the payment.
          </DialogDescription>
        </DialogHeader>
        
        {paymentData && (
            <form action={PAYHERE_SANDBOX_URL} method="post" ref={formRef} className="hidden">
                <input type="hidden" name="merchant_id" value={paymentData.merchant_id} />
                <input type="hidden" name="return_url" value={paymentData.return_url} />
                <input type="hidden" name="cancel_url" value={paymentData.cancel_url} />
                <input type="hidden" name="notify_url" value={paymentData.notify_url} />
                <input type="hidden" name="order_id" value={paymentData.order_id} />
                <input type="hidden" name="items" value={paymentData.items} />
                <input type="hidden" name="amount" value={paymentData.amount} />
                <input type="hidden" name="currency" value={paymentData.currency} />
                <input type="hidden" name="first_name" value={paymentData.first_name} />
                <input type="hidden" name="last_name" value={paymentData.last_name} />
                <input type="hidden" name="email" value={paymentData.email} />
                <input type="hidden" name="phone" value={paymentData.phone} />
                <input type="hidden" name="address" value={paymentData.address} />
                <input type="hidden" name="city" value={paymentData.city} />
                <input type="hidden" name="country" value={paymentData.country} />
                <input type="hidden" name="hash" value={paymentData.hash} />
            </form>
        )}

        <div className="space-y-4 my-8">
           <div className="flex justify-between items-center bg-muted p-4 rounded-2xl">
            <span className="font-bold text-muted-foreground">Item</span>
            <span className="font-bold text-foreground text-right truncate pl-4">{item.title}</span>
          </div>
          <div className="flex justify-between items-center bg-muted p-4 rounded-2xl">
            <span className="font-bold text-muted-foreground">Total Amount</span>
            <span className="text-2xl font-black text-foreground">
              LKR {item.price}.00
            </span>
          </div>
        </div>
        
        {error && (
            <p className="text-rose-500 text-xs font-bold text-center mb-4">
                {error}
            </p>
        )}

        <DialogFooter className="flex-col gap-2">
          <Button
            onClick={handlePayment}
            disabled={loading || !paymentData || !!error}
            className="w-full py-4 h-auto bg-green-600 text-white rounded-2xl font-black shadow-xl hover:bg-green-700 transition-colors text-base"
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              `Pay LKR ${item.price} with PayHere`
            )}
          </Button>
          <Button
            type="button"
            onClick={onClose}
            variant="link"
            className="w-full text-muted-foreground text-xs font-bold uppercase py-2"
          >
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
