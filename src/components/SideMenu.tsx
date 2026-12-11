/**
 * @fileoverview Animated Side Menu Drawer (Menu Lateral) with smooth transitions,
 * keyboard Escape handling, backdrop blur, quick contact links, and theme toggle.
 */

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronRight,
  MapPin,
  Moon,
  Phone,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import { GUEST_HOUSE_INFO, SIDE_MENU_LINKS } from '../data/guestHouseData';
import { BrandLogo } from './BrandLogo';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isAppInstalled: boolean;
  onInstallApp: () => void;
}

export function SideMenu({
  isOpen,
  onClose,
  isDark,
  onToggleTheme,
  isAppInstalled,
  onInstallApp,
}: SideMenuProps) {
  // Lock background scroll and listen for Escape key while drawer is open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Semi-transparent blurred backdrop */}
          <motion.div
            key="side-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-50 bg-[#0F2E36]/45 backdrop-blur-sm"
          />

          {/* Sliding lateral drawer */}
          <motion.aside
            id="side-menu-drawer"
            key="side-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação lateral"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[340px] flex-col border-l border-[#1F2A30]/12 bg-[#FBF7F0] shadow-2xl dark:border-[#EEE7DA]/12 dark:bg-[#0F1A1E]"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#1F2A30]/10 px-6 py-4 dark:border-[#EEE7DA]/10">
              <div className="flex items-center gap-2.5">
                <BrandLogo size={32} />
                <span className="font-display text-base font-bold text-[#1F2A30] dark:text-[#EEE7DA]">
                  Menu
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar menu lateral"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1F2A30]/12 text-[#1F2A30] transition-colors hover:bg-[#F2E9DA] dark:border-[#EEE7DA]/15 dark:text-[#EEE7DA] dark:hover:bg-[#182830]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Navigation Links with smooth staggered entrance */}
            <nav
              aria-label="Secções do site"
              className="flex-1 overflow-y-auto px-4 py-5"
            >
              <ul className="space-y-1">
                {SIDE_MENU_LINKS.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 + index * 0.03,
                      duration: 0.24,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={handleLinkClick}
                      className="group flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-[#1F2A30]/90 transition-colors hover:bg-[#F2E9DA] hover:text-[#0F6F78] dark:text-[#EEE7DA]/90 dark:hover:bg-[#182830] dark:hover:text-[#9FDCE2]"
                    >
                      <span>{link.label}</span>
                      <ChevronRight
                        className="h-4 w-4 opacity-40 transition-transform duration-150 group-hover:translate-x-1 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Quick Theme Toggle & Mobile App Install */}
              <div className="mt-6 space-y-2.5 border-t border-[#1F2A30]/10 pt-5 dark:border-[#EEE7DA]/10">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl border border-[#1F2A30]/12 bg-white/70 px-4 py-2.5 text-sm font-medium text-[#1F2A30] transition-colors hover:border-[#0F6F78] dark:border-[#EEE7DA]/15 dark:bg-[#182830] dark:text-[#EEE7DA]"
                >
                  <span className="flex items-center gap-2.5">
                    {isDark ? (
                      <Sun className="h-4 w-4 text-[#C9922F]" aria-hidden="true" />
                    ) : (
                      <Moon className="h-4 w-4 text-[#0F6F78]" aria-hidden="true" />
                    )}
                    {isDark ? 'Modo claro' : 'Modo escuro'}
                  </span>
                  <span className="text-xs opacity-65">
                    {isDark ? 'Ativar claro' : 'Ativar escuro'}
                  </span>
                </button>

                {!isAppInstalled && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInstallApp();
                    }}
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl border border-[#0F6F78]/30 bg-[#E1F0F1]/70 px-4 py-2.5 text-sm font-semibold text-[#0F6F78] transition-colors hover:bg-[#0F6F78] hover:text-white dark:border-[#2A9AA4]/35 dark:bg-[#15333A] dark:text-[#9FDCE2] dark:hover:bg-[#2A9AA4] dark:hover:text-[#0F1A1E]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Instalar App Móvel
                    </span>
                    <span className="text-xs opacity-80">Android / iOS</span>
                  </button>
                )}
              </div>
            </nav>

            {/* Drawer Footer CTA & Quick Contact */}
            <div className="border-t border-[#1F2A30]/10 bg-[#F2E9DA]/60 p-5 dark:border-[#EEE7DA]/10 dark:bg-[#15242A]">
              <a
                href="#reservas"
                onClick={handleLinkClick}
                className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#B02A30] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8A1F25]"
              >
                Reservar Quarto Agora
              </a>
              <div className="mt-4 space-y-2 text-xs text-[#1F2A30]/75 dark:text-[#EEE7DA]/75">
                <a
                  href={GUEST_HOUSE_INFO.shopRentalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold text-[#0F6F78] hover:underline dark:text-[#9FDCE2]"
                >
                  <span>Aluguer de lojas e escritórios →</span>
                </a>
                <a
                  href={`tel:+${GUEST_HOUSE_INFO.phoneRaw}`}
                  className="flex items-center gap-2 hover:text-[#0F6F78] dark:hover:text-[#9FDCE2]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#0F6F78]" aria-hidden="true" />
                  <span>{GUEST_HOUSE_INFO.phoneDisplay} (Tel / WhatsApp)</span>
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B02A30]" aria-hidden="true" />
                  <span>{GUEST_HOUSE_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2.5 pt-2">
                  <a
                    href={`https://wa.me/${GUEST_HOUSE_INFO.phoneRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1F2A30]/15 bg-white text-[#1F2A30] transition-colors hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#0F1A1E] dark:border-[#EEE7DA]/15 dark:bg-[#182830] dark:text-[#EEE7DA]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={GUEST_HOUSE_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook oficial"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1F2A30]/15 bg-white text-[#1F2A30] transition-colors hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white dark:border-[#EEE7DA]/15 dark:bg-[#182830] dark:text-[#EEE7DA]"
                  >
                    <FacebookIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={GUEST_HOUSE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram oficial"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1F2A30]/15 bg-white text-[#1F2A30] transition-colors hover:border-[#E4405F] hover:bg-[#E4405F] hover:text-white dark:border-[#EEE7DA]/15 dark:bg-[#182830] dark:text-[#EEE7DA]"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
