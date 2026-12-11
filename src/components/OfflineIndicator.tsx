/**
 * @fileoverview Subtle, accessible offline banner displayed when the device loses connectivity.
 */

import { AnimatePresence, motion } from 'motion/react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-xl border border-[#C9922F]/50 bg-[#1F2A30] px-4 py-3 text-xs font-medium text-[#FBF7F0] shadow-xl sm:text-sm"
        >
          <WifiOff className="h-4 w-4 shrink-0 text-[#F6D58E]" aria-hidden="true" />
          <span>
            Sem ligação à internet — a mostrar a versão guardada no seu dispositivo.
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
