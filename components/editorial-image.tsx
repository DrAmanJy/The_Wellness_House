'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { BotanicalArt } from '@/components/botanical-art';

interface EditorialImageProps {
  src?: string | null;
  alt: string;
  fallbackVariant?:
    | 'hero_wellness'
    | 'weight_kit'
    | 'gummies'
    | 'soap_botanical'
    | 'soap_lavender'
    | 'bundle_ritual'
    | 'daily_supplement'
    | 'philosophy'
    | 'atelier_sanctuary'
    | 'tea_ceremony'
    | 'botanical_press'
    | 'circadian_clock';
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
  aspectClassName?: string;
  priority?: boolean;
  caption?: string;
  showOverlay?: boolean;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  fallbackVariant = 'hero_wellness',
  className = '',
  imgClassName = '',
  fit = 'cover',
  aspectClassName = 'aspect-4/3',
  priority = false,
  caption,
  showOverlay = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-[#EFECE5] ${aspectClassName} ${className}`}
      >
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#EFECE5] via-[#E5DFD3] to-[#EFECE5]" />
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-4 gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#30473B]/10 animate-pulse" />
          <div className="w-24 h-2.5 rounded-full bg-[#30473B]/10 animate-pulse" />
          <div className="w-16 h-2 rounded-full bg-[#30473B]/8 animate-pulse" />
        </div>
        {caption && (
          <div className="absolute bottom-3 left-3 right-3 text-[10px] font-mono tracking-widest uppercase text-[#FAF7F2] bg-[#203128]/70 backdrop-blur-xs px-2.5 py-1.5 rounded-sm z-10">
            {caption}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFECE5] ${aspectClassName} ${className}`}>
      {!hasError ? (
        <>
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={priority}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            onLoad={() => setIsLoading(false)}
            className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} transition-all duration-700 ${imgClassName} ${
              isLoading ? 'opacity-0 scale-102' : 'opacity-100 scale-100'
            }`}
          />
          {showOverlay && (
            <div className="absolute inset-0 bg-gradient-to-t from-[#203128]/70 via-[#203128]/20 to-transparent pointer-events-none" />
          )}
          {caption && (
            <div className="absolute bottom-3 left-3 right-3 text-[10px] font-mono tracking-widest uppercase text-[#FAF7F2] bg-[#203128]/70 backdrop-blur-xs px-2.5 py-1.5 rounded-sm z-10">
              {caption}
            </div>
          )}
        </>
      ) : (
        <BotanicalArt variant={fallbackVariant} className="w-full h-full object-cover" />
      )}
    </div>
  );
};
