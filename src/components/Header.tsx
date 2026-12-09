/**
 * @fileoverview Sticky top navigation bar with clean 3-zone structure:
 * Brand wordmark, concise single-line nav links, and Primary CTA + Side Menu trigger.
 */

import { Menu } from 'lucide-react';
import { GUEST_HOUSE_INFO, PRIMARY_NAV_LINKS } from '../data/guestHouseData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onOpenSideMenu: () => void;
  isSideMenuOpen: boolean;
}

export function Header({ onOpenSideMenu, isSideMenuOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#1F2A30]/12 bg-[#FBF7F0]/90 backdrop-blur-md transition-colors dark:border-[#EEE7DA]/12 dark:bg-[#0F1A1E]/90">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-3 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md focus-visible:outline-offset-4"
          aria-label={GUEST_HOUSE_INFO.name}
        >
          <BrandLogo size={36} className="shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-[#1F2A30] dark:text-[#EEE7DA] sm:text-xl">
            {GUEST_HOUSE_INFO.name}
          </span>
        </a>

        {/* Zone 2: Concise single-line desktop links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 lg:flex"
        >
          {PRIMARY_NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 text-sm font-medium text-[#1F2A30]/80 transition-colors duration-150 hover:border-[#C9922F] hover:text-[#0F6F78] dark:text-[#EEE7DA]/80 dark:hover:text-[#9FDCE2]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA & Side Menu Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href="#reservas"
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#B02A30] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#8A1F25] sm:inline-flex"
          >
            Reservar
          </a>
          <button
            type="button"
            onClick={onOpenSideMenu}
            aria-label="Abrir menu lateral"
            aria-expanded={isSideMenuOpen}
            aria-controls="side-menu-drawer"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1F2A30]/15 bg-white/70 text-[#1F2A30] transition-all duration-150 hover:border-[#0F6F78] hover:text-[#0F6F78] dark:border-[#EEE7DA]/15 dark:bg-[#182830] dark:text-[#EEE7DA] dark:hover:border-[#2A9AA4]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
