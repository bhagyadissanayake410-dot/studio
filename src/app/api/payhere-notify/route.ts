import { NextResponse } from 'next/server';
import crypto from 'crypto';

// This is a placeholder for the PayHere notify URL.
// In a production application, this endpoint would:
// 1. Receive the payment notification from PayHere's servers.
// 2. Verify the integrity of the notification by recalculating the hash.
//    The hash calculation is different for the notification.
//    md5(merchant_id + order_id + payhere_amount + payhere_currency + status_code + md5(merchant_secret))
// 3. If the hash is valid, update the order status in your database.
//    For example, mark the purchased item as "paid" for the specific user.
// 4. Respond to PayHere with a 200 OK status to acknowledge receipt.

export async function POST(request: Request) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData.entries());

  const merchantId = process.env.NEXT_PUBLIC_PAYHERE_MERCHANT_ID;
  const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
  
  const { 
    order_id, 
    payhere_amount, 
    payhere_currency, 
    status_code, 
    md5sig 
  } = data;

  if (!merchantId || !merchantSecret) {
      console.error("PayHere notify: Missing merchant credentials in environment variables.");
      return new NextResponse('Configuration error', { status: 500 });
  }

  if (typeof order_id !== 'string' || typeof payhere_amount !== 'string' || typeof payhere_currency !== 'string' || typeof status_code !== 'string' || typeof md5sig !== 'string') {
      return new NextResponse('Invalid data', { status: 400 });
  }


  // Verify the signature
  const localMd5sig = crypto.createHash('md5').update(
    merchantId +
    order_id +
    payhere_amount +
    payhere_currency +
    status_code +
    crypto.createHash('md5').update(merchantSecret).digest('hex').toUpperCase()
  ).digest('hex').toUpperCase();

  if (localMd5sig === md5sig && status_code === '2') {
    // Payment is successful and verified
    console.log(`PayHere Notify: Payment success for order ${order_id}`);
    
    // TODO: Add logic here to update your database.
    // For example: find the order by order_id and mark it as complete.
    // This is the source of truth for a successful purchase.

  } else {
    // Signature mismatch or payment failed
    console.log(`PayHere Notify: Payment failed or signature mismatch for order ${order_id}`);
  }

  // Respond to PayHere to acknowledge receipt
  return new NextResponse('OK', { status: 200 });
}
