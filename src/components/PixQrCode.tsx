'use client';

import Image from 'next/image';

interface PixQrCodeProps {
  url?: string;
}

export const PixQrCode = ({ url }: PixQrCodeProps) => (
  url ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt="QR Code PIX Dinâmico"
      width={200}
      height={200}
      className="w-full h-full object-contain"
    />
  ) : (
    <Image 
      src="/images/qrcode-pix.svg" 
      alt="QR Code PIX Loading" 
      width={200}
      height={200}
      className="w-full h-full object-contain opacity-50 animate-pulse"
      priority
    />
  )
);
