import { XCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function PaymentCancelPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-4">
      <div className="bg-white p-10 rounded-3xl shadow-lg max-w-md w-full">
        <XCircle className="text-red-500 w-24 h-24 mx-auto mb-6" />
        <h1 className="text-3xl font-black text-gray-800 font-headline mb-2">Payment Cancelled</h1>
        <p className="text-gray-500 mb-8">
          Your payment was not completed. You can try again from the home page.
        </p>
        <Button asChild variant="outline" className="w-full h-auto py-4 rounded-2xl text-base font-bold">
          <Link href="/">Return to Home</Link>
        </Button>
      </div>
    </div>
  );
}
