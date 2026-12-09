/**
 * @fileoverview Promotional Newsletter subscription band.
 */

import { useState, type FormEvent } from 'react';
import { GUEST_HOUSE_INFO } from '../data/guestHouseData';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <section className="bg-gradient-to-r from-[#8A1F25] to-[#B02A30] py-12 text-white">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-6 px-5 sm:px-6">
        <h3 className="max-w-[26ch] font-display text-2xl font-semibold text-white">
          Receba promoções e novidades do Massinga Guest House
        </h3>

        <div className="w-full max-w-md">
          <form onSubmit={handleSubmit} className="flex flex-wrap gap-2.5 sm:flex-nowrap">
            <label htmlFor="news-email" className="sr-only">
              O seu email
            </label>
            <input
              id="news-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="O seu email"
              className="min-h-[44px] flex-1 rounded-full border-0 bg-white px-4 py-2.5 text-sm text-[#1F2A30] placeholder:text-[#1F2A30]/55 focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-full bg-[#0F2E36] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4A52]"
            >
              Subscrever
            </button>
          </form>

          {subscribedEmail && (
            <p role="status" className="mt-2.5 text-xs text-white/90">
              Obrigado! Pode também confirmar diretamente via{' '}
              <a
                href={`mailto:${GUEST_HOUSE_INFO.email}?subject=Subscrição%20newsletter&body=Quero%20subscrever%20com%20o%20email:%20${encodeURIComponent(subscribedEmail)}`}
                className="font-semibold underline underline-offset-2"
              >
                {GUEST_HOUSE_INFO.email}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
