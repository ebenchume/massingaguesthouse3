/**
 * @fileoverview Site footer containing contact info, shop rental portal link,
 * accepted payment methods, live online visitor counter (/api/visits),
 * and echpro, ei copyright attribution.
 */

import { useEffect, useState } from 'react';
import { ExternalLink, Mail, Smartphone } from 'lucide-react';
import { GUEST_HOUSE_INFO } from '../data/guestHouseData';
import { BrandLogo } from './BrandLogo';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

interface VisitStats {
  total: number;
  online: number;
}

function formatNumber(n: number): string {
  return new Intl.NumberFormat('pt-PT').format(n);
}

interface FooterProps {
  isAppInstalled?: boolean;
  onInstallApp?: () => void;
}

export function Footer({ isAppInstalled = false, onInstallApp }: FooterProps) {
  const [visitStats, setVisitStats] = useState<VisitStats | null>(null);

  useEffect(() => {
    let sid = '';
    let isNewVisit = false;

    try {
      sid = localStorage.getItem('mgh_sid') ?? '';
      if (!sid) {
        sid =
          Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
        localStorage.setItem('mgh_sid', sid);
      }
      const lastVisit = parseInt(localStorage.getItem('mgh_ult') ?? '0', 10);
      if (Date.now() - lastVisit > 1_800_000) {
        isNewVisit = true;
        localStorage.setItem('mgh_ult', String(Date.now()));
      }
    } catch {
      sid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
      isNewVisit = true;
    }

    let cancelled = false;

    const pingVisits = async (isInitial: boolean) => {
      if (document.hidden && !isInitial) return;
      try {
        const query = `/api/visits?sid=${encodeURIComponent(sid)}${
          isInitial && isNewVisit ? '&novo=1' : ''
        }`;
        const res = await fetch(query, { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as Partial<VisitStats>;
        if (
          !cancelled &&
          typeof data.total === 'number' &&
          typeof data.online === 'number'
        ) {
          setVisitStats({ total: data.total, online: data.online });
        }
      } catch {
        // Ignore transient network errors quietly
      }
    };

    pingVisits(true);
    const interval = window.setInterval(() => pingVisits(false), 30_000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  return (
    <footer
      id="contacto"
      className="border-t-4 border-[#C9922F] bg-[#0F2E36] pt-14 pb-8 text-[#F3EEE3]"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand Summary & Social Links */}
          <div>
            <div className="flex items-center gap-2.5">
              <BrandLogo size={36} />
              <h4 className="font-display text-lg font-semibold text-[#F3EEE3]">
                {GUEST_HOUSE_INFO.name}
              </h4>
            </div>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-[#F3EEE3]/75">
              O seu descanso perfeito à beira da estrada — Massinga, perto das bombas
              Chilongua.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={`https://wa.me/${GUEST_HOUSE_INFO.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EEE3]/30 text-[#F3EEE3] transition-colors hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#0F1A1E]"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={GUEST_HOUSE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook oficial"
                title="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EEE3]/30 text-[#F3EEE3] transition-colors hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={GUEST_HOUSE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial"
                title="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EEE3]/30 text-[#F3EEE3] transition-colors hover:border-[#E4405F] hover:bg-[#E4405F] hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${GUEST_HOUSE_INFO.email}`}
                aria-label="Email"
                title="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EEE3]/30 text-[#F3EEE3] transition-colors hover:border-[#B02A30] hover:bg-[#B02A30]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Direct Contact Details & Shop Rental Portal */}
          <div>
            <h4 className="font-display text-base font-semibold text-[#F3EEE3]">
              Contacto e Espaços
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#F3EEE3]/80">
              <li>
                <a
                  href={`tel:+${GUEST_HOUSE_INFO.phoneRaw}`}
                  className="hover:text-[#9FDCE2]"
                >
                  {GUEST_HOUSE_INFO.phoneDisplay} (Tel / WhatsApp)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${GUEST_HOUSE_INFO.email}`}
                  className="hover:text-[#9FDCE2]"
                >
                  {GUEST_HOUSE_INFO.email}
                </a>
              </li>
              <li>Massinga, bombas Chilongua</li>
              <li>
                <a
                  href={GUEST_HOUSE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9FDCE2]"
                >
                  Facebook: Massinga Guest House
                </a>
              </li>
              <li>
                <a
                  href={GUEST_HOUSE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9FDCE2]"
                >
                  Instagram: @massinga_guesthouse
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={GUEST_HOUSE_INFO.shopRentalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#F6D58E] hover:underline"
                >
                  <span>Aluguer de lojas e escritórios</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Accepted Payments */}
          <div>
            <h4 className="font-display text-base font-semibold text-[#F3EEE3]">
              Formas de pagamento
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[#F3EEE3]/80">
              {GUEST_HOUSE_INFO.paymentMethods.join(' · ')}
            </p>
            <p className="mt-3 text-xs text-[#F3EEE3]/65">
              Pequeno-almoço incluído em todas as estadias.
            </p>
            {!isAppInstalled && onInstallApp && (
              <button
                type="button"
                onClick={onInstallApp}
                className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#F6D58E]/40 bg-[#F3EEE3]/10 px-4 py-2 text-xs font-semibold text-[#F6D58E] transition-colors hover:border-[#F6D58E] hover:bg-[#F6D58E] hover:text-[#0F2E36]"
              >
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>Instalar App (Android &amp; iOS)</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Visitor & Online Counter */}
        {visitStats && (
          <div
            aria-live="polite"
            className="mt-9 flex flex-wrap items-center justify-center gap-6 text-sm text-[#F3EEE3]/85"
          >
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#3DBE6B]"
              />
              <strong className="font-display text-base font-semibold text-[#C9922F] tabular-nums">
                {formatNumber(visitStats.online)}
              </strong>{' '}
              {visitStats.online === 1 ? 'visitante online agora' : 'online agora'}
            </span>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <span>
              <strong className="font-display text-base font-semibold text-[#C9922F] tabular-nums">
                {formatNumber(visitStats.total)}
              </strong>{' '}
              visitas no total
            </span>
          </div>
        )}

        {/* Copyright Row */}
        <div className="mt-8 border-t border-[#F3EEE3]/15 pt-6 text-center text-xs text-[#F3EEE3]/75">
          © 2026{' '}
          <a
            href="mailto:ebenchume@sapo.mz"
            className="font-semibold text-[#F6D58E] underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            echpro, ei
          </a>{' '}
          · Massinga Guest House. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
