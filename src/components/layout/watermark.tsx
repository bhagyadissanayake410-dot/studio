"use client";

import Image from 'next/image';

const logoUrl =
  'https://raw.githubusercontent.com/skeducation/logo/main/logo.png';

export function Watermark() {
  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
      <Image
        src={logoUrl}
        alt="Watermark"
        width={500}
        height={500}
        className="w-[80%] max-w-md opacity-[0.05] dark:invert dark:opacity-[0.03]"
        style={{ transform: 'rotate(-15deg)' }}
        unoptimized
      />
    </div>
  );
}
