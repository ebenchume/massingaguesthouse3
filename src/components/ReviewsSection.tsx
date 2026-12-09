/**
 * @fileoverview Guest Testimonials & LocalStorage-persisted Review Submission.
 */

import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Star } from 'lucide-react';
import { INITIAL_REVIEWS } from '../data/guestHouseData';
import type { Review } from '../types';

const STORAGE_KEY = 'mgh_reviews';

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittedNote, setSubmittedNote] = useState(false);

  // Hydrate saved visitor reviews from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Array<{
        nome?: string;
        author?: string;
        estrelas?: number;
        rating?: number;
        texto?: string;
        comment?: string;
      }>;
      if (Array.isArray(saved) && saved.length > 0) {
        const normalized: Review[] = saved
          .map((item, index) => ({
            id: `local-${index}-${item.nome ?? item.author ?? 'guest'}`,
            author: item.author ?? item.nome ?? 'Hóspede',
            rating: item.rating ?? item.estrelas ?? 5,
            comment: item.comment ?? item.texto ?? '',
            dateLabel: 'Seu comentário',
          }))
          .filter((r) => r.comment.trim().length > 0);
        setReviews([...normalized.reverse(), ...INITIAL_REVIEWS]);
      }
    } catch {
      // Ignore storage errors gracefully
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanAuthor = author.trim();
    const cleanComment = comment.trim();
    if (!cleanAuthor || !cleanComment) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: cleanAuthor,
      rating,
      comment: cleanComment,
      dateLabel: 'Publicado agora',
    };

    setReviews((prev) => [newReview, ...prev]);

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      existing.push({
        nome: cleanAuthor,
        estrelas: rating,
        texto: cleanComment,
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // Ignore storage quota errors
    }

    setAuthor('');
    setRating(5);
    setComment('');
    setSubmittedNote(true);
    setTimeout(() => setSubmittedNote(false), 4000);
  };

  return (
    <section id="comentarios" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-semibold tracking-wider text-[#A3262C] dark:text-[#F2999C]">
            Comentários
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1F2A30] dark:text-[#EEE7DA] sm:text-4xl">
            O que dizem os nossos hóspedes
          </h2>
        </motion.div>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          <AnimatePresence initial={false}>
            {reviews.slice(0, 6).map((review) => (
              <motion.article
                key={review.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-[#1F2A30]/12 bg-white p-6 shadow-sm dark:border-[#EEE7DA]/12 dark:bg-[#182830]"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-[#C9922F]"
                    aria-label={`${review.rating} de 5 estrelas`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating ? 'fill-current' : 'opacity-25'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#1F2A30]/85 dark:text-[#EEE7DA]/85">
                    {review.comment}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-[#1F2A30]/8 pt-3 text-xs text-[#1F2A30]/70 dark:border-[#EEE7DA]/10 dark:text-[#EEE7DA]/70">
                  <strong className="font-semibold text-[#1F2A30] dark:text-[#EEE7DA]">
                    {review.author}
                  </strong>
                  {review.dateLabel && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{review.dateLabel}</span>
                    </>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Review Submission Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 max-w-xl rounded-2xl border border-[#1F2A30]/12 bg-white p-6 shadow-sm dark:border-[#EEE7DA]/12 dark:bg-[#182830]"
        >
          <h3 className="font-display text-lg font-semibold text-[#1F2A30] dark:text-[#EEE7DA]">
            Deixe o seu comentário
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="c-nome"
                className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
              >
                O seu nome
              </label>
              <input
                id="c-nome"
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Ex: Maria Sitoe"
                className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F2A30] focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
              />
            </div>

            <div>
              <label
                htmlFor="c-estrelas"
                className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
              >
                Avaliação
              </label>
              <select
                id="c-estrelas"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F2A30] focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
              >
                <option value={5}>5 estrelas — Excelente</option>
                <option value={4}>4 estrelas — Muito bom</option>
                <option value={3}>3 estrelas — Bom</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="c-texto"
              className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
            >
              Comentário
            </label>
            <textarea
              id="c-texto"
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Partilhe como foi a sua estadia..."
              className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3.5 py-2.5 text-sm text-[#1F2A30] focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex min-h-[42px] cursor-pointer items-center rounded-full bg-[#B02A30] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8A1F25]"
            >
              Publicar comentário
            </button>
            {submittedNote && (
              <span
                role="status"
                className="text-sm font-medium text-[#0F6F78] dark:text-[#9FDCE2]"
              >
                Obrigado pelo seu comentário!
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
