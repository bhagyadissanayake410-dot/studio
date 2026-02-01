'use server';

import crypto from 'crypto';

export type PayhereData = {
    merchant_id: string;
    return_url: string;
    cancel_url: string;
    notify_url: string;
    order_id: string;
    items: string;
    amount: string;
    currency: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
    hash: string;
    error?: undefined;
};

type PayhereInput = {
    order_id: string;
    items: string;
    amount: number;
    currency: string;
}

// IMPORTANT: These values should be stored in environment variables.
// Create a .env.local file in the root of your project and add the following:
// NEXT_PUBLIC_PAYHERE_MERCHANT_ID=your_merchant_id
// PAYHERE_MERCHANT_SECRET=your_merchant_secret
// NEXT_PUBLIC_APP_URL=http://localhost:9002 (or your production URL)

const merchantId = process.env.NEXT_PUBLIC_PAYHERE_MERCHANT_ID;
const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
const appUrl = process.env.NEXT_PUBLIC_APP_URL;


export async function getPayhereData(input: PayhereInput): Promise<PayhereData | { error: string }> {

    if (!merchantId || !merchantSecret || !appUrl) {
        const missing = [
            !merchantId && "NEXT_PUBLIC_PAYHERE_MERCHANT_ID",
            !merchantSecret && "PAYHERE_MERCHANT_SECRET",
            !appUrl && "NEXT_PUBLIC_APP_URL"
        ].filter(Boolean).join(', ');

        console.error(`PayHere configuration is missing: ${missing}`);
        return { error: `Payment gateway is not configured. Missing variables: ${missing}` };
    }

    const amountStr = input.amount.toFixed(2);
    
    // The hash is a MD5 hash of a concatenated string of values.
    // See PayHere documentation for the correct order and fields.
    const hashString = 
        merchantId + 
        input.order_id + 
        amountStr + 
        input.currency + 
        crypto.createHash('md5').update(merchantSecret).digest('hex').toUpperCase();

    const hash = crypto.createHash('md5').update(hashString).digest('hex').toUpperCase();
    
    const data: PayhereData = {
        merchant_id: merchantId,
        return_url: `${appUrl}/payment/success`,
        cancel_url: `${appUrl}/payment/cancel`,
        notify_url: `${appUrl}/api/payhere-notify`, // This should be a serverless function or API route
        order_id: input.order_id,
        items: input.items,
        amount: amountStr,
        currency: input.currency,
        first_name: 'Saman', // Placeholder
        last_name: 'Kumara', // Placeholder
        email: 'saman@example.com', // Placeholder
        phone: '0771234567', // Placeholder
        address: 'No. 1, Galle Road', // Placeholder
        city: 'Colombo', // Placeholder
        country: 'Sri Lanka', // Placeholder
        hash: hash
    };

    return data;
}
