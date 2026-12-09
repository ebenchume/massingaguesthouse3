/**
 * @fileoverview Interactive Booking Section with date validation, automatic
 * night and total price estimation in MZN, and direct WhatsApp confirmation link.
 */

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CalendarCheck2, ExternalLink } from 'lucide-react';
import { GUEST_HOUSE_INFO, ROOMS } from '../data/guestHouseData';
import type { RoomType } from '../types';

interface BookingSectionProps {
  selectedRoom: RoomType;
  onChangeRoom: (room: RoomType) => void;
}

export function BookingSection({
  selectedRoom,
  onChangeRoom,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);

  const selectedRoomData = useMemo(
    () => ROOMS.find((r) => r.name === selectedRoom) ?? ROOMS[0],
    [selectedRoom],
  );

  // Calculate number of nights & estimated total when valid dates are entered
  const stayEstimate = useMemo(() => {
    if (!checkIn || !checkOut) return null;
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diffDays = Math.round(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
    );
    if (diffDays <= 0) return null;
    return {
      nights: diffDays,
      totalMzn: diffDays * selectedRoomData.priceMzn,
    };
  }, [checkIn, checkOut, selectedRoomData.priceMzn]);

  // Clear stale confirmation link when user edits fields
  useEffect(() => {
    setWhatsAppUrl(null);
  }, [name, phone, checkIn, checkOut, selectedRoom, guests, notes]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');

    if (checkIn && checkOut && checkIn >= checkOut) {
      setErrorMsg('A data de check-out deve ser posterior à data de check-in.');
      return;
    }

    const message =
      'Olá, gostaria de fazer uma reserva no Massinga Guest House.\n' +
      `Nome: ${name.trim()}\n` +
      `Telefone: ${phone.trim()}\n` +
      `Check-in: ${checkIn}\n` +
      `Check-out: ${checkOut}\n` +
      `Tipo de quarto: ${selectedRoom}\n` +
      `Hóspedes: ${guests}` +
      (stayEstimate
        ? `\nEstimativa: ${stayEstimate.nights} noite(s) — ${stayEstimate.totalMzn.toLocaleString('pt-PT')} MT`
        : '') +
      (notes.trim() ? `\nMensagem: ${notes.trim()}` : '');

    const encoded = encodeURIComponent(message);
    setWhatsAppUrl(
      `https://wa.me/${GUEST_HOUSE_INFO.phoneRaw}?text=${encoded}`,
    );
  };

  return (
    <section
      id="reservas"
      className="bg-[#F2E9DA]/75 py-16 dark:bg-[#15242A] sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <p className="text-xs font-semibold tracking-wider text-[#A3262C] dark:text-[#F2999C]">
            Reservas
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1F2A30] dark:text-[#EEE7DA] sm:text-4xl">
            Fazer uma reserva
          </h2>
          <p className="mt-3 text-base text-[#1F2A30]/75 dark:text-[#EEE7DA]/75">
            Preencha os seus dados abaixo — geramos de imediato a sua mensagem de
            reserva pronta para enviar via WhatsApp.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-3xl rounded-2xl border border-[#1F2A30]/12 bg-white p-6 shadow-sm dark:border-[#EEE7DA]/12 dark:bg-[#182830] sm:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="r-nome"
                className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
              >
                Nome completo
              </label>
              <input
                id="r-nome"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: João Machava"
                className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F2A30] transition-colors focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
              />
            </div>

            <div>
              <label
                htmlFor="r-tel"
                className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
              >
                Telefone / WhatsApp
              </label>
              <input
                id="r-tel"
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ex: +258 84 000 0000"
                className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F2A30] transition-colors focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
              />
            </div>

            <div>
              <label
                htmlFor="r-in"
                className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
              >
                Check-in
              </label>
              <input
                id="r-in"
                type="date"
                required
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F2A30] transition-colors focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
              />
            </div>

            <div>
              <label
                htmlFor="r-out"
                className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
              >
                Check-out
              </label>
              <input
                id="r-out"
                type="date"
                required
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F2A30] transition-colors focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
              />
            </div>

            <div>
              <label
                htmlFor="r-quarto"
                className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
              >
                Tipo de quarto
              </label>
              <select
                id="r-quarto"
                value={selectedRoom}
                onChange={(e) => onChangeRoom(e.target.value as RoomType)}
                className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F2A30] transition-colors focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
              >
                {ROOMS.map((room) => (
                  <option key={room.id} value={room.name}>
                    {room.name} — {room.priceMzn.toLocaleString('pt-PT')} MT/noite
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="r-hosp"
                className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
              >
                Nº de hóspedes
              </label>
              <input
                id="r-hosp"
                type="number"
                min={1}
                max={6}
                value={guests}
                onChange={(e) =>
                  setGuests(Math.max(1, Math.min(6, Number(e.target.value) || 1)))
                }
                className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F2A30] tabular-nums transition-colors focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
              />
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="r-msg"
              className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
            >
              Mensagem (opcional)
            </label>
            <textarea
              id="r-msg"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Hora prevista de chegada ou pedidos especiais..."
              className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F2A30] transition-colors focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
            />
          </div>

          {/* Live Stay Estimate */}
          {stayEstimate && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0F6F78]/20 bg-[#E1F0F1]/60 px-4 py-3 text-sm dark:border-[#2A9AA4]/25 dark:bg-[#15333A]">
              <span className="font-medium text-[#1F2A30] dark:text-[#EEE7DA]">
                Estimativa para {stayEstimate.nights}{' '}
                {stayEstimate.nights === 1 ? 'noite' : 'noites'} ({selectedRoom})
              </span>
              <strong className="font-display text-lg font-bold text-[#0F6F78] tabular-nums dark:text-[#9FDCE2]">
                {stayEstimate.totalMzn.toLocaleString('pt-PT')} MT
              </strong>
            </div>
          )}

          {errorMsg && (
            <p
              role="alert"
              className="mt-4 text-sm font-semibold text-[#A3262C] dark:text-[#F2999C]"
            >
              {errorMsg}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#B02A30] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8A1F25]"
            >
              <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>Preparar reserva via WhatsApp</span>
            </button>

            {whatsAppUrl && (
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0F6F78] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B4A52]"
              >
                <span>Abrir WhatsApp agora</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
