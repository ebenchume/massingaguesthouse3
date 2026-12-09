/**
 * @fileoverview Performance-optimized image component.
 * Features:
 * - Responsive WebP <source> with 720w and 1200w srcset + JPG fallback
 * - Native lazy loading for below-the-fold images and high priority for LCP hero
 * - Async decoding and explicit intrinsic dimensions to prevent CLS
 * - Smooth fade-in upon decode with shimmer skeleton and styled fallback
 */

import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { OptimizedImageSource } from '../types';

interface OptimizedImageProps {
  image: OptimizedImageSource;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
}

export function OptimizedImage({
  image,
  className = '',
  imgClassName = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  fit = 'cover',
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#E1F0F1]/40 dark:bg-[#15333A]/40 ${
        !loaded && !failed ? 'img-skeleton' : ''
      } ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F2E9DA] to-[#E1F0F1] p-6 text-center text-[#0F2E36] dark:from-[#15242A] dark:to-[#182830] dark:text-[#EEE7DA]">
          <ImageOff className="h-7 w-7 opacity-60" aria-hidden="true" />
          <span className="text-xs font-medium opacity-75">{image.alt}</span>
        </div>
      ) : (
        <picture className="block h-full w-full">
          <source
            type="image/webp"
            srcSet={`${image.webpSmall} 640w, ${image.webp} 1000w`}
            sizes={sizes}
          />
          <img
            src={image.fallback}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`h-full w-full ${
              fit === 'contain' ? 'object-contain' : 'object-cover'
            } transition-opacity duration-500 ease-out ${
              loaded ? 'opacity-100' : 'opacity-0'
            } ${imgClassName}`}
          />
        </picture>
      )}
    </div>
  );
}
