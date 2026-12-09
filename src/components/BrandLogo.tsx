/**
 * @fileoverview True Massinga Guest House brand emblem component.
 * Uses the authentic WebP logo with PNG fallback inside a crisp circular frame.
 */

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export function BrandLogo({ size = 40, className = '' }: BrandLogoProps) {
  return (
    <picture className={`inline-block shrink-0 ${className}`}>
      <source srcSet="/assets/aistudio/logo_cc42eea5.webp" type="image/webp" />
      <img
        src="/assets/aistudio/logo_ec95e1a8.png"
        alt="Logotipo Massinga Guest House"
        width={size}
        height={size}
        decoding="async"
        style={{ width: size, height: size }}
        className="rounded-full bg-white object-contain p-0.5 shadow-xs ring-1 ring-[#1F2A30]/10"
      />
    </picture>
  );
}
