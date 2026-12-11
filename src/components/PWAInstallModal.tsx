/**
 * @fileoverview Accessible install prompt modal and floating/embedded triggers
 * enabling mobile app installation on both Android (native prompt + Chrome guide)
 * and iOS (Safari "Adicionar ao Ecrã Principal" walkthrough).
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Download,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  canPromptNatively: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  onNativeInstall: () => Promise<boolean>;
}

export function PWAInstallModal({
  isOpen,
  onClose,
  canPromptNatively,
  isIOS,
  isAndroid,
  onNativeInstall,
}: PWAInstallModalProps) {
  const [activeTab, setActiveTab] = useState<'android' | 'ios'>(() =>
    isIOS ? 'ios' : 'android',
  );

  useEffect(() => {
    if (isIOS) {
      setActiveTab('ios');
    } else if (isAndroid) {
      setActiveTab('android');
    }
  }, [isIOS, isAndroid]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleDirectInstall = async () => {
    const installed = await onNativeInstall();
    if (installed) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-[#0F2E36]/60 p-0 backdrop-blur-sm sm:items-center sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-t-3xl border border-[#1F2A30]/12 bg-[#FBF7F0] p-6 shadow-2xl dark:border-[#EEE7DA]/12 dark:bg-[#0F1A1E] sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/pwa-192x192.png"
                  alt="Ícone da aplicação Massinga Guest House"
                  width={52}
                  height={52}
                  className="h-13 w-13 rounded-2xl border border-[#1F2A30]/10 bg-white object-contain p-1 shadow-sm"
                />
                <div>
                  <h3
                    id="pwa-install-title"
                    className="font-display text-xl font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
                  >
                    App Massinga Guest House
                  </h3>
                  <p className="text-xs text-[#1F2A30]/70 dark:text-[#EEE7DA]/70">
                    Instale no telemóvel para acesso rápido e offline
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar instruções de instalação"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1F2A30]/12 text-[#1F2A30] transition-colors hover:bg-[#F2E9DA] dark:border-[#EEE7DA]/15 dark:text-[#EEE7DA] dark:hover:bg-[#182830]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Platform Switcher */}
            <div
              role="tablist"
              aria-label="Escolher sistema operativo"
              className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-[#F2E9DA] p-1 dark:bg-[#15242A]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'android'}
                onClick={() => setActiveTab('android')}
                className={`min-h-[40px] cursor-pointer rounded-lg px-3 text-sm font-semibold transition-colors ${
                  activeTab === 'android'
                    ? 'bg-white text-[#0F6F78] shadow-sm dark:bg-[#182830] dark:text-[#9FDCE2]'
                    : 'text-[#1F2A30]/75 hover:text-[#1F2A30] dark:text-[#EEE7DA]/75 dark:hover:text-white'
                }`}
              >
                Android
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'ios'}
                onClick={() => setActiveTab('ios')}
                className={`min-h-[40px] cursor-pointer rounded-lg px-3 text-sm font-semibold transition-colors ${
                  activeTab === 'ios'
                    ? 'bg-white text-[#0F6F78] shadow-sm dark:bg-[#182830] dark:text-[#9FDCE2]'
                    : 'text-[#1F2A30]/75 hover:text-[#1F2A30] dark:text-[#EEE7DA]/75 dark:hover:text-white'
                }`}
              >
                iPhone / iPad (iOS)
              </button>
            </div>

            {/* Platform Instructions */}
            {activeTab === 'android' ? (
              <div className="mt-5 space-y-4">
                {canPromptNatively ? (
                  <div className="rounded-2xl border border-[#0F6F78]/25 bg-[#E1F0F1]/70 p-4 dark:border-[#2A9AA4]/30 dark:bg-[#15333A]">
                    <p className="text-sm leading-relaxed text-[#1F2A30] dark:text-[#EEE7DA]">
                      O seu dispositivo Android está pronto para instalar a aplicação
                      diretamente no ecrã inicial, sem precisar de loja de aplicações.
                    </p>
                    <button
                      type="button"
                      onClick={handleDirectInstall}
                      className="mt-3 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B02A30] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8A1F25]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Instalar Aplicação Agora</span>
                    </button>
                  </div>
                ) : (
                  <ol className="space-y-3 text-sm text-[#1F2A30]/85 dark:text-[#EEE7DA]/85">
                    <li className="flex items-start gap-3 rounded-xl border border-[#1F2A30]/10 bg-white/75 p-3.5 dark:border-[#EEE7DA]/10 dark:bg-[#182830]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#B02A30] text-xs font-bold text-white">
                        1
                      </span>
                      <div>
                        <p className="font-semibold text-[#1F2A30] dark:text-white">
                          Abra no Google Chrome
                        </p>
                        <p className="mt-0.5 text-xs opacity-80">
                          Certifique-se de que abriu a página diretamente no Chrome (e não
                          dentro do navegador de outra app).
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 rounded-xl border border-[#1F2A30]/10 bg-white/75 p-3.5 dark:border-[#EEE7DA]/10 dark:bg-[#182830]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#B02A30] text-xs font-bold text-white">
                        2
                      </span>
                      <div className="flex-1">
                        <p className="flex items-center gap-1.5 font-semibold text-[#1F2A30] dark:text-white">
                          <span>Toque no menu</span>
                          <MoreVertical
                            className="inline h-4 w-4 text-[#0F6F78]"
                            aria-hidden="true"
                          />
                          <span>no canto superior direito</span>
                        </p>
                        <p className="mt-0.5 text-xs opacity-80">
                          Selecione <strong>&ldquo;Instalar aplicação&rdquo;</strong> ou{' '}
                          <strong>&ldquo;Adicionar ao ecrã principal&rdquo;</strong>.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 rounded-xl border border-[#1F2A30]/10 bg-white/75 p-3.5 dark:border-[#EEE7DA]/10 dark:bg-[#182830]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F6F78] text-xs font-bold text-white">
                        3
                      </span>
                      <div>
                        <p className="font-semibold text-[#1F2A30] dark:text-white">
                          Confirme a instalação
                        </p>
                        <p className="mt-0.5 text-xs opacity-80">
                          A aplicação será instalada no seu telemóvel Android com ícone
                          próprio e funcionamento em ecrã inteiro.
                        </p>
                      </div>
                    </li>
                  </ol>
                )}
              </div>
            ) : (
              <ol className="mt-5 space-y-3 text-sm text-[#1F2A30]/85 dark:text-[#EEE7DA]/85">
                <li className="flex items-start gap-3 rounded-xl border border-[#1F2A30]/10 bg-white/75 p-3.5 dark:border-[#EEE7DA]/10 dark:bg-[#182830]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#B02A30] text-xs font-bold text-white">
                    1
                  </span>
                  <div className="flex-1">
                    <p className="flex flex-wrap items-center gap-1.5 font-semibold text-[#1F2A30] dark:text-white">
                      <span>No Safari, toque em Partilhar</span>
                      <Share
                        className="inline h-4 w-4 text-[#0F6F78]"
                        aria-hidden="true"
                      />
                    </p>
                    <p className="mt-0.5 text-xs opacity-80">
                      O botão encontra-se na barra inferior do Safari no iPhone (ou no
                      topo direito no iPad).
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 rounded-xl border border-[#1F2A30]/10 bg-white/75 p-3.5 dark:border-[#EEE7DA]/10 dark:bg-[#182830]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#B02A30] text-xs font-bold text-white">
                    2
                  </span>
                  <div className="flex-1">
                    <p className="flex flex-wrap items-center gap-1.5 font-semibold text-[#1F2A30] dark:text-white">
                      <span>Toque em &ldquo;Adicionar ao Ecrã Principal&rdquo;</span>
                      <PlusSquare
                        className="inline h-4 w-4 text-[#0F6F78]"
                        aria-hidden="true"
                      />
                    </p>
                    <p className="mt-0.5 text-xs opacity-80">
                      Deslize o menu para cima se a opção não aparecer imediatamente.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 rounded-xl border border-[#1F2A30]/10 bg-white/75 p-3.5 dark:border-[#EEE7DA]/10 dark:bg-[#182830]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F6F78] text-xs font-bold text-white">
                    3
                  </span>
                  <div>
                    <p className="font-semibold text-[#1F2A30] dark:text-white">
                      Toque em &ldquo;Adicionar&rdquo;
                    </p>
                    <p className="mt-0.5 text-xs opacity-80">
                      A app <strong>Massinga GH</strong> ficará disponível no ecrã
                      inicial do seu iPhone ou iPad.
                    </p>
                  </div>
                </li>
              </ol>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-[#1F2A30]/10 pt-4 text-xs text-[#1F2A30]/70 dark:border-[#EEE7DA]/10 dark:text-[#EEE7DA]/70">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-[#0F6F78] dark:text-[#9FDCE2]"
                  aria-hidden="true"
                />
                Leve, rápida e funciona mesmo com rede fraca
              </span>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer font-semibold text-[#0F6F78] hover:underline dark:text-[#9FDCE2]"
              >
                Fechar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface PWAInstallFloatingBannerProps {
  onOpenModal: () => void;
}

/**
 * Displays a compact, dismissible install bar on mobile devices when eligible
 * (Android Chrome native install prompt or iOS Safari) so guests can install with one tap.
 */
export function PWAInstallFloatingBanner({
  onOpenModal,
}: PWAInstallFloatingBannerProps) {
  const {
    canPromptNatively,
    isInstalled,
    isIOS,
    triggerNativeInstall,
  } = usePWAInstall();
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('mgh_pwa_banner_dismissed') === '1';
    } catch {
      return false;
    }
  });

  if (isInstalled || dismissed || (!canPromptNatively && !isIOS)) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem('mgh_pwa_banner_dismissed', '1');
    } catch {
      // Ignore storage errors
    }
  };

  const handleAction = async () => {
    if (canPromptNatively) {
      await triggerNativeInstall();
      return;
    }
    onOpenModal();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed right-4 bottom-4 left-4 z-40 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-[#1F2A30]/12 bg-[#FBF7F0]/95 p-3 shadow-2xl backdrop-blur-md dark:border-[#EEE7DA]/15 dark:bg-[#15242A]/95"
    >
      <div className="flex min-w-0 items-center gap-3">
        <img
          src="/pwa-192x192.png"
          alt=""
          aria-hidden="true"
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 rounded-xl border border-[#1F2A30]/10 bg-white p-0.5"
        />
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-[#1F2A30] dark:text-[#EEE7DA]">
            App Massinga Guest House
          </p>
          <p className="truncate text-xs text-[#1F2A30]/70 dark:text-[#EEE7DA]/70">
            Instalar no {isIOS ? 'iPhone / iPad' : 'Android'}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={handleAction}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[#B02A30] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#8A1F25]"
        >
          <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Instalar</span>
        </button>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dispensar aviso de instalação"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#1F2A30]/60 transition-colors hover:bg-[#F2E9DA] hover:text-[#1F2A30] dark:text-[#EEE7DA]/60 dark:hover:bg-[#182830]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  );
}
