/**
 * @fileoverview Site footer containing contact info, social channels, accepted
 * payment methods, and echpro, ei copyright attribution.
 */

import { Facebook, Mail, Phone } from 'lucide-react';
import { GUEST_HOUSE_INFO } from '../data/guestHouseData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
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
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EEE3]/30 text-[#F3EEE3] transition-colors hover:border-[#B02A30] hover:bg-[#B02A30]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={GUEST_HOUSE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook oficial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EEE3]/30 text-[#F3EEE3] transition-colors hover:border-[#B02A30] hover:bg-[#B02A30]"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${GUEST_HOUSE_INFO.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EEE3]/30 text-[#F3EEE3] transition-colors hover:border-[#B02A30] hover:bg-[#B02A30]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Direct Contact Details */}
          <div>
            <h4 className="font-display text-base font-semibold text-[#F3EEE3]">
              Contacto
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
            </ul>
          </div>

          {/* Accepted Payments (clean unboxed typographic list) */}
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
          </div>
        </div>

        {/* Copyright Row */}
        <div className="mt-10 border-t border-[#F3EEE3]/15 pt-6 text-center text-xs text-[#F3EEE3]/70">
          © 2026 echpro, ei · Massinga Guest House. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
