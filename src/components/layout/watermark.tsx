"use client";

import Image from 'next/image';

const logoUrl =
  'https://storage.googleapis.com/gemini-studio-assets/images/cb60b094-1a6f-45b3-85f7-009a25b8b8a5.jpeg';

export function Watermark() {
  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
      <Image
        src={logoUrl}
        alt="Watermark"
        width={500}
        height={500}
        className="w-[80%] max-w-md opacity-[0.05]"
        style={{ transform: 'rotate(-15deg)' }}
        unoptimized
      />
    </div>
  );
}
