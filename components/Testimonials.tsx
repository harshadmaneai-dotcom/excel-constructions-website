'use client';

import { useCallback, useEffect, useRef } from 'react';
import { testimonials } from '@/lib/site';
import { Icon } from './Icons';

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const slide = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.t-card');
    const step = card ? card.offsetWidth : el.clientWidth;
    const max = el.scrollWidth - el.clientWidth;
    let next = el.scrollLeft + dir * step;
    if (dir === 1 && el.scrollLeft >= max - 4) next = 0;
    if (dir === -1 && el.scrollLeft <= 4) next = max;
    el.scrollTo({ left: next, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      slide(1);
    }, 7000);
    return () => window.clearInterval(id);
  }, [slide]);

  return (
    <div className="t-carousel">
      <button type="button" className="t-arrow t-arrow--prev" aria-label="Previous testimonial" onClick={() => slide(-1)}>
        <Icon name="chevron-left" size={22} strokeWidth={2} />
      </button>
      <div className="t-track" ref={trackRef} tabIndex={0} role="region" aria-label="Customer testimonials">
        {testimonials.map((t) => (
          <article className="t-card" key={t.name}>
            <div className="t-card__head">
              <span className="t-avatar" aria-hidden="true">
                {t.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
              </span>
              <h3 className="t-card__title">{t.title}</h3>
            </div>
            <blockquote className="t-card__box">
              <p>{t.text}</p>
            </blockquote>
            <div className="t-card__foot">
              <h3 className="t-card__name">– {t.name}</h3>
              <span className="t-quote" aria-hidden="true">”</span>
            </div>
          </article>
        ))}
      </div>
      <button type="button" className="t-arrow t-arrow--next" aria-label="Next testimonial" onClick={() => slide(1)}>
        <Icon name="chevron-right" size={22} strokeWidth={2} />
      </button>
    </div>
  );
}
