/**
 * @fileoverview Sticky top navigation bar with subtle property photo backdrop,
 * gradient scrim for WCAG AA legibility, true brand logo, and Side Menu trigger.
 */

import { Menu } from 'lucide-react';
import {
  GUEST_HOUSE_INFO,
  HEADER_BG_IMAGE,
  PRIMARY_NAV_LINKS,
} from '../data/guestHouseData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onOpenSideMenu: () => void;
  isSideMenuOpen: boolean;
}

export function Header({ onOpenSideMenu, isSideMenuOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 overflow-hidden border-b border-white/15 bg-[#0F2E36] text-white shadow-sm">
      {/* Subtle architectural property photo backdrop */}
      <picture aria-hidden="true" className="pointer-events-none absolute inset-0">
        <source srcSet={HEADER_BG_IMAGE.webp} type="image/webp" />
        <img
          src={HEADER_BG_IMAGE.fallback}
          alt=""
          decoding="async"
          className="h-full w-full object-cover object-center opacity-35"
        />
      </picture>

      {/* High-contrast coastal teal & crimson scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F2E36]/92 via-[#0F2E36]/84 to-[#8A1F25]/86"
      />

      <div className="relative z-10 mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-3 sm:px-6 lg:gap-8">
        {/* Zone 1: True Brand Logo & Single-Line Wordmark */}
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md focus-visible:outline-offset-4"
          aria-label={GUEST_HOUSE_INFO.name}
        >
          <BrandLogo size={38} />
          <span className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
            {GUEST_HOUSE_INFO.name}
          </span>
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 lg:flex"
        >
          {PRIMARY_NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 text-sm font-medium text-white/90 transition-colors duration-150 hover:border-[#C9922F] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA & Side Menu Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href="#reservas"
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#B02A30] px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/25 transition-colors duration-150 hover:bg-[#8A1F25] sm:inline-flex"
          >
            Reservar
          </a>
          <button
            type="button"
            onClick={onOpenSideMenu}
            aria-label="Abrir menu lateral"
            aria-expanded={isSideMenuOpen}
            aria-controls="side-menu-drawer"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/20"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
